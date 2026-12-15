import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';
import type { RenderedPageImage } from '../types';
import {
  runPdfCompression,
  type CompressionLevel,
  type CompressionProgress,
} from './pdfCompressCore';

let pdfJsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

async function getPdfJs(): Promise<typeof import('pdfjs-dist')> {
  if (!pdfJsPromise) {
    pdfJsPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.js?url'),
    ])
      .then(([pdfjsLib, workerModule]) => {
        pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;
        return pdfjsLib;
      })
      .catch((err) => {
        pdfJsPromise = null;
        throw err;
      });
  }
  return pdfJsPromise;
}

/**
 * Get total page count of a PDF file.
 */
export async function getPdfPageCount(file: File): Promise<number> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  return pdfDoc.getPageCount();
}

/**
 * Parse a page range string like "1-3, 5, 8-10" into 1-based page numbers.
 */
export function parsePageRanges(rangeStr: string, maxPages?: number): number[] {
  const pages: number[] = [];
  const parts = rangeStr
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map((s) => s.trim());
      const start = Number(startStr);
      const end = Number(endStr);
      if (Number.isInteger(start) && Number.isInteger(end) && start >= 1 && end >= start) {
        const upper = maxPages ? Math.min(end, maxPages) : end;
        for (let i = start; i <= upper; i++) {
          pages.push(i);
        }
      }
    } else {
      const num = Number(part);
      if (Number.isInteger(num) && num >= 1 && (!maxPages || num <= maxPages)) {
        pages.push(num);
      }
    }
  }

  return pages;
}

/**
 * Merge multiple PDF files in client memory.
 */
export async function mergePdfFiles(files: File[]): Promise<Uint8Array> {
  if (files.length < 2) {
    throw new Error('Please select at least two PDF files to merge.');
  }

  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
    if (sourcePdf.isEncrypted) {
      throw new Error(`"${file.name}" is password-protected. Please unlock it before merging.`);
    }
    const copiedPages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return await mergedPdf.save();
}

/**
 * Split a PDF file into selected pages or extracted range (1-based page indices).
 */
export async function splitPdfFile(
  file: File,
  pagesToExtract: number[]
): Promise<Uint8Array> {
  const arrayBuffer = await file.arrayBuffer();
  const sourcePdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  if (sourcePdf.isEncrypted) {
    throw new Error(`"${file.name}" is password-protected. Please unlock it before splitting.`);
  }
  const splitPdf = await PDFDocument.create();

  const totalPages = sourcePdf.getPageCount();
  const zeroBasedIndices = pagesToExtract
    .map((p) => p - 1)
    .filter((p) => p >= 0 && p < totalPages);

  if (zeroBasedIndices.length === 0) {
    throw new Error(`No valid pages selected. This PDF has ${totalPages} page(s).`);
  }

  const copiedPages = await splitPdf.copyPages(sourcePdf, zeroBasedIndices);
  copiedPages.forEach((page) => splitPdf.addPage(page));

  return await splitPdf.save();
}

/**
 * Split every page of a PDF into individual single-page PDFs bundled in a ZIP archive.
 */
export async function splitPdfAllPagesToZip(file: File): Promise<Blob> {
  const arrayBuffer = await file.arrayBuffer();
  const sourcePdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  if (sourcePdf.isEncrypted) {
    throw new Error(`"${file.name}" is password-protected. Please unlock it before splitting.`);
  }
  const totalPages = sourcePdf.getPageCount();

  if (totalPages === 0) {
    throw new Error('This PDF contains no pages.');
  }

  const zip = new JSZip();
  const baseName = file.name.replace(/\.pdf$/i, '') || 'document';

  for (let i = 0; i < totalPages; i++) {
    const singlePagePdf = await PDFDocument.create();
    const [copiedPage] = await singlePagePdf.copyPages(sourcePdf, [i]);
    singlePagePdf.addPage(copiedPage);
    const pdfBytes = await singlePagePdf.save();
    const pageLabel = String(i + 1).padStart(String(totalPages).length, '0');
    zip.file(`${baseName}_page_${pageLabel}.pdf`, pdfBytes);
  }

  return await zip.generateAsync({ type: 'blob' });
}

/**
 * Compress a PDF file in browser memory via Web Worker (non-blocking UI).
 * Strips metadata/thumbnails/unused objects and recompresses embedded images
 * without rasterizing vector text.
 */
