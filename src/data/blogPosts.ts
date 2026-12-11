export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  ordered?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  excerpt: string;
  readTime: string;
  publishedAt: string;
  modifiedAt: string;
  targetToolPath: '/merge-pdf' | '/split-pdf';
  targetToolName: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-merge-pdf',
    title: 'How to Merge PDF Files Online for Free (Windows, Mac & Mobile)',
    seoTitle: 'How to Merge PDF Files Online Free — Guide | SimplePDF',
    seoDescription:
      'Learn how to merge multiple PDF files into one document on Windows, Mac, Android, or iPhone for free. 100% private in-browser guide with zero uploads.',
    seoKeywords: [
      'how to merge pdf files',
      'how to combine pdf files',
      'merge pdf on windows',
      'merge pdf on mac',
      'merge pdf without adobe acrobat',
      'combine multiple pdfs into one',
    ],
    excerpt:
      'A complete step-by-step guide to combining multiple PDF documents into a single clean file without installing software or uploading sensitive files.',
    readTime: '4 min read',
    publishedAt: '2026-12-08',
    modifiedAt: '2026-12-08',
    targetToolPath: '/merge-pdf',
    targetToolName: 'Open Merge PDF Tool',
    sections: [
      {
        heading: 'Why Combine Multiple PDF Files Into One?',
        paragraphs: [
          'Sending five separate PDF attachments in an email makes it harder for clients, professors, or hiring managers to review your work. Combining your documents into a single, properly ordered PDF keeps everything organized and ensures pages appear in the exact sequence you intended.',
        ],
        bullets: [
          'Job applications: Combine your resume, cover letter, and certificates into one PDF.',
          'Accounting & invoices: Merge monthly receipts and expense reports for clean record-keeping.',
          'Academic submissions: Join lecture notes, research papers, and cover pages into one file.',
        ],
      },
      {
        heading: 'Step-by-Step: How to Merge PDF Files on SimplePDF',
        paragraphs: [
          'You do not need Adobe Acrobat or any paid desktop software. SimplePDF runs directly inside your browser on Windows, macOS, Linux, Android, and iOS:',
        ],
        bullets: [
          '1. Open the Merge PDF tool and click "Select PDF Files" (or drag and drop your PDFs).',
          '2. Review the first-page thumbnail and page count of each uploaded document.',
          '3. Use the Up and Down arrows on any card to arrange the exact file sequence.',
          '4. Click "Merge PDF" — your combined document is assembled locally in milliseconds.',
          '5. Click "Download PDF" to save your merged file with zero watermarks.',
        ],
      },
      {
        heading: 'Pro Tips for Clean Merged PDFs',
        paragraphs: [
          'To avoid unexpected formatting issues when joining multiple PDFs, keep these quick checks in mind:',
        ],
        bullets: [
          'Unlock password-protected PDFs first: Encrypted files cannot be copied into a new PDF until unlocked.',
          'Check file order before clicking Merge: Use the Up/Down arrows so your cover page comes first.',
          'Keep originals backed up: Even though SimplePDF never modifies your source files, keeping originals organized is always good practice.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-split-pdf',
    title: 'How to Split PDF Pages Online Without Adobe Acrobat',
    seoTitle: 'How to Split PDF Pages Online Free — Guide | SimplePDF',
    seoDescription:
      'Learn how to split a PDF into individual pages or extract custom page ranges online for free. Fast, private browser-based guide with zero server uploads.',
    seoKeywords: [
      'how to split pdf pages',
      'extract pages from pdf',
      'separate pdf pages',
      'split pdf without adobe acrobat',
      'save one page of a pdf',
      'split pdf into multiple files',
    ],
    excerpt:
      'Discover how to extract specific pages or separate every page of a large PDF into standalone files in seconds—100% privately in your browser.',
    readTime: '4 min read',
    publishedAt: '2026-12-08',
    modifiedAt: '2026-12-08',
    targetToolPath: '/split-pdf',
    targetToolName: 'Open Split PDF Tool',
    sections: [
      {
        heading: 'When Should You Split a PDF Document?',
        paragraphs: [
          'Large PDFs—such as 100-page manuals, scanned contract packets, or full textbooks—are often too heavy to share when someone only needs two or three specific pages. Splitting lets you share only what matters.',
        ],
        bullets: [
          'Extract a single signed page or invoice from a multi-page scanned packet.',
          'Pull out individual chapters or study worksheets from a large textbook PDF.',
          'Separate batch employee payslips or forms into individual PDF files.',
        ],
      },
      {
        heading: 'Two Ways to Split a PDF on SimplePDF',
        paragraphs: [
          'SimplePDF gives you two flexible splitting modes depending on what you need:',
        ],
        bullets: [
          'Extract Custom Range (Single PDF): Enter exact pages or ranges like "1-3, 5, 8-10" to create one clean PDF containing only those pages.',
          'Split Every Page (ZIP Archive): Automatically turns every single page of your PDF into its own separate PDF file, neatly packaged inside one downloadable ZIP.',
        ],
      },
      {
        heading: 'Is Splitting PDFs Online Safe for Confidential Files?',
        paragraphs: [
          'On traditional PDF websites, uploading a bank statement or legal contract sends your file to a remote server. SimplePDF works differently: all page extraction and ZIP packaging happen 100% locally in your browser memory. Zero bytes ever leave your device.',
        ],
      },
    ],
  },
  {
    slug: 'pdf-split-and-merge-basic-guide',
    title: 'PDF Split and Merge: A Basic Guide for Beginners',
    seoTitle: 'PDF Split and Merge: A Basic Guide for Beginners | SimplePDF',
    seoDescription:
      'Learn the basics of PDF split and merge: when to combine PDF files, when to extract pages, and how to do both online for free without uploading your files.',
    seoKeywords: [
      'pdf split and merge basic',
      'pdf split and merge online',
      'pdf split software online',
      'basic pdf split and merge',
      'simple pdf software',
    ],
    excerpt:
      'If you work with PDF files, two tasks come up again and again: combining several documents into one, and pulling specific pages out of a large file. This basic guide explains PDF split and merge in simple words, and shows how to do both online for free.',
    readTime: '3 min read',
    publishedAt: '2026-12-11',
    modifiedAt: '2026-12-11',
    targetToolPath: '/merge-pdf',
    targetToolName: 'Open Merge PDF Tool',
    sections: [
      {
        heading: 'What does "merge PDF" mean?',
        paragraphs: [
          'Merging means taking two or more separate PDF files and joining them into a single document, in the order you choose. It is useful when you need to send one file instead of many — for example, combining a CV, certificates, and a cover letter into one PDF for a job application.',
        ],
      },
      {
        heading: 'What does "split PDF" mean?',
        paragraphs: [
          'Splitting is the opposite: you take one PDF and extract only the pages you need, or separate every page into its own file. It is useful when a document is long but you only need one chapter, one invoice, or a few pages to share.',
        ],
      },
      {
        heading: 'Split and merge PDF online, step by step',
        paragraphs: [],
        ordered: true,
        bullets: [
          'Open the Merge PDF tool, select your files, arrange them in order, and download the combined PDF.',
          'Open the Split PDF tool, select your file, choose a page range like "1-3, 5" or split every page into a ZIP archive, and download the result.',
          'Both tools run entirely in your browser. Your files are never uploaded to a server, so private documents stay private.',
        ],
      },
      {
        heading: 'Which one do you need?',
        paragraphs: [
          'Choose merge when you have many files and want one. Choose split when you have one file and want only some of its pages. Many people use both together: split out the pages they need from different documents, then merge those pages into a single new file.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'Is basic PDF split and merge really free? Yes. SimplePDF is completely free with no sign-up, no watermarks, and no hidden limits on the basics.',
          'Do I need to install software? No. SimplePDF is simple PDF software that works in any modern browser on Windows, Mac, Android, and iOS.',
          'Are my files uploaded anywhere? Never. All processing happens locally on your device.',
        ],
      },
    ],
  },
];
