import React from "react";
import { ShieldCheckIcon, TimerIcon } from "./Icons";

interface TelemetryBarProps {
  sessionId?: string;
  latencyMs?: number | null;
}

export function TelemetryBar({
  sessionId = "#904-Alpha",
  latencyMs = null,
}: TelemetryBarProps) {
  return (
    <div className="w-full bg-[#F2F3FF] border-b border-[#E2E8F0] px-6 py-1.5 flex items-center justify-between text-xs text-[#475569] shrink-0 font-mono">
      {/* Session info */}
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
          <span className="font-semibold tracking-wider uppercase text-[#0F172A]">
            Session {sessionId}
          </span>
        </span>
        <span className="opacity-40">•</span>
        <span className="inline-flex items-center gap-1 font-sans text-xs text-[#475569]">
          <ShieldCheckIcon className="w-3.5 h-3.5 text-[#4F46E5]" />
          <span>Isolated context envelope</span>
        </span>
      </div>

      {/* Benchmarks & Hyperparameters */}
      <div className="flex items-center gap-4 text-xs font-sans">
        <span className="flex items-center gap-1.5 text-[#475569]">
          <TimerIcon className="w-3.5 h-3.5 opacity-70" />
          <span>Latency benchmark:</span>
          <span className="font-mono font-medium text-[#0F172A]">
            {latencyMs !== null ? `${latencyMs}ms` : "0ms (idle)"}
          </span>
        </span>

        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#EAEDFF] text-[#131B2E] font-mono text-[11px] border border-[#C7C4D8]/30">
          <span>Temp: 0.0</span>
          <span className="opacity-30">/</span>
          <span>Exact Match Only</span>
        </div>
      </div>
    </div>
  );
}
