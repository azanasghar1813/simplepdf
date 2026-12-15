export type ToolId =
  | 'merge-pdf'
  | 'split-pdf'
  | 'compress-pdf'
  | 'jpg-to-pdf'
  | 'pdf-to-jpg';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolMeta {
  id: ToolId;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  path: string;
  icon: 'Files' | 'Scissors' | 'Minimize2' | 'Image' | 'FileImage';
  acceptedFileTypes: string[];
  maxFilesFree: number;
  maxFileSizeFreeMB: number;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  whatItDoes: string;
  howToSteps: string[];
  features: string[];
  useCases: string[];
  faqs: ToolFaq[];
}

export interface UploadedFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  previewUrl?: string;
  pageCount?: number;
}

export interface RenderedPageImage {
  pageNum: number;
  dataUrl: string;
  blob: Blob;
  fileName: string;
}

export interface ProcessingResult {
  downloadUrl: string;
  fileName: string;
  fileSize: number;
  originalTotalSize: number;
  savedPercentage?: number;
  alreadyOptimized?: boolean;
  pageImages?: RenderedPageImage[];
}
