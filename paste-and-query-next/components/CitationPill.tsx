import React from "react";

interface CitationPillProps {
  label: string;
  onClick?: () => void;
}

export function CitationPill({ label, onClick }: CitationPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center px-2 py-0.5 mx-1 font-mono text-[11px] font-medium text-[#4F46E5] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE]/60 rounded-md transition-colors cursor-pointer select-none align-baseline shadow-xs"
      title={`Reference: ${label}`}
    >
      {label}
    </button>
  );
}

