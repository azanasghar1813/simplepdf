import { PDFDocument, PDFName, PDFNumber, PDFRawStream, PDFArray } from 'pdf-lib';

export type CompressionLevel = 'light' | 'balanced' | 'strong';

export interface CompressionProgress {
  processed: number;
  total: number;
}

export interface CompressionOptions {
  arrayBuffer: ArrayBuffer;
  fileName: string;
  level: CompressionLevel;
  grayscale?: boolean;
  onProgress?: (progress: CompressionProgress) => void;
}

const MIN_IMAGE_BYTES = 30 * 1024;

const COMPRESSION_PRESETS: Record<
  CompressionLevel,
  { quality: number; maxDimension: number }
> = {
  light: { quality: 0.9, maxDimension: 2400 },
  balanced: { quality: 0.8, maxDimension: 1600 },
  strong: { quality: 0.65, maxDimension: 1200 },
};

function getSingleFilterName(filterObj: unknown): string | null {
  if (filterObj instanceof PDFName) {
    return filterObj.asString();
  }
  if (filterObj instanceof PDFArray && filterObj.size() === 1) {
    const first = filterObj.get(0);
    if (first instanceof PDFName) return first.asString();
  }
  return null;
}

async function inflateFlateStream(bytes: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;

  for (const format of ['deflate', 'deflate-raw'] as const) {
    try {
      const ds = new DecompressionStream(format);
      const writer = ds.writable.getWriter();
      writer.write(new Uint8Array(bytes));
      writer.close();
      const buffer = await new Response(ds.readable).arrayBuffer();
      return new Uint8Array(buffer);
    } catch {
      // Try next format
    }
  }
  return null;
}

function createCanvas(width: number, height: number): OffscreenCanvas | HTMLCanvasElement {
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(width, height);
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

async function canvasToJpegBytes(
  canvas: OffscreenCanvas | HTMLCanvasElement,
  quality: number
): Promise<Uint8Array> {
  if ('convertToBlob' in canvas) {
    const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality });
    return new Uint8Array(await blob.arrayBuffer());
  }
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to encode JPEG image.'))),
      'image/jpeg',
      quality
    );
  });
  return new Uint8Array(await blob.arrayBuffer());
}

function applyGrayscaleToContext(
  ctx: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    data[i] = lum;
    data[i + 1] = lum;
    data[i + 2] = lum;
  }
  ctx.putImageData(imageData, 0, 0);
}

async function reencodeImageStream(
  stream: PDFRawStream,
  filterName: string,
  maxDimension: number,
  quality: number,
  grayscale: boolean
): Promise<{ bytes: Uint8Array; width: number; height: number } | null> {
  const dict = stream.dict;
  const widthObj = dict.get(PDFName.of('Width'));
  const heightObj = dict.get(PDFName.of('Height'));
  const declaredW = widthObj instanceof PDFNumber ? widthObj.asNumber() : 0;
  const declaredH = heightObj instanceof PDFNumber ? heightObj.asNumber() : 0;

  let sourceBitmap: ImageBitmap | null = null;
  let flateImageData: ImageData | null = null;
  let srcW = declaredW;
  let srcH = declaredH;

  try {
    if (filterName === '/DCTDecode') {
      if (typeof createImageBitmap === 'undefined') return null;
      const jpegCopy = new Uint8Array(stream.contents);
      const blob = new Blob([jpegCopy], { type: 'image/jpeg' });
      sourceBitmap = await createImageBitmap(blob);
      srcW = sourceBitmap.width;
      srcH = sourceBitmap.height;
    } else if (filterName === '/FlateDecode') {
      if (!declaredW || !declaredH) return null;
      const bpcObj = dict.get(PDFName.of('BitsPerComponent'));
      const bpc = bpcObj instanceof PDFNumber ? bpcObj.asNumber() : 8;
      if (bpc !== 8) return null;

      const csObj = dict.get(PDFName.of('ColorSpace'));
      const csName = csObj instanceof PDFName ? csObj.asString() : null;
      if (csName !== '/DeviceRGB' && csName !== '/DeviceGray') return null;

      const raw = await inflateFlateStream(stream.contents);
      if (!raw) return null;

      const channels = csName === '/DeviceRGB' ? 3 : 1;
      const expected = declaredW * declaredH * channels;
      if (raw.length < expected) return null;

      const rgba = new Uint8ClampedArray(declaredW * declaredH * 4);
      if (channels === 3) {
        for (let srcIdx = 0, dstIdx = 0; dstIdx < rgba.length; srcIdx += 3, dstIdx += 4) {
          rgba[dstIdx] = raw[srcIdx];
          rgba[dstIdx + 1] = raw[srcIdx + 1];
          rgba[dstIdx + 2] = raw[srcIdx + 2];
          rgba[dstIdx + 3] = 255;
        }
      } else {
        for (let srcIdx = 0, dstIdx = 0; dstIdx < rgba.length; srcIdx += 1, dstIdx += 4) {
          const v = raw[srcIdx];
          rgba[dstIdx] = v;
          rgba[dstIdx + 1] = v;
          rgba[dstIdx + 2] = v;
          rgba[dstIdx + 3] = 255;
        }
      }
      flateImageData = new ImageData(rgba, declaredW, declaredH);
    } else {
      return null;
    }

    if (srcW <= 0 || srcH <= 0) return null;

    const longestSide = Math.max(srcW, srcH);
    const scale = longestSide > maxDimension ? maxDimension / longestSide : 1;
    const targetW = Math.max(1, Math.round(srcW * scale));
    const targetH = Math.max(1, Math.round(srcH * scale));

    const canvas = createCanvas(targetW, targetH);
    const ctx = canvas.getContext('2d') as
      | OffscreenCanvasRenderingContext2D
      | CanvasRenderingContext2D
      | null;
    if (!ctx) return null;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);

    if (sourceBitmap) {
      ctx.drawImage(sourceBitmap, 0, 0, targetW, targetH);
    } else if (flateImageData) {
      if (targetW === srcW && targetH === srcH) {
        ctx.putImageData(flateImageData, 0, 0);
      } else {
        const tmpCanvas = createCanvas(srcW, srcH);
        const tmpCtx = tmpCanvas.getContext('2d') as
          | OffscreenCanvasRenderingContext2D
          | CanvasRenderingContext2D
          | null;
        if (!tmpCtx) {
          canvas.width = 0;
          canvas.height = 0;
          return null;
        }
        tmpCtx.putImageData(flateImageData, 0, 0);
        ctx.drawImage(tmpCanvas, 0, 0, targetW, targetH);
        tmpCanvas.width = 0;
        tmpCanvas.height = 0;
      }
    }

    if (grayscale) {
      applyGrayscaleToContext(ctx, targetW, targetH);
    }

    const encodedBytes = await canvasToJpegBytes(canvas, quality);
    canvas.width = 0;
    canvas.height = 0;

    if (encodedBytes.byteLength >= stream.contents.byteLength) {
      return null;
    }

    return { bytes: encodedBytes, width: targetW, height: targetH };
  } catch {
    return null;
  } finally {
    if (sourceBitmap) {
      sourceBitmap.close();
    }
  }
}

