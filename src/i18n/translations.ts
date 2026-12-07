export interface TranslationSet {
  // SEO
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string[];
  // Nav & Footer
  navMergePdf: string;
  navSplitPdf: string;
  navAbout: string;
  navContact: string;
  footerTagline: string;
  footerToolsHeading: string;
  footerLegalHeading: string;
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
  navAbout: 'About',
  navContact: 'Contact',
  footerTagline:
    'Free, fast, and 100% private in-browser Merge PDF and Split PDF tools. Your files never leave your device.',
  footerToolsHeading: 'PDF Tools',
  footerLegalHeading: 'Company & Legal',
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

const UR: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — PDF ضم اور تقسیم کریں مفت (100% محفوظ)',
  siteDescription:
    'متعدد PDF فائلوں کو مفت میں ضم (Merge) کریں یا مخصوص صفحات کو تقسیم (Split) کریں۔ 100% محفوظ براؤزر پروسیسنگ، بغیر کسی سرور اپ لوڈ اور واٹر مارک کے۔',
  siteKeywords: ['merge pdf', 'split pdf', 'pdf ضم کریں', 'pdf تقسیم کریں', 'simplepdf'],
  navMergePdf: 'PDF ضم کریں',
  navSplitPdf: 'PDF تقسیم کریں',
  navAbout: 'ہمارے بارے میں',
  navContact: 'رابطہ کریں',
  footerTagline:
    'مفت، تیز اور 100% محفوظ براؤزر پر مبنی Merge PDF اور Split PDF ٹولز۔ آپ کی فائلیں کبھی آپ کے ڈیوائس سے باہر نہیں جاتیں۔',
  footerToolsHeading: 'PDF ٹولز',
  footerLegalHeading: 'کمپنی اور قانونی صفحات',
  footerAbout: 'ہمارے بارے میں',
  footerContact: 'رابطہ کریں',
  footerPrivacy: 'رازداری کی پالیسی',
  footerTerms: 'سروس کی شرائط',
  footerDisclaimer: 'ڈس کلیمر',
  footerCookies: 'کوکی پالیسی',
  footerRights: 'جملہ حقوق محفوظ ہیں۔',
  footerClientSide: '100% کلائنٹ سائیڈ پروسیسنگ • کوئی سرور اپ لوڈ نہیں',
  heroBadge: '100% محفوظ • براؤزر میں براہ راست پروسیسنگ',
  heroTitleStart: 'PDF فائلیں ضم اور تقسیم کریں',
  heroTitleAccent: 'آسانی سے',
  heroSubtitle:
    'متعدد PDF فائلوں کو ایک فائل میں جوڑیں یا چند سیکنڈوں میں مخصوص صفحات الگ کریں۔ تیز، مفت، بغیر واٹر مارک اور بغیر اپ لوڈ کے۔',
  openTool: 'کھولیں',
  whyZeroTitle: 'کوئی سرور اپ لوڈ نہیں',
  whyZeroDesc: 'آپ کی دستاویزات کبھی سرور پر نہیں جاتیں۔ سارا کام آپ کے براؤزر کی میموری میں ہوتا ہے۔',
  whyFastTitle: 'فوری پروسیسنگ',
  whyFastDesc: 'اپ لوڈ یا انتظار کے بغیر ملی سیکنڈز میں PDF فائلیں ضم یا تقسیم کریں۔',
  whyFreeTitle: 'مفت اور صاف رزلٹ',
  whyFreeDesc: 'بغیر کسی واٹر مارک، اکاؤنٹ یا فیس کے اصل کوالٹی میں PDF ڈاؤن لوڈ کریں۔',
  guideHeading: 'PDF دستاویزات کو منظم کرنے کے تمام ضروری ٹولز',
  guideSubheading:
    'SimplePDF دو سب سے اہم PDF ٹولز—فائلیں جوڑنے اور صفحات الگ کرنے—پر توجہ دیتا ہے، بغیر کسی پیچیدگی یا پرائیویسی خطرے کے۔',
  howMergeHelps: 'Merge PDF کیسے مدد کرتا ہے',
  howSplitHelps: 'Split PDF کیسے مدد کرتا ہے',
  faqHeading: 'اکثر پوچھے گئے سوالات',
  backToHome: 'ہوم پیج پر واپس جائیں',
  switchTo: 'تبدیل کریں:',
  selectPdfFiles: 'PDF فائلیں منتخب کریں',
  selectSinglePdf: 'PDF فائل منتخب کریں',
  dragDropFiles: 'یا اپنی فائلیں یہاں ڈریگ اینڈ ڈراپ کریں',
  dragDropFile: 'یا اپنی فائل یہاں ڈریگ اینڈ ڈراپ کریں',
  supportedFormat: 'سپورٹڈ فارمیٹ: .pdf • زیادہ سے زیادہ سائز: 100MB • 100% محفوظ',
  selectedFile: 'منتخب شدہ فائل',
  selectedFiles: 'منتخب شدہ فائلیں',
  totalLabel: 'کل سائز',
  addMore: '+ مزید شامل کریں',
  clearAll: 'سب صاف کریں',
  extractCustomRange: 'مخصوص صفحات نکالیں (ایک PDF)',
  splitEveryPageZip: 'ہر صفحہ الگ کریں (ZIP فائل)',
  pagesToExtractLabel: 'نکالنے کے لیے صفحات (مثلاً 1-3, 5, 8)',
  totalPagesLabel: 'کل صفحات',
  splitAllHint: 'ہر صفحہ ایک الگ PDF فائل بن کر ایک ZIP آرکائیو میں محفوظ ہو جائے گا۔',
  addMoreHint: 'ضم کرنے کے لیے کم از کم ایک اور PDF فائل شامل کریں۔',
  processedLocally: 'آپ کے براؤزر میں مقامی طور پر پروسیس کیا گیا — کوئی اپ لوڈ نہیں',
  processingTitle: 'آپ کی دستاویز پر کام ہو رہا ہے...',
  readyTitle: 'آپ کی فائل تیار ہے!',
  downloadPdf: 'PDF ڈاؤن لوڈ کریں',
  downloadZip: 'ZIP ڈاؤن لوڈ کریں',
  processAnother: 'دوسری فائل پروسیس کریں',
  errorTitle: 'کچھ غلط ہو گیا',
  tryAgain: 'دوبارہ کوشش کریں',
  whatDoesItDo: 'یہ ٹول کیا کرتا ہے؟',
  howToUse: 'استعمال کرنے کا طریقہ',
  keyFeatures: 'اہم خصوصیات',
  commonUseCases: 'عام استعمالات',
  mergeTool: {
    ...EN.mergeTool,
    name: 'PDF ضم کریں (Merge PDF)',
    description: 'متعدد PDF فائلوں کو اپنی مرضی کی ترتیب سے ایک دستاویز میں جوڑیں۔',
    longDescription:
      'آن لائن PDF فائلیں آسانی سے ضم کریں۔ اپنی دستاویزات کو ترتیب دیں اور 100% براؤزر پرائیویسی کے ساتھ ایک صاف PDF بنائیں۔',
    seoTitle: 'PDF ضم کریں مفت آن لائن — متعدد PDF فائلوں کو ایک بنائیں | SimplePDF',
    seoDescription:
      'SimplePDF کے ساتھ مفت میں PDF فائلیں ضم کریں۔ بغیر واٹر مارک اور بغیر سرور اپ لوڈ کے چند سیکنڈوں میں PDFs جوڑیں۔',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'PDF تقسیم کریں (Split PDF)',
    description: 'ایک صفحہ الگ کریں، مخصوص صفحات نکالیں، یا ہر صفحے کو الگ PDF بنائیں۔',
    longDescription:
      'چند سیکنڈوں میں PDF سے مخصوص صفحات (مثلاً 1-3, 5, 8-10) نکالیں یا ہر صفحہ الگ PDF میں تبدیل کریں۔',
    seoTitle: 'PDF تقسیم کریں مفت آن لائن — صفحات الگ کریں | SimplePDF',
    seoDescription:
      'SimplePDF کے ساتھ مفت میں PDF صفحات تقسیم کریں یا مخصوص رینج نکالیں۔ 100% محفوظ اور تیز براؤزر پروسیسنگ۔',
  },
  cookieText:
    'ہم SimplePDF کو مفت رکھنے کے لیے ضروری براؤزر اسٹوریج اور گوگل ایڈسینس کوکیز استعمال کرتے ہیں۔ آپ کی PDF فائلیں کبھی اپ لوڈ نہیں ہوتیں۔',
  cookiePolicyLink: 'کوکی پالیسی',
  privacyPolicyLink: 'رازداری کی پالیسی',
  cookieEssential: 'صرف ضروری',
  cookieAccept: 'سب قبول کریں',
};

