import { ToolMeta } from '../types';

export const TOOLS: ToolMeta[] = [
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    shortName: 'Merge',
    description: 'Combine multiple PDF files into a single unified document in any order.',
    longDescription:
      'Merge PDF files online effortlessly. Drag and drop your documents, arrange them in the exact sequence you want, and combine multiple PDFs into one clean document with 100% in-browser privacy.',
    path: '/merge-pdf',
    icon: 'Files',
    acceptedFileTypes: ['.pdf'],
    maxFilesFree: 20,
    maxFileSizeFreeMB: 100,
    seoTitle: 'Merge PDF Online Free — Combine Multiple PDF Files Into One | SimplePDF',
    seoDescription:
      'Merge PDF files online for free with SimplePDF. Combine multiple PDFs into one document in seconds. Reorder pages, zero watermarks, and 100% private in-browser processing.',
    seoKeywords: [
      'merge pdf',
      'combine pdf',
      'join pdf files',
      'merge pdf online free',
      'combine multiple pdf files into one',
      'pdf merger without watermark',
      'free pdf joiner',
      'merge pdf securely',
      'combine pdf documents',
    ],
    whatItDoes:
      'The Merge PDF tool takes two or more separate PDF documents and joins all of their pages into one single, continuous PDF file. Instead of sending multiple attachments or juggling scattered documents, you can organize reports, invoices, contracts, and study notes into one unified file while preserving original fonts, vector graphics, and page layout.',
    howToSteps: [
      'Click "Select PDF Files" or drag and drop two or more PDFs into the upload area.',
      'Check each file thumbnail and page count, then use the Up/Down arrows to set your preferred order.',
      'Click "Merge PDF" to combine all selected documents locally in your browser.',
      'Download your merged PDF immediately — with no watermarks and zero server uploads.',
    ],
    features: [
      'Combine up to 20 PDF files in a single merge operation.',
      'Instant file reordering with live page count and first-page thumbnail preview.',
      '100% client-side processing — your confidential PDFs never leave your device.',
      'Zero watermarks, zero registration, and full preservation of original PDF quality.',
    ],
    useCases: [
      'Students & Researchers: Combine lecture slides, assignments, and reference papers into one submission file.',
      'Business & Finance: Merge monthly invoices, receipts, and expense reports into a single audit-ready PDF.',
      'Job Seekers: Join your resume, cover letter, and portfolio certificates into one professional application packet.',
      'Legal & Real Estate: Consolidate signed agreements, disclosures, and IDs into a unified closing package.',
    ],
    faqs: [
      {
        question: 'Is it safe to merge confidential PDF files on SimplePDF?',
        answer:
          'Yes. SimplePDF processes every PDF 100% locally inside your web browser using JavaScript memory. Your files are never uploaded to any server, making it safe for contracts, tax documents, and personal records.',
      },
      {
        question: 'How many PDF files can I combine at once?',
        answer:
          'You can merge up to 20 PDF files at a time (up to 100MB per file) completely free without creating an account.',
      },
      {
        question: 'Will merging PDFs reduce my document quality or add a watermark?',
        answer:
          'No. Our PDF merger copies your original PDF pages directly without re-compressing text or images, and we never add watermarks to your output file.',
      },
      {
        question: 'Can I change the order of PDF files before merging?',
        answer:
          'Yes. After adding your PDFs, use the Up and Down arrow buttons on each file card to arrange the exact sequence before clicking Merge PDF.',
      },
    ],
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    shortName: 'Split',
    description: 'Separate one page, extract custom page ranges, or split every page into individual PDFs.',
    longDescription:
      'Split a PDF into individual pages or extract custom page ranges (e.g., 1-3, 5, 8-10) in seconds. Fast, free, and 100% private in-browser processing with zero file uploads.',
    path: '/split-pdf',
    icon: 'Scissors',
    acceptedFileTypes: ['.pdf'],
    maxFilesFree: 1,
    maxFileSizeFreeMB: 100,
    seoTitle: 'Split PDF Online Free — Extract Pages & Separate PDF Files | SimplePDF',
    seoDescription:
      'Split PDF files online for free with SimplePDF. Extract specific pages, custom ranges, or split every page into separate PDFs in a ZIP. 100% private, zero uploads.',
    seoKeywords: [
      'split pdf',
      'extract pdf pages',
      'separate pdf pages',
      'split pdf online free',
      'cut pdf pages',
      'divide pdf into multiple files',
      'pdf splitter without watermark',
      'extract pages from pdf',
      'split pdf by page range',
    ],
    whatItDoes:
      'The Split PDF tool lets you break apart a large PDF document into smaller, focused files. Whether you need only pages 2–5 of a 100-page manual or want every single page saved as its own separate PDF inside a ZIP archive, Split PDF extracts the exact pages you need without altering formatting or quality.',
    howToSteps: [
      'Upload the PDF file you want to split (up to 100MB).',
      'Choose either "Extract Custom Range" (e.g., 1-3, 5, 8) or "Split All Pages (ZIP)".',
      'Click "Split PDF" to process the document instantaneously in your browser.',
      'Download your extracted PDF or ZIP archive of individual pages right away.',
    ],
    features: [
      'Two flexible modes: extract specific page ranges into one PDF or split every page into separate PDFs (ZIP).',
      'Automatic page count detection so you always know the exact page range of your document.',
      '100% client-side execution — private files stay strictly on your device.',
      'Preserves original hyperlinks, fonts, and high-resolution graphics.',
    ],
    useCases: [
      'Office & Admin: Extract a single invoice or signed signature page from a multi-page scanned packet.',
      'Students & Teachers: Pull specific chapters or worksheets out of a large textbook PDF.',
      'HR & Operations: Separate individual employee forms or payslips from a combined batch PDF.',
      'Legal & Compliance: Share only relevant exhibits or clauses without exposing an entire confidential binder.',
    ],
    faqs: [
      {
        question: 'How do I extract specific pages from a PDF?',
        answer:
          'Select "Extract Custom Range" and enter page numbers separated by commas or hyphens—for example, "1-3, 5, 8-10". SimplePDF will create a new PDF containing only those pages.',
      },
      {
        question: 'Can I split every page of a PDF into separate files at once?',
        answer:
          'Yes! Select the "Split All Pages (ZIP)" option. SimplePDF will convert each page into its own standalone PDF file and package them all into a single downloadable ZIP archive.',
      },
      {
        question: 'Are my PDF files uploaded to a server when splitting?',
        answer:
          'Never. All page extraction and ZIP packaging happen locally in your browser memory. Your document never leaves your computer or mobile phone.',
      },
      {
        question: 'Does splitting a PDF affect text clarity or formatting?',
        answer:
          'No. Pages are copied directly at the PDF object level, preserving 100% of the original text crispness, vector shapes, and embedded fonts.',
      },
    ],
  },
];
