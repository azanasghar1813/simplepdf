import React, { useState, useRef, useEffect } from 'react';
import { ToolMeta, UploadedFileItem, ProcessingResult } from '../../types';
import { TOOLS } from '../../data/tools';
import { Icon } from '../common/Icon';
import { AppLink } from '../common/AppLink';
import { getTranslations } from '../../i18n/translations';
import { isRTL } from '../../i18n/languages';
import { formatLocalizedPath } from '../../utils/url';
import {
  UploadCloud,
  File as FileIcon,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  ChevronDown,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';

interface ToolWorkspaceProps {
  tool: ToolMeta;
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const ToolWorkspace: React.FC<ToolWorkspaceProps> = ({ tool, currentLang, onNavigate }) => {
  const t = getTranslations(currentLang);
  const rtl = isRTL(currentLang);
  const localizedTool = tool.id === 'merge-pdf' ? t.mergeTool : t.splitTool;

  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'processing' | 'completed' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [splitMode, setSplitMode] = useState<'range' | 'all'>('range');
  const [splitRange, setSplitRange] = useState('1');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (result?.downloadUrl) {
        URL.revokeObjectURL(result.downloadUrl);
      }
    };
  }, [result]);

  useEffect(() => {
    setFiles([]);
    setStatus('idle');
    setProgress(0);
    setProgressMsg('');
    setErrorMessage('');
    setResult(null);
    setSplitMode('range');
    setSplitRange('1');
    setOpenFaqIndex(0);
  }, [tool.id]);

  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  const handleAddFiles = (newFiles: FileList | File[]) => {
    const validFiles: UploadedFileItem[] = [];
    const fileArray = Array.from(newFiles);

    for (const f of fileArray) {
      const ext = `.${(f.name.split('.').pop() || '').toLowerCase()}`;
      const isPdfMimeOk =
        !f.type || f.type === 'application/pdf' || f.type === 'application/x-pdf';
      if (ext !== '.pdf' || !isPdfMimeOk) {
        setErrorMessage(`Unsupported file "${f.name}". Please select PDF files only.`);
        setStatus('error');
        return;
      }

      const maxBytes = tool.maxFileSizeFreeMB * 1024 * 1024;
      if (f.size > maxBytes) {
        setErrorMessage(
          `File "${f.name}" exceeds the maximum limit of ${tool.maxFileSizeFreeMB}MB.`
        );
        setStatus('error');
        return;
      }

      validFiles.push({
        id: `${f.name}-${Date.now()}-${Math.random()}`,
        file: f,
        name: f.name,
        size: f.size,
      });
    }

    if (tool.id === 'split-pdf') {
      setFiles(validFiles.slice(0, 1));
    } else {
      setFiles((prev) => [...prev, ...validFiles].slice(0, tool.maxFilesFree));
    }

    validFiles.forEach((item) => {
      import('../../services/pdfService')
        .then(({ renderPdfThumbnail, getPdfPageCount }) => {
          renderPdfThumbnail(item.file).then((thumb) => {
            if (thumb) {
              setFiles((prev) =>
                prev.map((pf) => (pf.id === item.id ? { ...pf, previewUrl: thumb } : pf))
              );
            }
          });

          getPdfPageCount(item.file)
            .then((pageCount) => {
              setFiles((prev) =>
                prev.map((pf) => (pf.id === item.id ? { ...pf, pageCount } : pf))
              );
            })
            .catch(() => {});
        })
        .catch(() => {});
    });

    setErrorMessage('');
    setStatus('idle');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleAddFiles(e.dataTransfer.files);
    }
  };

  const moveFile = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= files.length) return;
    const updated = [...files];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setFiles(updated);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleReset = () => {
    if (result?.downloadUrl) {
      URL.revokeObjectURL(result.downloadUrl);
    }
    setFiles([]);
    setStatus('idle');
    setProgress(0);
    setProgressMsg('');
    setErrorMessage('');
    setResult(null);
    setSplitRange('1');
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    setStatus('processing');
    setProgress(25);
    setProgressMsg('Reading PDF document(s)...');
    setErrorMessage('');

    try {
      const {
        mergePdfFiles,
        splitPdfFile,
        splitPdfAllPagesToZip,
        parsePageRanges,
      } = await import('../../services/pdfService');
      let outputBlob: Blob;
      let outputName: string;
      const originalTotalSize = files.reduce((acc, f) => acc + f.size, 0);

      if (tool.id === 'merge-pdf') {
        if (files.length < 2) {
          throw new Error(t.addMoreHint);
        }
        setProgress(60);
        setProgressMsg('Combining PDF pages...');
        const bytes = await mergePdfFiles(files.map((f) => f.file));
        outputBlob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        outputName = 'SimplePDF_merged.pdf';
      } else if (splitMode === 'all') {
        setProgress(60);
        setProgressMsg('Splitting every page into individual PDFs...');
        outputBlob = await splitPdfAllPagesToZip(files[0].file);
        const baseName = files[0].name.replace(/\.pdf$/i, '') || 'document';
        outputName = `${baseName}_split_pages.zip`;
      } else {
        setProgress(60);
        setProgressMsg('Extracting selected page ranges...');
        const pages = parsePageRanges(splitRange, files[0].pageCount);
        if (pages.length === 0) {
          throw new Error('Please enter valid page numbers or ranges (e.g. 1-3, 5).');
        }
        const bytes = await splitPdfFile(files[0].file, pages);
        outputBlob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        outputName = 'SimplePDF_split.pdf';
      }

      setProgress(100);
      setProgressMsg('Done!');

      const downloadUrl = URL.createObjectURL(outputBlob);
      setResult({
        downloadUrl,
        fileName: outputName,
        fileSize: outputBlob.size,
        originalTotalSize,
      });
      setStatus('completed');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An error occurred while processing your PDF.';
      setErrorMessage(message);
      setStatus('error');
    }
  };

  const otherTool = TOOLS.find((item) => item.id !== tool.id);
  const otherToolName = otherTool
    ? otherTool.id === 'merge-pdf'
      ? t.mergeTool.name
      : t.splitTool.name
    : '';
  const BackArrow = rtl ? ArrowRight : ArrowLeft;
  const NextArrow = rtl ? ArrowLeft : ArrowRight;

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Back & Tool Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <AppLink
              to={formatLocalizedPath('/', currentLang)}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{t.backToHome}</span>
            </AppLink>

            {otherTool && (
              <AppLink
                to={formatLocalizedPath(otherTool.path, currentLang)}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors"
              >
                <span>
                  {t.switchTo} {otherToolName}
                </span>
                <NextArrow className="w-3.5 h-3.5" />
              </AppLink>
            )}
          </div>

          <div className="text-center space-y-2.5">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 mb-1">
              <Icon name={tool.icon} className="w-7 h-7" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {localizedTool.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              {localizedTool.longDescription}
            </p>
          </div>
        </div>

        {/* Main Workspace Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8">
          {/* STATE 1: DROPZONE */}
          {files.length === 0 && status !== 'error' && (
            <div
              role="button"
              tabIndex={0}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`border-3 border-dashed rounded-2xl p-10 sm:p-14 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-4 focus:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40 ${
                isDragging
                  ? 'border-brand-500 bg-rose-50/60 scale-[1.01]'
                  : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50/70'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple={tool.id === 'merge-pdf'}
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) handleAddFiles(e.target.files);
                  e.target.value = '';
                }}
              />

              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shadow-inner">
                <UploadCloud className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <div className="space-y-1">
                <span className="inline-block px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm sm:text-base shadow-md shadow-brand-500/20 transition-all">
                  {tool.id === 'merge-pdf' ? t.selectPdfFiles : t.selectSinglePdf}
                </span>
                <p className="text-xs sm:text-sm text-slate-500 pt-2">
                  {tool.id === 'merge-pdf' ? t.dragDropFiles : t.dragDropFile}
                </p>
              </div>

              <div className="text-[11px] text-slate-400 font-medium">{t.supportedFormat}</div>
            </div>
          )}

          {/* STATE 2: FILES LOADED & CONFIGURATION */}
          {files.length > 0 && status === 'idle' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-base">
                    {files.length === 1 ? t.selectedFile : `${t.selectedFiles} (${files.length})`}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {t.totalLabel}: {formatSize(files.reduce((a, b) => a + b.size, 0))}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {tool.id === 'merge-pdf' && (
                    <>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files) handleAddFiles(e.target.files);
                          e.target.value = '';
                        }}
                      />
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-bold text-brand-600 hover:text-brand-700 px-3 py-1.5 rounded-lg border border-brand-200 hover:bg-rose-50"
                      >
                        {t.addMore}
                      </button>
                    </>
                  )}
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold text-slate-400 hover:text-red-600 px-2 py-1.5"
                  >
                    {t.clearAll}
                  </button>
                </div>
              </div>

              {/* Files Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {files.map((item, index) => (
                  <div
                    key={item.id}
                    className="relative bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between hover:border-brand-300 transition-colors"
                  >
                    <div className="flex items-center gap-3 overflow-hidden pr-2">
                      {item.previewUrl ? (
                        <img
                          src={item.previewUrl}
                          alt={`Preview of ${item.name}`}
                          className="w-12 h-14 object-cover rounded-md border border-slate-300 shadow-xs flex-shrink-0 bg-white"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-brand-600 flex-shrink-0">
                          <FileIcon className="w-5 h-5" />
                        </div>
                      )}
                      <div className="overflow-hidden">
                        <div className="font-semibold text-xs text-slate-800 truncate" title={item.name}>
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                          <span>{formatSize(item.size)}</span>
                          {item.pageCount !== undefined && <span>• {item.pageCount} p.</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {files.length > 1 && (
                        <>
                          <button
                            onClick={() => moveFile(index, 'up')}
                            disabled={index === 0}
                            title="Move Up"
                            className="p-1.5 rounded-md hover:bg-white disabled:opacity-30 text-slate-500"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveFile(index, 'down')}
                            disabled={index === files.length - 1}
                            title="Move Down"
                            className="p-1.5 rounded-md hover:bg-white disabled:opacity-30 text-slate-500"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => removeFile(item.id)}
                        title="Remove file"
                        className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Split PDF Mode & Range Options */}
              {tool.id === 'split-pdf' && (
                <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSplitMode('range')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        splitMode === 'range'
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.extractCustomRange}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSplitMode('all')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        splitMode === 'all'
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.splitEveryPageZip}
                    </button>
                  </div>

                  {splitMode === 'range' ? (
                    <div className="space-y-1.5">
                      <label htmlFor="split-range-input" className="block text-xs font-bold text-slate-700">
                        {t.pagesToExtractLabel}
                        {files[0]?.pageCount
                          ? ` — ${t.totalPagesLabel}: ${files[0].pageCount}`
                          : ''}
                      </label>
                      <input
                        id="split-range-input"
                        type="text"
                        value={splitRange}
                        onChange={(e) => setSplitRange(e.target.value)}
                        placeholder="1-3, 5"
                        className="w-full sm:w-72 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-500 bg-white"
                      />
                    </div>
                  ) : (
                    <p className="text-xs text-slate-600">{t.splitAllHint}</p>
                  )}
                </div>
              )}

              {/* Merge Helper Hint */}
              {tool.id === 'merge-pdf' && files.length < 2 && (
                <p className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
                  {t.addMoreHint}
                </p>
              )}

              {/* Action Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{t.processedLocally}</span>
                </div>

                <button
                  onClick={handleProcess}
                  disabled={tool.id === 'merge-pdf' && files.length < 2}
                  className="px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-sm sm:text-base shadow-md shadow-brand-500/20 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Icon name={tool.icon} className="w-5 h-5" />
                  <span>{localizedTool.name}</span>
                </button>
              </div>
            </div>
          )}

          {/* STATE 3: PROCESSING */}
          {status === 'processing' && (
            <div className="py-12 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto shadow-inner animate-spin">
                <RefreshCw className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-900">{t.processingTitle}</h2>
                <p className="text-sm text-slate-500 max-w-md mx-auto">{progressMsg}</p>
              </div>

              <div className="max-w-md mx-auto space-y-2">
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-brand-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="text-xs font-bold text-slate-400 text-right">{progress}%</div>
              </div>
            </div>
          )}

          {/* STATE 4: COMPLETED */}
          {status === 'completed' && result && (
            <div className="py-8 text-center space-y-6 animate-in">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {t.readyTitle}
                </h2>
                <p className="text-sm text-slate-500">
                  {result.fileName} • {formatSize(result.fileSize)}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={result.downloadUrl}
                  download={result.fileName}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-base shadow-md shadow-brand-500/20 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span>{result.fileName.endsWith('.zip') ? t.downloadZip : t.downloadPdf}</span>
                </a>

                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.processAnother}</span>
                </button>
              </div>
            </div>
          )}

          {/* STATE 5: ERROR */}
          {status === 'error' && (
            <div className="py-10 text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl font-extrabold text-slate-900">{t.errorTitle}</h2>
                <p className="text-sm text-red-600 max-w-md mx-auto">{errorMessage}</p>
              </div>

              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
              >
                {t.tryAgain}
              </button>
            </div>
          )}
        </div>

        {/* In-content cross-link */}
        {otherTool && (
          <div className="text-center text-xs sm:text-sm text-slate-500">
            <AppLink
              to={formatLocalizedPath(otherTool.path, currentLang)}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700 hover:underline"
            >
              <span>
                {t.switchTo} {otherToolName}
              </span>
              <NextArrow className="w-3.5 h-3.5" />
            </AppLink>
          </div>
        )}

        {/* SEO & Educational Guide Section */}
        <section aria-label={`${localizedTool.name} Guide`} className="space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{t.whatDoesItDo}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {localizedTool.whatItDoes}
            </p>
            <figure className="pt-2">
              <img
                src={
                  tool.id === 'merge-pdf'
                    ? '/images/merge-pdf-tool.webp'
                    : '/images/split-pdf-tool.webp'
                }
                alt={
                  tool.id === 'merge-pdf'
                    ? `${localizedTool.name} — Online PDF merger tool interface`
                    : `${localizedTool.name} — Online PDF splitter interface`
                }
                width={1200}
                height={760}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-slate-200 shadow-2xs"
              />
            </figure>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">{t.howToUse}</h2>
              <ol className="space-y-3">
                {localizedTool.howToSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-6 h-6 rounded-full bg-brand-50 text-brand-600 font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">{t.keyFeatures}</h2>
              <ul className="space-y-3">
                {localizedTool.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">{t.commonUseCases}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {localizedTool.useCases.map((useCase, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-xs sm:text-sm text-slate-600 leading-relaxed"
                >
                  {useCase}
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-brand-600" />
              <h2 className="text-xl font-extrabold text-slate-900">{t.faqHeading}</h2>
            </div>

            <div className="space-y-3">
              {localizedTool.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className={`w-full px-5 py-4 ${rtl ? 'text-right' : 'text-left'} flex items-center justify-between gap-4 bg-slate-50/60 hover:bg-slate-50 transition-colors`}
                    >
                      <span className="font-bold text-sm text-slate-900">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`px-5 py-4 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100 ${
                        isOpen ? '' : 'hidden'
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
