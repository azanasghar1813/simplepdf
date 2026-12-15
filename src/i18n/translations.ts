import { UR } from './locales/ur';
import { AR } from './locales/ar';
import { ES } from './locales/es';
import { PT } from './locales/pt';
import { DE } from './locales/de';
import { FR } from './locales/fr';
import { HI } from './locales/hi';

export interface LocalizedToolContent {
  name: string;
  description: string;
  longDescription: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  whatItDoes: string;
  howToSteps: string[];
  features: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
}

export interface TranslationSet {
  // SEO
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string[];
  // Nav & Footer
  navMergePdf: string;
  navSplitPdf: string;
  navCompressPdf: string;
  navJpgToPdf: string;
  navPdfToJpg: string;
  navGuides: string;
  navAbout: string;
  navContact: string;
  footerTagline: string;
  footerToolsHeading: string;
  footerLegalHeading: string;
  footerHowToMerge: string;
  footerHowToSplit: string;
  footerFaqs: string;
  footerAbout: string;
  footerContact: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDisclaimer: string;
  footerCookies: string;
  footerRights: string;
  footerClientSide: string;
  // Home
  heroBadge: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  openTool: string;
  whyZeroTitle: string;
  whyZeroDesc: string;
  whyFastTitle: string;
  whyFastDesc: string;
  whyFreeTitle: string;
  whyFreeDesc: string;
  guideHeading: string;
  guideSubheading: string;
  guideIntroExtra: string;
  howMergeHelps: string;
  howSplitHelps: string;
  faqHeading: string;
  homeFaqs: { question: string; answer: string }[];
  // Workspace
  backToHome: string;
  switchTo: string;
  selectPdfFiles: string;
  selectSinglePdf: string;
  selectImages: string;
  dragDropFiles: string;
  dragDropFile: string;
  supportedFormat: string;
  supportedImageFormat: string;
  selectedFile: string;
  selectedFiles: string;
  totalLabel: string;
  addMore: string;
  clearAll: string;
  extractCustomRange: string;
  splitEveryPageZip: string;
  pagesToExtractLabel: string;
  totalPagesLabel: string;
  splitAllHint: string;
  addMoreHint: string;
  compressModeLabel: string;
  compressLight: string;
  compressLightDesc: string;
  compressBalanced: string;
  compressBalancedDesc: string;
  compressStrong: string;
  compressStrongDesc: string;
  compressGrayscaleLabel: string;
  smallerLabel: string;
  pageSizeLabel: string;
  pageSizeFit: string;
  orientationLabel: string;
  orientationAuto: string;
  orientationPortrait: string;
  orientationLandscape: string;
  jpgQualityLabel: string;
  jpgQualityStandard: string;
  jpgQualityHigh: string;
  originalSizeLabel: string;
  compressedSizeLabel: string;
  savedLabel: string;
  alreadyOptimizedMsg: string;
  downloadAllZip: string;
  downloadPageLabel: string;
  processedLocally: string;
  processingTitle: string;
  readyTitle: string;
  downloadPdf: string;
  downloadZip: string;
  processAnother: string;
  errorTitle: string;
  tryAgain: string;
  whatDoesItDo: string;
  howToUse: string;
  keyFeatures: string;
  commonUseCases: string;
  // Tools localized
  mergeTool: LocalizedToolContent;
  splitTool: LocalizedToolContent;
  compressTool: LocalizedToolContent;
  jpgToPdfTool: LocalizedToolContent;
  pdfToJpgTool: LocalizedToolContent;
  // Cookie Banner
  cookieText: string;
  cookiePolicyLink: string;
  privacyPolicyLink: string;
  cookieEssential: string;
  cookieAccept: string;
}

