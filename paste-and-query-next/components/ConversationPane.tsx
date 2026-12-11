import React, { useState } from "react";
import {
  ChatBubbleIcon,
  ArrowUpIcon,
  CloseIcon,
  InfoIcon,
  LockIcon,
  ListIcon,
  CalendarCheckIcon,
  AlertTriangleIcon,
  BoltIcon,
  DocumentSparkleIllustration,
} from "./Icons";
import { MessageItem } from "./MessageItem";
import { Message } from "@/lib/types";

interface ConversationPaneProps {
  messages: Message[];
  hasSource: boolean;
  isLoading?: boolean;
  error?: string | null;
  onSendMessage?: (content: string) => void;
  onSelectSuggestion?: (prompt: string) => void;
  onCitationClick?: (citation: string) => void;
}

export function ConversationPane({
  messages,
  hasSource,
  isLoading = false,
  error = null,
  onSendMessage,
  onSelectSuggestion,
  onCitationClick,
}: ConversationPaneProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && hasSource && !isLoading) {
      onSendMessage?.(inputValue);
      setInputValue("");
    }
  };

  const handleChipClick = (queryText: string) => {
    if (isLoading) return;
    if (hasSource && onSelectSuggestion) {
      onSelectSuggestion(queryText);
    } else {
      setInputValue(queryText);
    }
  };

  return (
    <section className="flex-1 flex flex-col h-full bg-[#FAF8FF] min-w-0 relative overflow-hidden">
      {/* Pane Top Header */}
      <div className="h-12 px-6 flex items-center justify-between bg-[#F8F9FA] border-b border-[#E2E8F0] shrink-0">
        <div className="flex items-center gap-2.5">
          <ChatBubbleIcon className="w-4 h-4 text-[#475569]" />
          <h2 className="font-sans text-sm font-semibold tracking-tight text-[#0F172A]">
            Ask Questions
          </h2>
          <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-[#EAEDFF] text-[#475569] font-mono text-[11px] font-medium border border-[#C7C4D8]/30">
            STRICT_RETRIEVAL
          </span>
        </div>

        {/* Dynamic Status Pill */}
        {isLoading ? (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] font-mono text-xs font-medium border border-[#C7D2FE]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-pulse" />
            <span>Streaming...</span>
          </div>
        ) : hasSource ? (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D1FAE5] text-[#00714E] font-mono text-xs font-medium border border-[#A7F3D0] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Ready for queries</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAEDFF] text-[#475569] font-mono text-xs font-medium border border-[#C7C4D8]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8]" />
            <span>Add text first</span>
          </div>
        )}
      </div>

      {/* Main Conversation Body */}
      {messages.length === 0 ? (
        /* Empty / Zero-State Viewport */
        <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col items-center justify-center text-center">
          <div className="max-w-md w-full flex flex-col items-center">
            {/* Vector Graphic: Document to Sparkle */}
            <div className="w-20 h-20 rounded-2xl bg-[#EAEDFF] flex items-center justify-center mb-5 relative shadow-sm border border-[#C7D2FE]/40">
              <DocumentSparkleIllustration className="w-12 h-12 text-[#4F46E5]" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#059669] animate-ping" />
            </div>

            <h3 className="font-sans text-lg text-[#0F172A] mb-2 font-semibold tracking-tight">
              Paste some text on the left, then ask me anything about it
            </h3>
            <p className="font-sans text-xs text-[#475569] mb-6 max-w-sm leading-relaxed">
              Answers will strictly reference your pasted source material without external hallucinations.
            </p>

            {/* Suggestions List */}
            <div className="w-full flex flex-col gap-2.5 mb-6 text-left">
              <div className="text-left font-mono text-[11px] text-[#94A3B8] uppercase tracking-wider px-1">
                Suggested queries once source is ready
              </div>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleChipClick("Summarize the key takeaways in 3 bullets")}
                className="group w-full p-3 rounded-xl bg-[#F8F9FA] hover:bg-[#F1F5F9] border border-[#E2E8F0]/70 hover:border-[#CBD5E1] text-[#0F172A] transition-all flex items-center justify-between text-left shadow-2xs cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ListIcon className="w-4 h-4 text-[#4F46E5] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="font-sans text-xs font-medium truncate">
                    Summarize the key takeaways in 3 bullets
                  </span>
                </div>
                <span className="font-mono text-xs text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2">
                  ↵
                </span>
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleChipClick("What are the action items and deadlines?")}
                className="group w-full p-3 rounded-xl bg-[#F8F9FA] hover:bg-[#F1F5F9] border border-[#E2E8F0]/70 hover:border-[#CBD5E1] text-[#0F172A] transition-all flex items-center justify-between text-left shadow-2xs cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <CalendarCheckIcon className="w-4 h-4 text-[#4F46E5] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="font-sans text-xs font-medium truncate">
                    What are the action items and deadlines?
                  </span>
                </div>
                <span className="font-mono text-xs text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2">
                  ↵
                </span>
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleChipClick("Are there any risks or blockers mentioned?")}
                className="group w-full p-3 rounded-xl bg-[#F8F9FA] hover:bg-[#F1F5F9] border border-[#E2E8F0]/70 hover:border-[#CBD5E1] text-[#0F172A] transition-all flex items-center justify-between text-left shadow-2xs cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <AlertTriangleIcon className="w-4 h-4 text-[#4F46E5] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="font-sans text-xs font-medium truncate">
                    Are there any risks or blockers mentioned?
                  </span>
                </div>
                <span className="font-mono text-xs text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2">
                  ↵
                </span>
              </button>
            </div>

            {/* RAG Mode Strip */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EAEDFF]/60 border border-[#C7D2FE]/30 text-[#475569] font-mono text-xs">
              <BoltIcon className="w-3.5 h-3.5 text-[#059669]" />
              <span>Deterministic RAG mode: 100% extractive grounding</span>
            </div>
          </div>
        </div>
      ) : (
        /* Active Conversation Thread */
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {messages.map((msg) => (
            <MessageItem
              key={msg.id}
              message={msg}
              onCitationClick={onCitationClick}
            />
          ))}
        </div>
      )}

      {/* Bottom Docked Input Workbench */}
      <div className="p-4 bg-white border-t border-[#E2E8F0] shadow-md shrink-0 space-y-2.5">
        {error && (
          <div
            role="alert"
            className="px-3 py-2 rounded-lg bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] font-sans text-xs"
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="relative flex items-center bg-[#F8F9FA] rounded-xl px-3.5 py-2 border border-[#E2E8F0] focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-[#4F46E5]/15 transition-all shadow-inner"
        >
          {/* Prefix indicator */}
          <div className="flex items-center gap-1.5 text-[#94A3B8] pr-2 select-none font-mono text-xs font-semibold">
            {!hasSource ? (
              <LockIcon className="w-4 h-4 text-[#94A3B8]" />
            ) : null}
            <span className={hasSource ? "text-[#4F46E5]" : "text-[#94A3B8]"}>&gt;</span>
          </div>

          {/* Text Input */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setInputValue("");
              }
            }}
            disabled={!hasSource || isLoading}
            placeholder={
              !hasSource
                ? "Paste text first to unlock asking questions..."
                : isLoading
                  ? "Waiting for response..."
                  : "Ask any question about the text on the left..."
            }
            className="w-full bg-transparent font-sans text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none disabled:cursor-not-allowed disabled:text-[#94A3B8]"
          />

          {/* Controls */}
          <div className="flex items-center gap-1.5 shrink-0 ml-2">
            {inputValue && (
              <button
                type="button"
                onClick={() => setInputValue("")}
                disabled={!hasSource || isLoading}
                title="Clear input (Esc)"
                className="p-1 rounded-md text-[#94A3B8] hover:text-[#0F172A] hover:bg-slate-200/60 disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}

            <button
              type="submit"
              disabled={!hasSource || isLoading || !inputValue.trim()}
              title="Run query (Enter)"
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#EAEDFF] text-[#94A3B8] enabled:bg-[#4F46E5] enabled:text-white enabled:hover:bg-[#4338CA] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs"
            >
              <ArrowUpIcon className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Footer Subtext */}
        <div className="px-1 flex items-center justify-between text-[#94A3B8] font-mono text-xs">
          <span className="flex items-center gap-1.5 font-sans text-xs text-[#64748B]">
            <InfoIcon className="w-3.5 h-3.5 text-[#4F46E5]" />
            Synthesized answers automatically embed clickable reference chips
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[#94A3B8]">
            Press Esc to reset
          </span>
        </div>
      </div>
    </section>
  );
}
