import React from "react";

export function Divider() {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      className="w-2.5 bg-[#FAF8FF] border-r border-[#E2E8F0] flex flex-col items-center justify-center cursor-col-resize select-none group shrink-0"
    >
      <div className="w-1 h-10 rounded-full bg-[#CBD5E1] group-hover:bg-[#4F46E5] transition-colors flex flex-col items-center justify-center gap-0.5">
        <span className="w-0.5 h-0.5 rounded-full bg-white" />
        <span className="w-0.5 h-0.5 rounded-full bg-white" />
        <span className="w-0.5 h-0.5 rounded-full bg-white" />
      </div>
    </div>
  );
}

