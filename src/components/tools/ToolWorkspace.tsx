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

  const getLocalizedTool = (id: string) => {
    switch (id) {
      case 'merge-pdf':
        return t.mergeTool;
      case 'split-pdf':
        return t.splitTool;
      case 'compress-pdf':
        return t.compressTool;
      case 'jpg-to-pdf':
        return t.jpgToPdfTool;
      case 'pdf-to-jpg':
        return t.pdfToJpgTool;
      default:
        return t.mergeTool;
    }
  };

  const localizedTool = getLocalizedTool(tool.id);
  const isMultiFileTool = tool.id === 'merge-pdf' || tool.id === 'jpg-to-pdf';
  const isImageInputTool = tool.id === 'jpg-to-pdf';

  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'processing' | 'completed' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [splitMode, setSplitMode] = useState<'range' | 'all'>('range');
  const [splitRange, setSplitRange] = useState('1');
  const [compressMode, setCompressMode] = useState<'light' | 'balanced' | 'strong'>('balanced');
  const [compressGrayscale, setCompressGrayscale] = useState(false);
  const [pageSize, setPageSize] = useState<'a4' | 'letter' | 'fit'>('a4');
  const [orientation, setOrientation] = useState<'auto' | 'portrait' | 'landscape'>('auto');
  const [jpgQuality, setJpgQuality] = useState<'standard' | 'high'>('high');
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
    setCompressMode('balanced');
    setCompressGrayscale(false);
    setPageSize('a4');
    setOrientation('auto');
    setJpgQuality('high');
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
      if (isImageInputTool) {
        const isImgExt = ext === '.jpg' || ext === '.jpeg' || ext === '.png';
        const isImgMime =
          !f.type || f.type === 'image/jpeg' || f.type === 'image/jpg' || f.type === 'image/png';
        if (!isImgExt || !isImgMime) {
          setErrorMessage(
            `Unsupported file "${f.name}". Please select JPG, JPEG, or PNG images only.`
          );
          setStatus('error');
          return;
        }
      } else {
        const isPdfMimeOk =
          !f.type || f.type === 'application/pdf' || f.type === 'application/x-pdf';
        if (ext !== '.pdf' || !isPdfMimeOk) {
          setErrorMessage(`Unsupported file "${f.name}". Please select PDF files only.`);
          setStatus('error');
          return;
        }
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
        previewUrl: isImageInputTool ? URL.createObjectURL(f) : undefined,
      });
    }

    if (!isMultiFileTool) {
      setFiles(validFiles.slice(0, 1));
    } else {
      setFiles((prev) => [...prev, ...validFiles].slice(0, tool.maxFilesFree));
    }

    if (!isImageInputTool) {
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
    }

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
    setCompressGrayscale(false);
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    setStatus('processing');
    setProgress(25);
    setProgressMsg(isImageInputTool ? 'Reading image(s)...' : 'Reading PDF document(s)...');
    setErrorMessage('');

    try {
      const {
        mergePdfFiles,
        splitPdfFile,
        splitPdfAllPagesToZip,
        parsePageRanges,
        compressPdfFile,
        imagesToPdf,
        pdfToJpgImages,
      } = await import('../../services/pdfService');
      let outputBlob: Blob;
      let outputName: string;
      let savedPercentage: number | undefined;
      let alreadyOptimized: boolean | undefined;
      let pageImages: ProcessingResult['pageImages'];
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
      } else if (tool.id === 'split-pdf') {
        if (splitMode === 'all') {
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
      } else if (tool.id === 'compress-pdf') {
        setProgress(20);
        setProgressMsg('Analyzing PDF structure...');
        const compressed = await compressPdfFile(files[0].file, compressMode, {
          grayscale: compressGrayscale,
          onProgress: ({ processed, total }) => {
            if (total > 0) {
              setProgress(20 + Math.round((processed / total) * 75));
              setProgressMsg(`Optimizing images (${processed} / ${total})...`);
            }
          },
        });
        outputBlob = new Blob([compressed.bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        const baseName = files[0].name.replace(/\.pdf$/i, '') || 'document';
        outputName = `compressed-${baseName}.pdf`;
        alreadyOptimized = compressed.alreadyOptimized;
        savedPercentage =
          !alreadyOptimized && originalTotalSize > 0
            ? Math.max(0, Math.round(((originalTotalSize - outputBlob.size) / originalTotalSize) * 100))
            : 0;
      } else if (tool.id === 'jpg-to-pdf') {
        setProgress(60);
        setProgressMsg('Building PDF from images...');
        const bytes = await imagesToPdf(
          files.map((f) => f.file),
          { pageSize, orientation }
        );
        outputBlob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        outputName = 'SimplePDF_images.pdf';
      } else {
        setProgress(60);
        setProgressMsg('Rendering PDF pages to JPG...');
        const rendered = await pdfToJpgImages(files[0].file, jpgQuality);
        outputBlob = rendered.zipBlob;
        pageImages = rendered.images;
        const baseName = files[0].name.replace(/\.pdf$/i, '') || 'document';
        outputName = `${baseName}_pages.zip`;
      }

      setProgress(100);
      setProgressMsg('Done!');

      const downloadUrl = URL.createObjectURL(outputBlob);
      setResult({
        downloadUrl,
        fileName: outputName,
        fileSize: outputBlob.size,
        originalTotalSize,
        savedPercentage,
        alreadyOptimized,
        pageImages,
      });
      setStatus('completed');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An error occurred while processing your file.';
      setErrorMessage(message);
      setStatus('error');
    }
  };

  const otherTools = TOOLS.filter((item) => item.id !== tool.id);
  const otherTool = otherTools[0];
  const otherToolName = otherTool ? getLocalizedTool(otherTool.id).name : '';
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
                multiple={isMultiFileTool}
                accept={isImageInputTool ? '.jpg,.jpeg,.png,image/jpeg,image/png' : '.pdf'}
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
                  {isImageInputTool
                    ? t.selectImages
                    : isMultiFileTool
                      ? t.selectPdfFiles
                      : t.selectSinglePdf}
                </span>
                <p className="text-xs sm:text-sm text-slate-500 pt-2">
                  {isMultiFileTool ? t.dragDropFiles : t.dragDropFile}
                </p>
              </div>

              <div className="text-[11px] text-slate-400 font-medium">
                {isImageInputTool ? t.supportedImageFormat : t.supportedFormat}
              </div>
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
                  {isMultiFileTool && (
                    <>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept={isImageInputTool ? '.jpg,.jpeg,.png,image/jpeg,image/png' : '.pdf'}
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

              {/* Compress PDF Mode Options */}
              {tool.id === 'compress-pdf' && (
                <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 space-y-4">
                  <div className="text-xs font-bold text-slate-700">{t.compressModeLabel}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'light', title: t.compressLight, desc: t.compressLightDesc },
                        { id: 'balanced', title: t.compressBalanced, desc: t.compressBalancedDesc },
                        { id: 'strong', title: t.compressStrong, desc: t.compressStrongDesc },
                      ] as const
                    ).map((lvl) => {
                      const active = compressMode === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setCompressMode(lvl.id)}
                          className={`p-3.5 rounded-xl text-left border transition-all ${
                            active
                              ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                              : 'bg-white text-slate-800 border-slate-200 hover:border-brand-300'
                          }`}
                        >
                          <div className="text-xs font-extrabold">{lvl.title}</div>
                          <div
                            className={`text-[11px] mt-1 leading-snug ${
                              active ? 'text-rose-100' : 'text-slate-500'
                            }`}
                          >
                            {lvl.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {compressMode === 'strong' && (
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={compressGrayscale}
                        onChange={(e) => setCompressGrayscale(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                      />
                      <span>{t.compressGrayscaleLabel}</span>
                    </label>
                  )}
                </div>
              )}

              {/* JPG to PDF Page Size & Orientation Options */}
              {tool.id === 'jpg-to-pdf' && (
                <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-700">{t.pageSizeLabel}</div>
                    <div className="flex flex-wrap gap-2">
                      {(['a4', 'letter', 'fit'] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setPageSize(sz)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                            pageSize === sz
                              ? 'bg-brand-600 text-white border-brand-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {sz === 'a4' ? 'A4' : sz === 'letter' ? 'Letter' : t.pageSizeFit}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-700">{t.orientationLabel}</div>
                    <div className="flex flex-wrap gap-2">
                      {(['auto', 'portrait', 'landscape'] as const).map((ori) => (
                        <button
                          key={ori}
                          type="button"
                          onClick={() => setOrientation(ori)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                            orientation === ori
                              ? 'bg-brand-600 text-white border-brand-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {ori === 'auto'
                            ? t.orientationAuto
                            : ori === 'portrait'
                              ? t.orientationPortrait
                              : t.orientationLandscape}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* PDF to JPG Quality Options */}
              {tool.id === 'pdf-to-jpg' && (
                <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-700">{t.jpgQualityLabel}</div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setJpgQuality('standard')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        jpgQuality === 'standard'
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.jpgQualityStandard}
                    </button>
                    <button
                      type="button"
                      onClick={() => setJpgQuality('high')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        jpgQuality === 'high'
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.jpgQualityHigh}
                    </button>
                  </div>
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

              {tool.id === 'compress-pdf' && (
                <div className="max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2.5">
                  {result.alreadyOptimized ? (
                    <p className="text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
                      {t.alreadyOptimizedMsg}
                    </p>
                  ) : (
                    <p className="text-sm sm:text-base font-extrabold text-slate-900">
                      {formatSize(result.originalTotalSize)} → {formatSize(result.fileSize)}{' '}
                      <span className="text-emerald-600">
                        ({result.savedPercentage ?? 0}% {t.smallerLabel})
                      </span>
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={result.downloadUrl}
                  download={result.fileName}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-base shadow-md shadow-brand-500/20 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span>
                    {tool.id === 'pdf-to-jpg'
                      ? t.downloadAllZip
                      : result.fileName.endsWith('.zip')
                        ? t.downloadZip
                        : t.downloadPdf}
                  </span>
                </a>

                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.processAnother}</span>
                </button>
              </div>

              {tool.id === 'pdf-to-jpg' && result.pageImages && result.pageImages.length > 0 && (
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left">
                  {result.pageImages.map((img) => (
                    <div
                      key={img.pageNum}
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col justify-between gap-3"
                    >
                      <img
                        src={img.dataUrl}
                        alt={`Page ${img.pageNum}`}
                        className="w-full h-44 object-contain rounded-xl bg-white border border-slate-200"
                      />
                      <a
                        href={img.dataUrl}
                        download={img.fileName}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-brand-400 hover:text-brand-600 text-xs font-bold text-slate-700 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {t.downloadPageLabel} {img.pageNum}
                        </span>
                      </a>
                    </div>
                  ))}
                </div>
              )}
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

        {/* In-content cross-links */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
          {otherTools.map((ot) => (
            <AppLink
              key={ot.id}
              to={formatLocalizedPath(ot.path, currentLang)}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700 hover:underline"
            >
              <span>
                {t.switchTo} {getLocalizedTool(ot.id).name}
              </span>
              <NextArrow className="w-3.5 h-3.5" />
            </AppLink>
          ))}
        </div>

        {/* SEO & Educational Guide Section */}
        <section aria-label={`${localizedTool.name} Guide`} className="space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{t.whatDoesItDo}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {localizedTool.whatItDoes}
            </p>
            {(tool.id === 'merge-pdf' || tool.id === 'split-pdf') && (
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
            )}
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