const AR: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — دمج وتقسيم ملفات PDF مجاناً (خصوصية 100%)',
  siteDescription:
    'ادمج عدة ملفات PDF أو قم بتقسيم صفحات PDF مجاناً عبر الإنترنت. معالجة محلية 100% داخل المتصفح بدون رفع الملفات إلى أي خادم.',
  siteKeywords: ['دمج pdf', 'تقسيم pdf', 'merge pdf', 'split pdf', 'simplepdf'],
  navMergePdf: 'دمج PDF',
  navSplitPdf: 'تقسيم PDF',
  navAbout: 'من نحن',
  navContact: 'اتصل بنا',
  footerTagline:
    'أدوات مجانية وسريعة لدمج وتقسيم ملفات PDF داخل المتصفح بخصوصية تامة 100%.',
  footerToolsHeading: 'أدوات PDF',
  footerLegalHeading: 'الشركة والصفحات القانونية',
  footerAbout: 'من نحن',
  footerContact: 'اتصل بنا',
  footerPrivacy: 'سياسة الخصوصية',
  footerTerms: 'شروط الخدمة',
  footerDisclaimer: 'إخلاء المسؤولية',
  footerCookies: 'سياسة ملفات تعريف الارتباط',
  footerRights: 'جميع الحقوق محفوظة.',
  footerClientSide: 'معالجة محلية 100% • بدون رفع ملفات',
  heroBadge: 'خصوصية 100% • معالجة مباشرة في المتصفح',
  heroTitleStart: 'دمج وتقسيم ملفات PDF',
  heroTitleAccent: 'بكل سهولة',
  heroSubtitle:
    'اجمع عدة ملفات PDF في مستند واحد أو استخرج صفحات محددة في ثوانٍ. مجاني وسريع وبدون علامات مائية.',
  openTool: 'فتح',
  whyZeroTitle: 'بدون رفع للخادم',
  whyZeroDesc: 'تبقى مستنداتك على جهازك دائماً. تتم جميع العمليات داخل ذاكرة المتصفح.',
  whyFastTitle: 'معالجة فورية',
  whyFastDesc: 'لا انتظار للرفع أو الطوابير. ادمج أو قسم ملفات PDF في أجزاء من الثانية.',
  whyFreeTitle: 'مجاني ونظيف',
  whyFreeDesc: 'بدون علامات مائية أو تسجيل حساب، مع الحفاظ الكامل على جودة الملف الأصلي.',
  faqHeading: 'الأسئلة الشائعة',
  backToHome: 'العودة إلى الرئيسية',
  switchTo: 'التبديل إلى',
  selectPdfFiles: 'اختر ملفات PDF',
  selectSinglePdf: 'اختر ملف PDF',
  dragDropFiles: 'أو اسحب وأفلت الملفات هنا',
  dragDropFile: 'أو اسحب وأفلت الملف هنا',
  supportedFormat: 'الصيغة المدعومة: .pdf • الحد الأقصى: 100MB • خصوصية 100%',
  selectedFile: 'الملف المحدد',
  selectedFiles: 'الملفات المحددة',
  totalLabel: 'الإجمالي',
  addMore: '+ إضافة المزيد',
  clearAll: 'مسح الكل',
  extractCustomRange: 'استخراج نطاق مخصص (PDF واحد)',
  splitEveryPageZip: 'تقسيم كل صفحة (ملف ZIP)',
  pagesToExtractLabel: 'الصفحات المراد استخراجها (مثال: 1-3, 5, 8)',
  totalPagesLabel: 'إجمالي الصفحات',
  splitAllHint: 'سيتم حفظ كل صفحة كملف PDF منفصل داخل أرشيف ZIP واحد.',
  addMoreHint: 'أضف ملف PDF واحداً آخر على الأقل للدمج.',
  processedLocally: 'تتم المعالجة محلياً في متصفحك — بدون رفع للخادم',
  processingTitle: 'جاري معالجة المستند...',
  readyTitle: 'ملفك جاهز!',
  downloadPdf: 'تحميل PDF',
  downloadZip: 'تحميل ZIP',
  processAnother: 'معالجة ملف آخر',
  errorTitle: 'حدث خطأ ما',
  tryAgain: 'حاول مرة أخرى',
  whatDoesItDo: 'ماذا تفعل هذه الأداة؟',
  howToUse: 'كيفية الاستخدام',
  keyFeatures: 'المميزات الرئيسية',
  commonUseCases: 'حالات الاستخدام الشائعة',
  mergeTool: {
    ...EN.mergeTool,
    name: 'دمج PDF',
    description: 'اجمع عدة ملفات PDF في مستند واحد موحد بالترتيب الذي تريده.',
    seoTitle: 'دمج ملفات PDF مجاناً عبر الإنترنت | SimplePDF',
    seoDescription: 'ادمج ملفات PDF في مستند واحد مجاناً وبخصوصية تامة داخل المتصفح.',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'تقسيم PDF',
    description: 'استخرج صفحات محددة أو قم بتقسيم كل صفحة إلى ملف PDF منفصل.',
    seoTitle: 'تقسيم ملفات PDF مجاناً عبر الإنترنت | SimplePDF',
    seoDescription: 'قسم ملفات PDF أو استخرج صفحات محددة مجاناً داخل المتصفح بدون رفع.',
  },
  cookieText:
    'نستخدم التخزين الأساسي وملفات تعريف الارتباط الإعلانية (مثل Google AdSense) لإبقاء SimplePDF مجانياً.',
  cookiePolicyLink: 'سياسة ملفات تعريف الارتباط',
  privacyPolicyLink: 'سياسة الخصوصية',
  cookieEssential: 'الأساسية فقط',
  cookieAccept: 'قبول الكل',
};

