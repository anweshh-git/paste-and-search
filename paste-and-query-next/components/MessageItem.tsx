import React from "react";
import { UserIcon, SparklesIcon, CheckCircleIcon } from "./Icons";
import { CitationPill } from "./CitationPill";
import { Message } from "@/lib/types";

const CITATION_PATTERN = /(\[Lines?\s+\d+(?:-\d+)?\])/g;

function renderContentWithCitations(
  content: string,
  onCitationClick?: (citation: string) => void
) {
  const parts = content.split(CITATION_PATTERN);
  return parts.map((part, idx) => {
    if (/^\[Lines?\s+\d+(?:-\d+)?\]$/.test(part)) {
      return (
        <CitationPill
          key={idx}
          label={part}
          onClick={() => onCitationClick?.(part)}
        />
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MessageItem({
  message,
  onCitationClick,
}: {
  message: Message;
  onCitationClick?: (citation: string) => void;
}) {
  if (message.role === "user") {
    return (
      <div className="flex items-start gap-3 justify-end group">
        <div className="flex flex-col items-end max-w-xl">
          <div className="flex items-center gap-2 mb-1.5 text-xs text-[#94A3B8]">
            <span className="font-medium text-[#475569]">You</span>
            {message.timestamp && (
              <>
                <span>•</span>
                <span className="font-mono text-[11px]">{message.timestamp}</span>
              </>
            )}
          </div>

          <div className="bg-[#4F46E5] text-white px-4 py-2.5 rounded-2xl rounded-tr-xs shadow-xs text-sm leading-relaxed font-sans">
            {message.content}
          </div>
        </div>

        <div className="w-8 h-8 rounded-full bg-[#EAEDFF] text-[#4F46E5] flex items-center justify-center shrink-0 border border-[#C7C4D8]/40 shadow-2xs mt-1">
          <UserIcon className="w-4 h-4" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 group">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#3730A3] text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
        <SparklesIcon className="w-4 h-4" />
      </div>

      <div className="flex-1 max-w-2xl bg-white border border-[#E2E8F0] rounded-2xl rounded-tl-xs p-5 shadow-xs">
        {/* Assistant Header */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-2">
            <span className="font-sans text-xs font-semibold text-[#0F172A]">
              Paste-and-Query AI
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D1FAE5] text-[#065F46] font-mono text-[10px] font-medium border border-[#A7F3D0]">
              <CheckCircleIcon className="w-3 h-3 text-[#059669]" />
              EXTRACTIVE GROUNDING
            </span>
          </div>

          {message.timestamp && (
            <span className="font-mono text-[11px] text-[#94A3B8]">
              {message.timestamp}
            </span>
          )}
        </div>

        {/* Streamed Plain-Text Content */}
        <div className="text-sm text-[#0F172A] leading-relaxed font-sans whitespace-pre-wrap">
          {message.content ? (
            renderContentWithCitations(message.content, onCitationClick)
          ) : (
            <span className="inline-flex items-center gap-2 text-xs font-mono text-[#64748B]">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] animate-pulse" />
              Streaming response...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
