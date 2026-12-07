import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

declare global {
  interface Window {
    pdfjsLib?: {
      GlobalWorkerOptions: { workerSrc: string };
      getDocument: (params: { data: ArrayBuffer }) => {
        promise: Promise<{
          getPage: (pageNum: number) => Promise<{
            getViewport: (opts: { scale: number }) => { width: number; height: number };
            render: (opts: {
              canvasContext: CanvasRenderingContext2D;
              viewport: { width: number; height: number };
            }) => {
              promise: Promise<void>;
            };
          }>;
        }>;
      };
    };
  }
}

let pdfJsLoadPromise: Promise<void> | null = null;

function ensurePdfJsLoaded(): Promise<void> {
  if (window.pdfjsLib) return Promise.resolve();
  if (pdfJsLoadPromise) return pdfJsLoadPromise;

  pdfJsLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    script.async = true;
    script.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      }
      resolve();
    };
    script.onerror = () => reject(new Error('Failed to load PDF.js'));
    document.head.appendChild(script);
  });

  return pdfJsLoadPromise;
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
 * Render a fast thumbnail preview for the first page of a PDF.
 */
export async function renderPdfThumbnail(
  file: File,
  pageNum: number = 1
): Promise<string> {
  try {
    await ensurePdfJsLoaded();
    if (!window.pdfjsLib) return '';
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer });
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
