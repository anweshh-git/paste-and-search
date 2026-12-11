import React, { useEffect, useRef, useState } from "react";
import {
  DocumentIcon,
  ClipboardIcon,
  UploadIcon,
  ShieldLockIcon,
  KeyboardIcon,
} from "./Icons";

export interface PdfStatus {
  fileName: string;
  pages: number;
  truncated: boolean;
  totalChars: number;
}

interface SourcePaneProps {
  sourceText: string;
  onSourceChange?: (text: string) => void;
  onPasteClip?: () => void;
  onUploadPdf?: (file: File) => void;
  isUploadingPdf?: boolean;
  pdfStatus?: PdfStatus | null;
  pdfError?: string | null;
  /** Lines currently highlighted via a citation pill, if any */
  highlightRange?: { start: number; end: number } | null;
}

export function SourcePane({
  sourceText,
  onSourceChange,
  onPasteClip,
  onUploadPdf,
  isUploadingPdf = false,
  pdfStatus = null,
  pdfError = null,
  highlightRange = null,
}: SourcePaneProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDraggingPdf, setIsDraggingPdf] = useState(false);

  const lines = sourceText ? sourceText.split("\n") : [];
  const lineCount = Math.max(12, lines.length);
  const charCount = sourceText.length;
  const wordCount = sourceText.trim()
    ? sourceText.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const readingTimeMin =
    wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 200)) : 0;
  const estimatedTokens = charCount > 0 ? Math.ceil(charCount / 4) : 0;

  // Scroll the editor to the cited line when a citation is activated
  useEffect(() => {
    if (!highlightRange || !textareaRef.current) return;
    const LINE_HEIGHT = 24; // matches h-6 gutter rows + leading-6 textarea
    const TOP_PAD = 16; // p-4
    const target = TOP_PAD + (highlightRange.start - 1) * LINE_HEIGHT;
    textareaRef.current.scrollTop = Math.max(0, target - 80);
  }, [highlightRange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file && onUploadPdf) {
      onUploadPdf(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (!onUploadPdf) return;
    e.preventDefault();
    setIsDraggingPdf(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (!onUploadPdf) return;
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDraggingPdf(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (!onUploadPdf) return;
    e.preventDefault();
    setIsDraggingPdf(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onUploadPdf(file);
    }
  };

  return (
    <section className="flex-1 flex flex-col h-full bg-white min-w-0 shadow-xs relative border-r border-[#E2E8F0]">
      {/* Hidden PDF File Picker */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Pane Top Header */}
      <div className="h-12 px-6 flex items-center justify-between bg-[#F8F9FA] border-b border-[#E2E8F0] shrink-0">
        <div className="flex items-center gap-2.5">
          <DocumentIcon className="w-4 h-4 text-[#4F46E5]" />
          <h2 className="font-sans text-sm font-semibold tracking-tight text-[#0F172A]">
            Your Text
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-[#EAEDFF] text-[#475569] font-mono text-[11px] font-medium border border-[#C7C4D8]/30">
            RAW_SOURCE
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] font-mono text-xs shadow-2xs">
            <span
              className={`font-semibold ${
                charCount > 0 ? "text-[#4F46E5]" : "text-[#0F172A]"
              }`}
            >
              {charCount.toLocaleString()}
            </span>
            <span className="opacity-40">/</span>
            <span>50,000 chars</span>
          </div>

          {onUploadPdf && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploadingPdf}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] text-[#4F46E5] font-sans text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              <UploadIcon className="w-3.5 h-3.5" />
              <span>{isUploadingPdf ? "Reading PDF..." : "Upload PDF"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onPasteClip}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#E2E8F0] text-[#0F172A] font-sans text-xs font-medium transition-colors cursor-pointer"
          >
            <ClipboardIcon className="w-3.5 h-3.5 text-[#475569]" />
            <span>Paste Clip</span>
          </button>
        </div>
      </div>

      {/* Line Numbers & Editor Body */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="flex-1 flex w-full relative overflow-hidden bg-white"
      >
        {/* Line Numbers Gutter — cited lines tinted with the accent surface */}
        <div className="w-12 py-4 select-none flex flex-col items-center text-[#94A3B8] font-mono text-xs bg-[#F8F9FA]/80 border-r border-[#F1F5F9] shrink-0 leading-relaxed">
          {Array.from({ length: lineCount }, (_, i) => {
            const n = i + 1;
            const cited =
              highlightRange !== null &&
              n >= highlightRange.start &&
              n <= highlightRange.end;
            return (
              <span
                key={i}
                className={`h-6 w-full flex items-center justify-center transition-colors duration-150 ${
                  cited ? "bg-[#EEF2FF] text-[#4F46E5] font-semibold" : ""
                }`}
              >
                {String(n).padStart(2, "0")}
              </span>
            );
          })}
        </div>

        {/* Text Area Content */}
        <div className="flex-1 h-full relative overflow-hidden">
          <textarea
            ref={textareaRef}
            value={sourceText}
            onChange={(e) => onSourceChange?.(e.target.value)}
            spellCheck={false}
            className="w-full h-full p-4 resize-none bg-transparent font-mono text-sm leading-6 text-[#0F172A] placeholder:text-[#94A3B8]/70 focus:outline-none selection:bg-[#E0E7FF] selection:text-[#3730A3] overflow-y-auto"
            placeholder={`Paste an article, meeting notes, contract clauses, or upload a PDF...

No external training. Strictly zero data persistence.`}
          />

          {/* Quick Helper Badge */}
          <div className="absolute right-4 bottom-4 pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs border border-[#E2E8F0] shadow-xs text-[#475569] font-mono text-[11px]">
            <KeyboardIcon className="w-3.5 h-3.5 text-[#4F46E5]" />
            <span>Paste text or drop a PDF</span>
          </div>

          {/* Drag-and-Drop Overlay */}
          {isDraggingPdf && (
            <div className="absolute inset-3 rounded-xl border-2 border-dashed border-[#4F46E5] bg-[#EEF2FF]/90 flex flex-col items-center justify-center gap-2 pointer-events-none">
              <UploadIcon className="w-6 h-6 text-[#4F46E5]" />
              <span className="font-sans text-sm font-semibold text-[#3730A3]">
                Drop PDF to extract text
              </span>
            </div>
          )}
        </div>
      </div>

      {/* PDF Status or Error Banner */}
      {pdfError && (
        <div
          role="alert"
          className="px-6 py-1.5 bg-[#FEE2E2] border-t border-[#FECACA] text-[#DC2626] font-sans text-xs shrink-0"
        >
          {pdfError}
        </div>
      )}

      {!pdfError && pdfStatus && (
        <div
          className={`px-6 py-1.5 border-t font-mono text-[11px] shrink-0 flex items-center justify-between ${
            pdfStatus.truncated
              ? "bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]"
              : "bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]"
          }`}
        >
          <span className="truncate">
            PDF: {pdfStatus.fileName} ({pdfStatus.pages}{" "}
            {pdfStatus.pages === 1 ? "page" : "pages"})
          </span>
          {pdfStatus.truncated && (
            <span className="shrink-0 ml-2">
              Truncated to 50,000 of {pdfStatus.totalChars.toLocaleString()} chars
            </span>
          )}
        </div>
      )}

      {/* Pane Footer Guarantee Strip */}
      <div className="h-10 px-6 flex items-center justify-between bg-[#F8F9FA] border-t border-[#E2E8F0] shrink-0 text-xs text-[#475569]">
        <div className="flex items-center gap-1.5 font-sans">
          <ShieldLockIcon className="w-3.5 h-3.5 text-[#059669]" />
          <span>
            The assistant will only use this text to answer. No hallucinations.
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
          <span>{readingTimeMin} min read</span>
          <span>•</span>
          <span>
            {estimatedTokens > 0 ? `~${estimatedTokens} tokens` : "0 tokens"}
          </span>
        </div>
      </div>
    </section>
  );
}
