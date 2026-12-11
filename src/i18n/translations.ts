import { UR } from './locales/ur';
import { AR } from './locales/ar';
import { ES } from './locales/es';
import { PT } from './locales/pt';
import { DE } from './locales/de';
import { FR } from './locales/fr';
import { HI } from './locales/hi';

export interface TranslationSet {
  // SEO
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string[];
  // Nav & Footer
  navMergePdf: string;
  navSplitPdf: string;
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
  dragDropFiles: string;
  dragDropFile: string;
  supportedFormat: string;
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
  mergeTool: {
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
  };
  splitTool: {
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
  };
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
  navGuides: 'Guides',
  navAbout: 'About',
  navContact: 'Contact',
  footerTagline:
    'Free, fast, and 100% private in-browser Merge PDF and Split PDF tools. Your files never leave your device.',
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
  dragDropFiles: 'or drag and drop your files here',
  dragDropFile: 'or drag and drop your file here',
  supportedFormat: 'Supported format: .pdf • Max size: 100MB per file • 100% Private',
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
    seoTitle: 'Split PDF Online Free — Extract Pages & Separate PDF Files | SimplePDF',
    seoDescription:
      'Split PDF files online for free with SimplePDF. Extract specific pages, custom ranges, or split every page into separate PDFs in a ZIP. 100% private, zero uploads.',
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