const ES: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — Unir y Dividir PDF Gratis Online (100% Privado)',
  siteDescription:
    'Une múltiples archivos PDF o divide páginas de PDF gratis en línea. Procesamiento 100% privado en tu navegador sin subir archivos.',
  navMergePdf: 'Unir PDF',
  navSplitPdf: 'Dividir PDF',
  navAbout: 'Nosotros',
  navContact: 'Contacto',
  footerToolsHeading: 'Herramientas PDF',
  footerLegalHeading: 'Empresa y Legal',
  footerAbout: 'Sobre Nosotros',
  footerContact: 'Contacto',
  footerPrivacy: 'Política de Privacidad',
  footerTerms: 'Términos de Servicio',
  footerDisclaimer: 'Aviso Legal',
  footerCookies: 'Política de Cookies',
  heroBadge: '100% Privado • Procesamiento en el Navegador',
  heroTitleStart: 'Une y Divide PDFs',
  heroTitleAccent: 'Sin Esfuerzo',
  heroSubtitle:
    'Combina varios documentos PDF en uno solo o extrae páginas específicas en segundos. Rápido, gratis y sin marcas de agua.',
  openTool: 'Abrir',
  backToHome: 'Volver al Inicio',
  switchTo: 'Cambiar a',
  selectPdfFiles: 'Seleccionar Archivos PDF',
  selectSinglePdf: 'Seleccionar Archivo PDF',
  dragDropFiles: 'o arrastra y suelta tus archivos aquí',
  dragDropFile: 'o arrastra y suelta tu archivo aquí',
  addMore: '+ Añadir Más',
  clearAll: 'Limpiar Todo',
  extractCustomRange: 'Extraer Rango Personalizado (Un PDF)',
  splitEveryPageZip: 'Dividir Cada Página (Archivo ZIP)',
  downloadPdf: 'Descargar PDF',
  downloadZip: 'Descargar ZIP',
  processAnother: 'Procesar Otro Archivo',
  readyTitle: '¡Tu Archivo Está Listo!',
  mergeTool: {
    ...EN.mergeTool,
    name: 'Unir PDF',
    description: 'Combina múltiples archivos PDF en un único documento en cualquier orden.',
    seoTitle: 'Unir PDF Gratis Online — Combinar Varios PDF en Uno | SimplePDF',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'Dividir PDF',
    description: 'Separa páginas o extrae rangos personalizados en archivos PDF independientes.',
    seoTitle: 'Dividir PDF Gratis Online — Extraer Páginas de PDF | SimplePDF',
  },
  cookieEssential: 'Solo Esenciales',
  cookieAccept: 'Aceptar Todo',
};

