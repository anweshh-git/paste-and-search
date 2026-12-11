import React from "react";

export function LogoIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="8" fill="#4F46E5" />
      <path
        d="M8 7.5C8 6.67157 8.67157 6 9.5 6H16.5L20 9.5V20.5C20 21.3284 19.3284 22 18.5 22H9.5C8.67157 22 8 21.3284 8 20.5V7.5Z"
        fill="white"
        fillOpacity="0.2"
        stroke="white"
        strokeWidth="1.5"
      />
      <path d="M16 6V10H20" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11 13H17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M11 16.5H15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="19" cy="19" r="4.5" fill="#059669" stroke="white" strokeWidth="1.5" />
      <path d="M17.5 19H20.5M19 17.5V20.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function DocumentIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3.5A1.5 1.5 0 0 1 5.5 2h6.586a1.5 1.5 0 0 1 1.06.44l3.414 3.414a1.5 1.5 0 0 1 .44 1.06V16.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 4 16.5v-13Z" />
      <path d="M12 2v5h5" />
      <path d="M7 10h6" />
      <path d="M7 13h4" />
    </svg>
  );
}

export function ChatBubbleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 10c0 3.314-3.134 6-7 6a7.66 7.66 0 0 1-2.58-.45L3.5 16.5l.89-2.67C3.54 12.75 3 11.44 3 10c0-3.314 3.134-6 7-6s7 2.686 7 6Z" />
    </svg>
  );
}

export function ClipboardIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="4" width="10" height="13" rx="1.5" />
      <path d="M8 2h4a1 1 0 0 1 1 1v1H7V3a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

export function TrashIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 5.5h13" />
      <path d="M7.5 5.5v-2a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
      <path d="M5.5 5.5l.8 11a1.5 1.5 0 0 0 1.5 1.5h4.4a1.5 1.5 0 0 0 1.5-1.5l.8-11" />
      <line x1="8.5" y1="9" x2="8.5" y2="14" />
      <line x1="11.5" y1="9" x2="11.5" y2="14" />
    </svg>
  );
}

export function MoonIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.293 13.293A8 8 0 0 1 6.707 2.707a8.001 8.001 0 1 0 10.586 10.586Z" />
    </svg>
  );
}

export function UserIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="6.5" r="3.5" />
      <path d="M3.5 17a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2.5l6 2.5v5c0 4.5-3 7-6 8-3-1-6-3.5-6-8V5l6-2.5Z" />
      <path d="M7.5 10l2 2 3.5-3.5" />
    </svg>
  );
}

export function ShieldLockIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2.5l6 2.5v5c0 4.5-3 7-6 8-3-1-6-3.5-6-8V5l6-2.5Z" />
      <circle cx="10" cy="9.5" r="1.5" />
      <path d="M10 11v2" />
    </svg>
  );
}

export function TimerIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="11" r="6" />
      <path d="M10 7.5V11l2 2" />
      <path d="M8.5 2h3" />
    </svg>
  );
}

export function LockIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4.5" y="8.5" width="11" height="8.5" rx="2" />
      <path d="M7 8.5V6a3 3 0 0 1 6 0v2.5" />
    </svg>
  );
}

export function ArrowUpIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 15V5" />
      <path d="M5.5 9.5L10 5l4.5 4.5" />
    </svg>
  );
}

export function CloseIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5l10 10" />
      <path d="M15 5L5 15" />
    </svg>
  );
}

export function InfoIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 9v4.5" />
      <circle cx="10" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function SparklesIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2.5L11.5 7 16 8.5 11.5 10 10 14.5 8.5 10 4 8.5 8.5 7 10 2.5Z" />
      <path d="M15 13.5l.75 2.25L18 16.5l-2.25.75L15 19.5l-.75-2.25L12 16.5l2.25-.75L15 13.5Z" />
    </svg>
  );
}

export function KeyboardIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="14" height="10" rx="2" />
      <path d="M6 8h.01M9 8h.01M12 8h.01M15 8h.01M6 11h.01M15 11h.01M8.5 11.5h3" strokeLinecap="round" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M7 10l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ListIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="6" x2="16" y2="6" />
      <line x1="7" y1="10" x2="16" y2="10" />
      <line x1="7" y1="14" x2="16" y2="14" />
      <circle cx="4" cy="6" r="1" fill="currentColor" />
      <circle cx="4" cy="10" r="1" fill="currentColor" />
      <circle cx="4" cy="14" r="1" fill="currentColor" />
    </svg>
  );
}

export function CalendarCheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="4.5" width="13" height="12" rx="2" />
      <path d="M7 2.5v3M13 2.5v3M3.5 8.5h13" />
      <path d="M8 12.5l1.5 1.5 3-3" />
    </svg>
  );
}

export function AlertTriangleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2.5l7.5 13a1 1 0 0 1-.87 1.5H3.37a1 1 0 0 1-.87-1.5l7.5-13Z" />
      <line x1="10" y1="8" x2="10" y2="11.5" />
      <circle cx="10" cy="14" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function BoltIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 2L4 11h5l-1 7 7-9h-5l1-7Z" />
    </svg>
  );
}

export function DocumentSparkleIllustration({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path
        className="fill-[#E2E7FF]/70 stroke-[#4F46E5]"
        d="M12 8C12 6.89543 12.8954 6 14 6H28L36 14V40C36 41.1046 35.1046 42 34 42H14C12.8954 42 12 41.1046 12 40V8Z"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path d="M28 6V14H36" stroke="#4F46E5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M18 22H30" stroke="#4F46E5" strokeLinecap="round" strokeWidth="2" />
      <path d="M18 28H28" stroke="#4F46E5" strokeLinecap="round" strokeWidth="2" />
      <path d="M18 34H24" stroke="#4F46E5" strokeLinecap="round" strokeWidth="2" />
      <circle cx="34" cy="18" r="7" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
      <path d="M34 14V22M30 18H38" stroke="#059669" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

export function UploadIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13V4" />
      <path d="M6.5 7.5L10 4l3.5 3.5" />
      <path d="M3.5 13.5v2a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-2" />
    </svg>
  );
}