export async function runPdfCompression({
  arrayBuffer,
  fileName,
  level,
  grayscale = false,
  onProgress,
}: CompressionOptions): Promise<{ bytes: Uint8Array; alreadyOptimized: boolean }> {
  const sourcePdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  if (sourcePdf.isEncrypted) {
    throw new Error(`"${fileName}" is password-protected. Please unlock it before compressing.`);
  }

  const cleanPdf = await PDFDocument.create();
  const copiedPages = await cleanPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
  copiedPages.forEach((page) => {
    page.node.delete(PDFName.of('Thumb'));
    cleanPdf.addPage(page);
  });

  // Strip document metadata & XMP stream
  cleanPdf.catalog.delete(PDFName.of('Metadata'));
  cleanPdf.setTitle('');
  cleanPdf.setAuthor('');
  cleanPdf.setSubject('');
  cleanPdf.setKeywords([]);
  cleanPdf.setProducer('');
  cleanPdf.setCreator('');
  delete cleanPdf.context.trailerInfo.Info;

  const preset = COMPRESSION_PRESETS[level];

  // Collect eligible embedded image streams
  const candidates: Array<{
    ref: Parameters<typeof cleanPdf.context.assign>[0];
    stream: PDFRawStream;
    filterName: string;
  }> = [];

  for (const [ref, obj] of cleanPdf.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const dict = obj.dict;
    if (dict.get(PDFName.of('Subtype')) !== PDFName.of('Image')) continue;
    if (dict.has(PDFName.of('ImageMask')) || dict.has(PDFName.of('SMask')) || dict.has(PDFName.of('Mask'))) {
      continue;
    }
    if (obj.contents.byteLength < MIN_IMAGE_BYTES) continue;

    const filterName = getSingleFilterName(dict.get(PDFName.of('Filter')));
    if (filterName === '/DCTDecode' || filterName === '/FlateDecode') {
      candidates.push({ ref, stream: obj, filterName });
    }
  }

  const total = candidates.length;
  onProgress?.({ processed: 0, total });

  for (let i = 0; i < total; i++) {
    const { ref, stream, filterName } = candidates[i];
    const result = await reencodeImageStream(
      stream,
      filterName,
      preset.maxDimension,
      preset.quality,
      level === 'strong' && grayscale
    );

    if (result) {
      const newDict = stream.dict.clone(cleanPdf.context);
      newDict.set(PDFName.of('Width'), PDFNumber.of(result.width));
      newDict.set(PDFName.of('Height'), PDFNumber.of(result.height));
      newDict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
      newDict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceRGB'));
      newDict.set(PDFName.of('Filter'), PDFName.of('DCTDecode'));
      newDict.delete(PDFName.of('DecodeParms'));
      newDict.set(PDFName.of('Length'), PDFNumber.of(result.bytes.byteLength));
      cleanPdf.context.assign(ref, PDFRawStream.of(newDict, result.bytes));
    }

    onProgress?.({ processed: i + 1, total });
  }

  const finalBytes = await cleanPdf.save({
    useObjectStreams: true,
    addDefaultPage: false,
  });

  // Safety check: if final file is larger than or within 2% of original, return original
  if (finalBytes.byteLength >= arrayBuffer.byteLength * 0.98) {
    return {
      bytes: new Uint8Array(arrayBuffer),
      alreadyOptimized: true,
    };
  }

  return {
    bytes: finalBytes,
    alreadyOptimized: false,
  };
}