const PT: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — Juntar e Dividir PDF Grátis Online (100% Privado)',
  siteDescription:
    'Junte vários arquivos PDF ou divida páginas de PDF grátis online. Processamento 100% privado no navegador sem envio ao servidor.',
  navMergePdf: 'Juntar PDF',
  navSplitPdf: 'Dividir PDF',
  navAbout: 'Sobre',
  navContact: 'Contato',
  footerAbout: 'Sobre Nós',
  footerContact: 'Contato',
  footerPrivacy: 'Política de Privacidade',
  footerTerms: 'Termos de Uso',
  footerDisclaimer: 'Aviso Legal',
  footerCookies: 'Política de Cookies',
  heroTitleStart: 'Junte e Divida PDFs',
  heroTitleAccent: 'Com Facilidade',
  openTool: 'Abrir',
  backToHome: 'Voltar ao Início',
  selectPdfFiles: 'Selecionar Arquivos PDF',
  selectSinglePdf: 'Selecionar Arquivo PDF',
  downloadPdf: 'Baixar PDF',
  downloadZip: 'Baixar ZIP',
  mergeTool: {
    ...EN.mergeTool,
    name: 'Juntar PDF',
    description: 'Combine vários arquivos PDF em um único documento na ordem desejada.',
    seoTitle: 'Juntar PDF Grátis Online — Combinar PDFs | SimplePDF',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'Dividir PDF',
    description: 'Extraia páginas específicas ou divida cada página em arquivos PDF separados.',
    seoTitle: 'Dividir PDF Grátis Online — Extrair Páginas | SimplePDF',
  },
};

