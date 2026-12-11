import React from "react";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#E2E8F0] px-6 py-1.5 shrink-0 z-10">
      <div className="w-full flex items-center justify-between text-xs text-[#475569] font-sans">
        <div className="flex items-center gap-2">
          <span>© 2025 Paste-and-Query</span>
          <span className="opacity-40">•</span>
          <span>Zero retention runtime</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span className="uppercase font-medium text-[#0F172A]">Engine Ready</span>
          </span>
          <span className="text-[#94A3B8]">⌘↵ to run query</span>
        </div>
      </div>
    </footer>
  );
}