const EN: TranslationSet = {
  siteTitle: 'SimplePDF — Merge & Split PDF Online Free (100% Private)',
  siteDescription:
    'Merge multiple PDF files or split PDF pages online for free. 100% private in-browser processing with zero server uploads, no watermarks, and instant download.',
  siteKeywords: [
    'merge pdf',
    'split pdf',
    'combine pdf',
    'join pdf files',
    'extract pdf pages',
    'merge pdf online free',
    'split pdf online free',
    'pdf merger',
    'pdf splitter',
  ],
  navMergePdf: 'Merge PDF',
  navSplitPdf: 'Split PDF',
  navCompressPdf: 'Compress PDF',
  navJpgToPdf: 'JPG to PDF',
  navPdfToJpg: 'PDF to JPG',
  navGuides: 'Guides',
  navAbout: 'About',
  navContact: 'Contact',
  footerTagline:
    'Free PDF tools — merge, split, compress, and convert PDFs 100% in your browser. Your files never leave your device.',
  footerToolsHeading: 'PDF Tools',
  footerLegalHeading: 'Company & Legal',
  footerHowToMerge: 'How to Merge PDF',
  footerHowToSplit: 'How to Split PDF',
  footerFaqs: 'PDF FAQs',
  footerAbout: 'About Us',
  footerContact: 'Contact Us',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Service',
  footerDisclaimer: 'Disclaimer',
  footerCookies: 'Cookie Policy',
  footerRights: 'All rights reserved.',
  footerClientSide: '100% Client-Side Processing • Zero File Uploads',
  heroBadge: '100% Private • Client-Side PDF Processing',
  heroTitleStart: 'Merge & Split PDFs',
  heroTitleAccent: 'Effortlessly',
  heroSubtitle:
    'Combine multiple PDF documents into one file or extract specific pages in seconds. Fast, free, no watermarks, and zero server uploads.',
  openTool: 'Open',
  whyZeroTitle: 'Zero Server Uploads',
  whyZeroDesc:
    "Your documents never leave your device. All merging and splitting happens locally in your browser's memory.",
  whyFastTitle: 'Instant Processing',
  whyFastDesc:
    'No waiting for slow file uploads or queues. Combine or extract PDF pages in milliseconds.',
  whyFreeTitle: 'Free & Clean Output',
  whyFreeDesc:
    'No watermarks, no account registration, and full preservation of your PDF fonts and layout.',
  guideHeading: 'Everything You Need to Organize PDF Documents',
  guideSubheading:
    'SimplePDF focuses on the two most essential PDF workflows—combining multiple PDF files and splitting large PDFs—without bloated menus or privacy risks.',
  guideIntroExtra:
    'SimplePDF is simple PDF software for everyday document tasks. Whether you need a basic PDF split and merge for a job application, school assignment, or office report, you can split and merge PDF files online in seconds — right in your browser, with zero server uploads. Looking for a PDF split and merge online tool that keeps your files private? SimplePDF does both right in your browser — no uploads, no sign-up, no watermarks.',
  howMergeHelps: 'How Merge PDF Helps You',
  howSplitHelps: 'How Split PDF Helps You',
  faqHeading: 'Frequently Asked Questions',
  homeFaqs: [
    {
      question: 'Are Merge PDF and Split PDF completely free to use?',
      answer:
        'Yes! Both Merge PDF and Split PDF on SimplePDF are 100% free with no hidden fees, no sign-up walls, and no watermarks on your downloaded files.',
    },
    {
      question: 'Does SimplePDF upload my PDF files to a server?',
      answer:
        'No. All PDF merging, page extraction, and ZIP packaging happen locally inside your web browser. Your documents never leave your device.',
    },
    {
      question: 'What is the difference between Merge PDF and Split PDF?',
      answer:
        'Merge PDF combines multiple separate PDF files into one unified document in your chosen order. Split PDF takes a single PDF and lets you extract specific page ranges or separate every page into individual PDFs.',
    },
    {
      question: 'Does SimplePDF work on mobile phones, Mac, and Windows?',
      answer:
        'Yes. SimplePDF works in any modern browser—Chrome, Safari, Edge, or Firefox—on Windows, macOS, Linux, Android, and iOS without installing any software.',
    },
    {
      question: 'What is a basic PDF split and merge tool?',
      answer:
        'A basic PDF split and merge tool lets you do the two most common PDF tasks: combine several PDF files into one document, or extract specific pages from a single PDF. SimplePDF covers both basics in your browser — no installation, no sign-up, and your files never leave your device.',
    },
    {
      question: 'Can I split and merge PDF files online for free?',
      answer:
        'Yes. With SimplePDF you can split and merge PDF files online completely free, with no watermarks and no file uploads. Everything runs locally in your browser, so it works on Windows, Mac, Android, and iOS.',
    },
  ],
  backToHome: 'Back to Home',
  switchTo: 'Switch to',
  selectPdfFiles: 'Select PDF Files',
  selectSinglePdf: 'Select a PDF File',
  selectImages: 'Select JPG / PNG Images',
  dragDropFiles: 'or drag and drop your files here',
  dragDropFile: 'or drag and drop your file here',
  supportedFormat: 'Supported format: .pdf • Max size: 100MB per file • 100% Private',
  supportedImageFormat: 'Supported formats: .jpg, .jpeg, .png • Max size: 50MB per file • 100% Private',
  selectedFile: 'Selected File',
  selectedFiles: 'Selected Files',
  totalLabel: 'Total',
  addMore: '+ Add More',
  clearAll: 'Clear All',
  extractCustomRange: 'Extract Custom Range (Single PDF)',
  splitEveryPageZip: 'Split Every Page (ZIP Archive)',
  pagesToExtractLabel: 'Pages to Extract (e.g. 1-3, 5, 8)',
  totalPagesLabel: 'Total pages',
  splitAllHint:
    'Every page will be saved as an individual PDF file inside a single downloadable ZIP archive.',
  addMoreHint: 'Add at least one more PDF file to merge.',
  compressModeLabel: 'Compression Level',
  compressLight: 'Light',
  compressLightDesc: 'High quality (0.90), up to 2400 px',
  compressBalanced: 'Balanced',
  compressBalancedDesc: 'Best quality-to-size ratio (0.80), up to 1600 px',
  compressStrong: 'Strong',
  compressStrongDesc: 'Maximum compression (0.65), up to 1200 px',
  compressGrayscaleLabel: 'Grayscale (for scanned documents)',
  smallerLabel: 'smaller',
  pageSizeLabel: 'Page Size',
  pageSizeFit: 'Fit to Image',
  orientationLabel: 'Orientation',
  orientationAuto: 'Auto',
  orientationPortrait: 'Portrait',
  orientationLandscape: 'Landscape',
  jpgQualityLabel: 'JPG Quality',
  jpgQualityStandard: 'Standard',
  jpgQualityHigh: 'High',
  originalSizeLabel: 'Original Size',
  compressedSizeLabel: 'Compressed Size',
  savedLabel: 'Saved',
  alreadyOptimizedMsg: 'This PDF is already optimized — no further compression was possible.',
  downloadAllZip: 'Download All Pages (ZIP)',
  downloadPageLabel: 'Download Page',
  processedLocally: 'Processed locally in your browser — zero server uploads',
  processingTitle: 'Processing Your Document...',
  readyTitle: 'Your File is Ready!',
  downloadPdf: 'Download PDF',
  downloadZip: 'Download ZIP',
  processAnother: 'Process Another File',
  errorTitle: 'Something went wrong',
  tryAgain: 'Try Again',
  whatDoesItDo: 'What Does It Do?',
  howToUse: 'How to Use',
  keyFeatures: 'Key Features',
  commonUseCases: 'Common Use Cases',
  mergeTool: {
    name: 'Merge PDF',
    description: 'Combine multiple PDF files into a single unified document in any order.',
    longDescription:
      'Merge PDF files online effortlessly. Drag and drop your documents, arrange them in the exact sequence you want, and combine multiple PDFs into one clean document with 100% in-browser privacy.',
    seoTitle: 'Merge PDF Online Free — Combine PDF Files | SimplePDF',
    seoDescription:
      'Merge PDF files online for free with SimplePDF. Combine multiple PDFs into one document in seconds with page reordering, zero watermarks, and local privacy.',
    seoKeywords: [
      'merge pdf',
      'combine pdf',
      'join pdf files',
      'merge pdf online free',
      'combine multiple pdf files into one',
      'pdf merger without watermark',
    ],
    whatItDoes:
      'The Merge PDF tool takes two or more separate PDF documents and joins all of their pages into one single, continuous PDF file. Organize reports, invoices, contracts, and study notes into one unified file while preserving original fonts and layout.',
    howToSteps: [
      'Click "Select PDF Files" or drag and drop two or more PDFs into the upload area.',
      'Check each file thumbnail and page count, then use the Up/Down arrows to set your order.',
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
      'Students & Researchers: Combine lecture slides, assignments, and papers into one file.',
      'Business & Finance: Merge monthly invoices, receipts, and expense reports into one PDF.',
      'Job Seekers: Join your resume, cover letter, and certificates into one application packet.',
      'Legal & Real Estate: Consolidate signed agreements and disclosures into one package.',
    ],
    faqs: [
      {
        question: 'Is it safe to merge confidential PDF files on SimplePDF?',
        answer:
          'Yes. SimplePDF processes every PDF 100% locally inside your web browser. Your files are never uploaded to any server.',
      },
      {
        question: 'How many PDF files can I combine at once?',
        answer:
          'You can merge up to 20 PDF files at a time (up to 100MB per file) completely free without creating an account.',
      },
      {
        question: 'Will merging PDFs reduce my document quality or add a watermark?',
        answer:
          'No. Our PDF merger copies your original PDF pages directly without re-compressing text or images, and never adds watermarks.',
      },
    ],
  },
  splitTool: {
    name: 'Split PDF',
    description: 'Separate one page, extract custom page ranges, or split every page into individual PDFs.',
    longDescription:
      'Split a PDF into individual pages or extract custom page ranges (e.g., 1-3, 5, 8-10) in seconds. Fast, free, and 100% private in-browser processing with zero file uploads.',
    seoTitle: 'Split PDF Online Free — Extract PDF Pages | SimplePDF',
    seoDescription:
      'Split PDF files online for free with SimplePDF. Extract custom page ranges or split every page into separate PDFs in a ZIP — 100% private, zero uploads.',
    seoKeywords: [
      'split pdf',
      'extract pdf pages',
      'separate pdf pages',
      'split pdf online free',
      'cut pdf pages',
      'pdf splitter without watermark',
    ],
    whatItDoes:
      'The Split PDF tool lets you break apart a large PDF document into smaller, focused files. Whether you need only specific pages or want every single page saved as its own separate PDF inside a ZIP archive, Split PDF extracts the exact pages you need without losing quality.',
    howToSteps: [
      'Upload the PDF file you want to split (up to 100MB).',
      'Choose either "Extract Custom Range" (e.g., 1-3, 5, 8) or "Split Every Page (ZIP)".',
      'Click "Split PDF" to process the document instantaneously in your browser.',
      'Download your extracted PDF or ZIP archive of individual pages right away.',
    ],
    features: [
      'Two flexible modes: extract specific page ranges or split every page into separate PDFs (ZIP).',
      'Automatic page count detection so you always know the exact page range.',
      '100% client-side execution — private files stay strictly on your device.',
      'Preserves original hyperlinks, fonts, and high-resolution graphics.',
    ],
    useCases: [
      'Office & Admin: Extract a single invoice or signature page from a multi-page packet.',
      'Students & Teachers: Pull specific chapters or worksheets out of a large textbook PDF.',
      'HR & Operations: Separate individual employee forms from a combined batch PDF.',
      'Legal & Compliance: Share only relevant exhibits without exposing an entire binder.',
    ],
    faqs: [
      {
        question: 'How do I extract specific pages from a PDF?',
        answer:
          'Select "Extract Custom Range" and enter page numbers separated by commas or hyphens—for example, "1-3, 5, 8-10".',
      },
      {
        question: 'Can I split every page of a PDF into separate files at once?',
        answer:
          'Yes! Select "Split Every Page (ZIP Archive)". SimplePDF converts each page into its own PDF inside one downloadable ZIP.',
      },
      {
        question: 'Are my PDF files uploaded to a server when splitting?',
        answer:
          'Never. All page extraction and ZIP packaging happen locally in your browser memory.',
      },
    ],
  },
  compressTool: {
    name: 'Compress PDF Online Free',
    description: 'Reduce PDF file size online in your browser without losing readability.',
    longDescription:
      'Compressing a PDF reduces its file size so it is easier to email, upload, and store. Everything happens locally in your browser with zero uploads.',
    seoTitle: 'Compress PDF Online Free — Reduce PDF Size | SimplePDF',
    seoDescription:
      'Compress PDF files online for free and reduce PDF size without uploading anything. SimplePDF shrinks your PDF right in your browser — private, fast, no sign-up.',
    seoKeywords: [
      'compress pdf',
      'reduce pdf size',
      'compress pdf online free',
      'shrink pdf',
      'pdf compressor',
    ],
    whatItDoes:
      'Compressing a PDF reduces its file size so it is easier to email, upload, and store. SimplePDF compresses your PDF directly in your browser, so your document never leaves your device — no uploads, no sign-up, and no watermarks on the result.',
    howToSteps: [
      'Select or drop your PDF file.',
      'SimplePDF compresses it instantly in your browser and shows the size saved.',
      'Download the smaller PDF.',
    ],
    features: [
      '100% private — files never leave your device',
      'Free with no sign-up and no watermarks',
      'See original and compressed size before downloading',
      'Works on Windows, Mac, Android, and iOS',
    ],
    useCases: [
      'Email attachments that are too large to send',
      'Job applications with upload size limits',
      'Saving storage space on your phone or computer',
    ],
    faqs: [
      {
        question: 'How do I compress a PDF online for free?',
        answer:
          'Select your PDF above and SimplePDF will compress it in your browser and show you the new file size. Download the smaller file — it is completely free, with no sign-up and no watermarks.',
      },
      {
        question: 'Is it safe to compress PDF files online?',
        answer:
          'With SimplePDF, yes. Your file is never uploaded to a server; all compression happens locally on your device, so private documents stay private.',
      },
      {
        question: 'Will compressing reduce my PDF quality?',
        answer:
          'SimplePDF aims to reduce size while keeping text sharp and readable. For image-heavy files some image quality may be reduced, which is how the size comes down.',
      },
      {
        question: 'Why did my PDF not get smaller?',
        answer:
          'Some PDFs are already optimized. If your file is already compressed, SimplePDF will tell you honestly instead of pretending to shrink it.',
      },
    ],
  },
  jpgToPdfTool: {
    name: 'JPG to PDF Online Free',
    description: 'Convert JPG and PNG photos or scanned images into one clean PDF document.',
    longDescription:
      'Convert JPG to PDF online for free. Combine photos and scanned images into one PDF right in your browser with zero uploads.',
    seoTitle: 'JPG to PDF Online Free — Convert Images | SimplePDF',
    seoDescription:
      'Convert JPG to PDF online for free. Combine photos and scanned images into one PDF right in your browser — no uploads, no sign-up, and no watermarks.',
    seoKeywords: [
      'jpg to pdf',
      'convert jpg to pdf',
      'image to pdf',
      'photos to pdf',
      'jpg to pdf online free',
    ],
    whatItDoes:
      'JPG to PDF converts your photos and scanned images into a single PDF document. Add one image or many, arrange them in order, and download one clean PDF — everything happens in your browser, so your images are never uploaded.',
    howToSteps: [
      'Select or drop your JPG images.',
      'Arrange the images in the order you want.',
      'Download your combined PDF.',
    ],
    features: [
      'Combine multiple images into one PDF',
      '100% private — images never leave your device',
      'Free with no sign-up and no watermarks',
      'Works on Windows, Mac, Android, and iOS',
    ],
    useCases: [
      'Sending scanned documents and ID copies as one PDF',
      'Turning assignment photos into a single PDF for submission',
      'Sharing receipts and notes as one tidy file',
    ],
    faqs: [
      {
        question: 'How do I convert JPG to PDF online for free?',
        answer:
          'Select your JPG images above, arrange them in order, and download the combined PDF. It is completely free, with no sign-up and no watermarks.',
      },
      {
        question: 'Can I combine multiple JPGs into one PDF?',
        answer:
          'Yes. Add as many images as you need, drag them into the right order, and SimplePDF will build a single PDF with one image per page.',
      },
      {
        question: 'Are my images uploaded to a server?',
        answer:
          'Never. SimplePDF converts JPG to PDF locally in your browser, so your photos and documents stay on your device.',
      },
      {
        question: 'Does it work on my phone?',
        answer:
          'Yes. SimplePDF works in any modern browser on Android and iOS, as well as Windows and Mac.',
      },
    ],
  },
  pdfToJpgTool: {
    name: 'PDF to JPG Online Free',
    description: 'Turn every PDF page into a high-quality JPG image and download individually or as ZIP.',
    longDescription:
      'Convert PDF to JPG online for free. Render every PDF page to a clear JPG image directly in your browser with zero uploads.',
    seoTitle: 'PDF to JPG Online Free — Convert Pages | SimplePDF',
    seoDescription:
      'Convert PDF to JPG online for free. Turn every PDF page into a high-quality JPG image right in your browser — no uploads, no sign-up, no watermarks.',
    seoKeywords: [
      'pdf to jpg',
      'convert pdf to jpg',
      'pdf to image',
      'pdf to jpg online free',
      'save pdf as jpg',
    ],
    whatItDoes:
      'PDF to JPG converts each page of your PDF into a JPG image. Download pages one by one or all together as a ZIP. Everything runs in your browser, so your document is never uploaded to a server.',
    howToSteps: [
      'Select or drop your PDF file.',
      'SimplePDF converts every page to a JPG image.',
      'Download single pages or all pages as a ZIP.',
    ],
    features: [
      'Every page converted to a JPG image',
      'Download pages individually or as one ZIP',
      '100% private — files never leave your device',
      'Free with no sign-up and no watermarks',
    ],
    useCases: [
      'Sharing a PDF page as an image on WhatsApp or social media',
      'Using a document page in a presentation or assignment',
      'Saving certificate or result pages as photos',
    ],
    faqs: [
      {
        question: 'How do I convert PDF to JPG online for free?',
        answer:
          'Select your PDF above and SimplePDF will convert every page into a JPG image in your browser. Download the pages you need — free, with no sign-up and no watermarks.',
      },
      {
        question: 'Can I download all pages at once?',
        answer:
          'Yes. After conversion you can download each JPG separately or get all pages together in one ZIP file.',
      },
      {
        question: 'Is my PDF uploaded anywhere?',
        answer:
          'No. The conversion happens locally on your device, so private documents never leave your browser.',
      },
      {
        question: 'What quality are the JPG images?',
        answer:
          'Pages are rendered at a clear, readable resolution suitable for sharing, presentations, and printing small copies.',
      },
    ],
  },
  cookieText:
    'We use essential browser storage and third-party advertising/analytics cookies (such as Google AdSense) to keep SimplePDF free. Your PDF files are never uploaded.',
  cookiePolicyLink: 'Cookie Policy',
  privacyPolicyLink: 'Privacy Policy',
  cookieEssential: 'Essential Only',
  cookieAccept: 'Accept All',
};

const TRANSLATIONS: Record<string, TranslationSet> = {
  en: EN,
  es: ES,
  pt: PT,
  de: DE,
  fr: FR,
  ar: AR,
  hi: HI,
  ur: UR,
};

export function getTranslations(lang: string): TranslationSet {
  return TRANSLATIONS[lang] || EN;
}