const DE: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — PDF Zusammenfügen & Teilen Kostenlos (100% Privat)',
  siteDescription:
    'PDF-Dateien kostenlos online zusammenfügen oder Seiten extrahieren. 100% private Verarbeitung direkt im Browser ohne Server-Upload.',
  navMergePdf: 'PDF zusammenfügen',
  navSplitPdf: 'PDF teilen',
  navAbout: 'Über uns',
  navContact: 'Kontakt',
  footerAbout: 'Über uns',
  footerContact: 'Kontakt',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
  footerDisclaimer: 'Haftungsausschluss',
  footerCookies: 'Cookie-Richtlinie',
  heroTitleStart: 'PDFs Zusammenfügen & Teilen',
  heroTitleAccent: 'Mühelos',
  openTool: 'Öffnen',
  backToHome: 'Zurück zur Startseite',
  selectPdfFiles: 'PDF-Dateien auswählen',
  selectSinglePdf: 'PDF-Datei auswählen',
  downloadPdf: 'PDF herunterladen',
  downloadZip: 'ZIP herunterladen',
  mergeTool: {
    ...EN.mergeTool,
    name: 'PDF zusammenfügen',
    description: 'Fügen Sie mehrere PDF-Dateien in beliebiger Reihenfolge zu einem Dokument zusammen.',
    seoTitle: 'PDF Zusammenfügen Kostenlos Online | SimplePDF',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'PDF teilen',
    description: 'Extrahieren Sie bestimmte Seitenbereiche oder teilen Sie jede Seite in einzelne PDFs.',
    seoTitle: 'PDF Teilen Kostenlos Online — Seiten Extrahieren | SimplePDF',
  },
};

