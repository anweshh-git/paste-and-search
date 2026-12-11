"use client";

import React, { useCallback, useState } from "react";
import { Header } from "@/components/Header";
import { TelemetryBar } from "@/components/TelemetryBar";
import { Footer } from "@/components/Footer";
import { WorkspacePage } from "@/components/WorkspacePage";
import { usePdfUpload } from "@/hooks/usePdfUpload";
import { Message } from "@/lib/types";

const EMPTY_MESSAGES: Message[] = [];

function createSessionId(): string {
  const num = Math.floor(100 + Math.random() * 900);
  return `#${num}-Alpha`;
}

function parseCitationRange(
  label: string
): { start: number; end: number } | null {
  const match = label.match(/Lines?\s+(\d+)(?:-(\d+))?/i);
  if (!match) return null;
  const start = Number(match[1]);
  const end = match[2] ? Number(match[2]) : start;
  return { start, end };
}

export default function Workspace() {
  const [activeSessionId, setActiveSessionId] = useState("#904-Alpha");
  const [workspaceKey, setWorkspaceKey] = useState(0);
  const [sourceText, setSourceText] = useState("");
  const [highlightRange, setHighlightRange] = useState<{
    start: number;
    end: number;
  } | null>(null);

  const {
    isUploadingPdf,
    pdfStatus,
    pdfError,
    uploadPdf,
    clearPdfStatus,
    clearPdfError,
  } = usePdfUpload();

  const handleSourceChange = (text: string) => {
    setSourceText(text);
    setHighlightRange(null);
    clearPdfError();
    if (!text) {
      clearPdfStatus();
    }
  };

  const handleClearAll = () => {
    setSourceText("");
    setHighlightRange(null);
    clearPdfStatus();
    setActiveSessionId(createSessionId());
    setWorkspaceKey((k) => k + 1);
  };

  const handlePasteClip = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setSourceText(text);
        setHighlightRange(null);
        clearPdfStatus();
      }
    } catch {
      // Browser clipboard permission rejected or unavailable
    }
  };

  const handleUploadPdf = async (file: File) => {
    const extracted = await uploadPdf(file);
    if (extracted !== null) {
      setSourceText(extracted);
      setHighlightRange(null);
      setActiveSessionId(createSessionId());
      setWorkspaceKey((k) => k + 1);
    }
  };

  const handleCitationClick = (citation: string) => {
    const range = parseCitationRange(citation);
    if (range) {
      setHighlightRange(range);
    }
  };

  // Session history persistence is out of scope for this single-page build.
  const handleMessagesChange = useCallback(() => {}, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-[#FAF8FF] overflow-hidden select-text">
      {/* 48px Top Navigation Header */}
      <Header onClearAll={handleClearAll} />

      {/* Telemetry Status Strip */}
      <TelemetryBar sessionId={activeSessionId} />

      {/* Main Workspace View */}
      <main className="flex-1 flex flex-col overflow-hidden min-h-0 bg-[#FAF8FF]">
        <WorkspacePage
          key={workspaceKey}
          sourceText={sourceText}
          onSourceChange={handleSourceChange}
          onPasteClip={handlePasteClip}
          onUploadPdf={handleUploadPdf}
          isUploadingPdf={isUploadingPdf}
          pdfStatus={pdfStatus}
          pdfError={pdfError}
          highlightRange={highlightRange}
          initialMessages={EMPTY_MESSAGES}
          onMessagesChange={handleMessagesChange}
          onCitationClick={handleCitationClick}
        />
      </main>

      {/* Desktop Footer Status Bar */}
      <Footer />
    </div>
  );
}
