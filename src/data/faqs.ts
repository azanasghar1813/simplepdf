export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are SimplePDF Merge and Split tools completely free?',
    answer:
      'Yes. Both Merge PDF and Split PDF are 100% free with no hidden fees, no account sign-up, and no watermarks on your downloaded files.',
  },
  {
    question: 'Are my PDF files uploaded to any server?',
    answer:
      'Never. SimplePDF runs 100% locally inside your web browser using JavaScript memory. Your documents never leave your computer, tablet, or phone.',
  },
  {
    question: 'What is the maximum file size and file limit?',
    answer:
      'You can merge up to 20 PDF files at once (up to 100MB per file), and split PDFs up to 100MB per file.',
  },
  {
    question: 'Can I reorder PDF files before merging them?',
    answer:
      'Yes. After selecting your PDF files, use the Up and Down arrow buttons on each file card to set the exact page sequence before clicking Merge PDF.',
  },
  {
    question: 'How do I split specific pages vs. every page of a PDF?',
    answer:
      'In Split PDF, choose "Extract Custom Range" and type pages like "1-3, 5, 8-10" to create one PDF, or choose "Split Every Page (ZIP Archive)" to save every page as a separate PDF inside a ZIP file.',
  },
  {
    question: 'Why did I get an error on a password-protected PDF?',
    answer:
      'Encrypted PDFs prevent copying pages until unlocked. Please remove the password lock from the PDF before merging or splitting it.',
  },
  {
    question: 'Does SimplePDF work on Android, iPhone, Mac, and Windows?',
    answer:
      'Yes. SimplePDF works directly in Chrome, Safari, Edge, and Firefox across Windows, macOS, Linux, Android, and iOS without installing any app.',
  },
];