const FR: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — Fusionner et Diviser PDF Gratuit (100% Privé)',
  siteDescription:
    'Fusionnez plusieurs fichiers PDF ou divisez des pages PDF gratuitement en ligne. Traitement 100% local dans votre navigateur sans envoi serveur.',
  navMergePdf: 'Fusionner PDF',
  navSplitPdf: 'Diviser PDF',
  navAbout: 'À propos',
  navContact: 'Contact',
  footerAbout: 'À propos',
  footerContact: 'Contact',
  footerPrivacy: 'Confidentialité',
  footerTerms: "Conditions d'utilisation",
  footerDisclaimer: 'Mentions légales',
  footerCookies: 'Politique de cookies',
  heroTitleStart: 'Fusionnez et Divisez vos PDFs',
  heroTitleAccent: 'Facilement',
  openTool: 'Ouvrir',
  backToHome: "Retour à l'accueil",
  selectPdfFiles: 'Sélectionner des PDFs',
  selectSinglePdf: 'Sélectionner un PDF',
  downloadPdf: 'Télécharger le PDF',
  downloadZip: 'Télécharger le ZIP',
  mergeTool: {
    ...EN.mergeTool,
    name: 'Fusionner PDF',
    description: "Combinez plusieurs fichiers PDF en un seul document dans l'ordre souhaité.",
    seoTitle: 'Fusionner PDF Gratuit en Ligne | SimplePDF',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'Diviser PDF',
    description: 'Extrayez des pages précises ou séparez chaque page en fichiers PDF individuels.',
    seoTitle: 'Diviser PDF Gratuit en Ligne | SimplePDF',
  },
};

const HI: TranslationSet = {
  ...EN,
  siteTitle: 'SimplePDF — PDF मर्ज और स्प्लिट करें मुफ़्त (100% सुरक्षित)',
  siteDescription:
    'कई PDF फ़ाइलों को मुफ़्त में जोड़ें (Merge) या अलग-अलग पेज निकालें (Split)। 100% ब्राउज़र प्रोसेसिंग, बिना किसी सर्वर अपलोड के।',
  navMergePdf: 'PDF मर्ज करें',
  navSplitPdf: 'PDF स्प्लिट करें',
  navAbout: 'हमारे बारे में',
  navContact: 'संपर्क करें',
  footerAbout: 'हमारे बारे में',
  footerContact: 'संपर्क करें',
  footerPrivacy: 'गोपनीयता नीति',
  footerTerms: 'सेवा की शर्तें',
  footerDisclaimer: 'अस्वीकरण',
  footerCookies: 'कुकी नीति',
  heroTitleStart: 'PDF मर्ज और स्प्लिट करें',
  heroTitleAccent: 'आसानी से',
  openTool: 'खोलें',
  backToHome: 'होम पर वापस जाएं',
  selectPdfFiles: 'PDF फ़ाइलें चुनें',
  selectSinglePdf: 'PDF फ़ाइल चुनें',
  downloadPdf: 'PDF डाउनलोड करें',
  downloadZip: 'ZIP डाउनलोड करें',
  mergeTool: {
    ...EN.mergeTool,
    name: 'PDF मर्ज करें',
    description: 'कई PDF फ़ाइलों को अपने मनचाहे क्रम में एक दस्तावेज़ में जोड़ें।',
    seoTitle: 'PDF मर्ज करें मुफ़्त ऑनलाइन | SimplePDF',
  },
  splitTool: {
    ...EN.splitTool,
    name: 'PDF स्प्लिट करें',
    description: 'किसी PDF से चुनिंदा पेज निकालें या हर पेज को अलग PDF फ़ाइल में बदलें।',
    seoTitle: 'PDF स्प्लिट करें मुफ़्त ऑनलाइन | SimplePDF',
  },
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