export async function compressPdfFile(
  file: File,
  level: CompressionLevel = 'balanced',
  options?: {
    grayscale?: boolean;
    onProgress?: (progress: CompressionProgress) => void;
  }
): Promise<{ bytes: Uint8Array; alreadyOptimized: boolean }> {
  const arrayBuffer = await file.arrayBuffer();
  const grayscale = Boolean(options?.grayscale);
  const onProgress = options?.onProgress;

  if (typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined') {
    try {
      return await new Promise<{ bytes: Uint8Array; alreadyOptimized: boolean }>(
        (resolve, reject) => {
          const worker = new Worker(new URL('../workers/compressPdf.worker.ts', import.meta.url), {
            type: 'module',
          });
          const workerBuffer = arrayBuffer.slice(0);

          worker.onmessage = (
            event: MessageEvent<
              | { type: 'progress'; processed: number; total: number }
              | { type: 'done'; buffer: ArrayBuffer; alreadyOptimized: boolean }
              | { type: 'error'; message: string }
            >
          ) => {
            const msg = event.data;
            if (msg.type === 'progress') {
              onProgress?.({ processed: msg.processed, total: msg.total });
            } else if (msg.type === 'done') {
              worker.terminate();
              resolve({
                bytes: new Uint8Array(msg.buffer),
                alreadyOptimized: msg.alreadyOptimized,
              });
            } else if (msg.type === 'error') {
              worker.terminate();
              reject(new Error(msg.message));
            }
          };

          worker.onerror = () => {
            worker.terminate();
            // Fallback to main-thread compression if worker fails to load
            runPdfCompression({
              arrayBuffer,
              fileName: file.name,
              level,
              grayscale,
              onProgress,
            })
              .then(resolve)
              .catch(reject);
          };

          worker.postMessage(
            {
              arrayBuffer: workerBuffer,
              fileName: file.name,
              level,
              grayscale,
            },
            [workerBuffer]
          );
        }
      );
    } catch {
      // Fallback below
    }
  }

  return runPdfCompression({
    arrayBuffer,
    fileName: file.name,
    level,
    grayscale,
    onProgress,
  });
}

/**
 * Convert JPG/JPEG/PNG images into a single combined PDF in client memory.
 */
export async function imagesToPdf(
  files: File[],
  options: {
    pageSize: 'a4' | 'letter' | 'fit';
    orientation: 'auto' | 'portrait' | 'landscape';
  }
): Promise<Uint8Array> {
  if (files.length === 0) {
    throw new Error('Please select at least one JPG or PNG image.');
  }

  const pdfDoc = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const lower = file.name.toLowerCase();
    const isPng = file.type === 'image/png' || lower.endsWith('.png');
    const embeddedImage = isPng
      ? await pdfDoc.embedPng(arrayBuffer)
      : await pdfDoc.embedJpg(arrayBuffer);

    const imgW = embeddedImage.width;
    const imgH = embeddedImage.height;

    if (options.pageSize === 'fit') {
      const page = pdfDoc.addPage([imgW, imgH]);
      page.drawImage(embeddedImage, { x: 0, y: 0, width: imgW, height: imgH });
      continue;
    }

    const baseW = options.pageSize === 'letter' ? 612 : 595.28;
    const baseH = options.pageSize === 'letter' ? 792 : 841.89;

    const useLandscape =
      options.orientation === 'landscape' ||
      (options.orientation === 'auto' && imgW > imgH);

    const pageW = useLandscape ? baseH : baseW;
    const pageH = useLandscape ? baseW : baseH;
    const margin = 24;
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;

    const ratio = Math.min(maxW / imgW, maxH / imgH);
    const drawW = imgW * ratio;
    const drawH = imgH * ratio;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    const page = pdfDoc.addPage([pageW, pageH]);
    page.drawImage(embeddedImage, { x, y, width: drawW, height: drawH });
  }

  return await pdfDoc.save();
}

/**
 * Convert every page of a PDF into JPG images (and a ZIP archive) locally in the browser.
 */
export async function pdfToJpgImages(
  file: File,
  quality: 'standard' | 'high' = 'high'
): Promise<{ images: RenderedPageImage[]; zipBlob: Blob }> {
  const pdfjsLib = await getPdfJs();

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;
  const totalPages = pdfDoc.numPages;

  if (totalPages === 0) {
    throw new Error('This PDF contains no pages.');
  }

  const scale = quality === 'high' ? 2.0 : 1.35;
  const jpegQuality = quality === 'high' ? 0.92 : 0.82;
  const baseName = file.name.replace(/\.pdf$/i, '') || 'page';
  const images: RenderedPageImage[] = [];
  const zip = new JSZip();

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;

    const dataUrl = canvas.toDataURL('image/jpeg', jpegQuality);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Failed to encode JPG image.'))),
        'image/jpeg',
        jpegQuality
      );
    });

    const pageLabel = String(pageNum).padStart(String(totalPages).length, '0');
    const fileName = `${baseName}_page_${pageLabel}.jpg`;
    images.push({ pageNum, dataUrl, blob, fileName });
    zip.file(fileName, blob);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  return { images, zipBlob };
}

/**
 * Render a fast thumbnail preview for the first page of a PDF.
 */
export async function renderPdfThumbnail(
  file: File,
  pageNum: number = 1
): Promise<string> {
  try {
    const pdfjsLib = await getPdfJs();
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdfDoc = await loadingTask.promise;
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 0.35 });

    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    await page.render({ canvasContext: ctx, viewport }).promise;
    return canvas.toDataURL('image/jpeg', 0.8);
  } catch (err) {
    console.warn('Could not generate PDF thumbnail:', err);
    return '';
  }
}
