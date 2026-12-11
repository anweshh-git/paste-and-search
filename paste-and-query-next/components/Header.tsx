import React from "react";
import { LogoIcon, TrashIcon, MoonIcon, UserIcon } from "./Icons";

interface HeaderProps {
  onClearAll?: () => void;
}

export function Header({ onClearAll }: HeaderProps) {
  return (
    <header className="h-12 w-full bg-[#FAF8FF]/95 backdrop-blur-md border-b border-[#E2E8F0] px-6 flex items-center justify-between shrink-0 z-20">
      {/* Brand & Tagline */}
      <div className="flex items-center gap-3">
        <LogoIcon className="w-6 h-6 shrink-0" />
        <span className="font-sans text-base font-semibold tracking-tight text-[#0F172A]">
          Paste-and-Query
        </span>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#EAEDFF] text-[#475569] font-mono text-[11px] border border-[#C7C4D8]/30">
          Answers only from your text
        </span>
      </div>

      {/* Primary Navigation */}
      <nav className="flex items-center gap-6 text-sm font-medium">
        <button
          type="button"
          className="text-[#4F46E5] font-semibold border-b-2 border-[#4F46E5] py-3.5 transition-colors"
        >
          Workspace
        </button>
        <button
          type="button"
          className="text-[#475569] hover:text-[#0F172A] py-3.5 border-b-2 border-transparent transition-colors"
        >
          History
        </button>
        <button
          type="button"
          className="text-[#475569] hover:text-[#0F172A] py-3.5 border-b-2 border-transparent transition-colors"
        >
          Guide
        </button>
      </nav>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onClearAll}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
        >
          <TrashIcon className="w-3.5 h-3.5" />
          <span>Clear all</span>
        </button>

        <div className="h-3.5 w-px bg-[#E2E8F0] mx-1" />

        <button
          type="button"
          aria-label="Toggle theme"
          className="p-1.5 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
        >
          <MoonIcon className="w-3.5 h-3.5" />
        </button>

        <div className="w-7 h-7 rounded-full bg-[#4F46E5] flex items-center justify-center text-white shrink-0 ml-1 shadow-xs">
          <UserIcon className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
