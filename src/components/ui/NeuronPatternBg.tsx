"use client";

export default function NeuronPatternBg({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-5"
      >
        <defs>
          <pattern id="neural-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="3" fill="#6366F1" />
            <circle cx="0" cy="0" r="2" fill="#6366F1" />
            <circle cx="80" cy="0" r="2" fill="#6366F1" />
            <circle cx="0" cy="80" r="2" fill="#6366F1" />
            <circle cx="80" cy="80" r="2" fill="#6366F1" />
            <line x1="40" y1="40" x2="0" y2="0" stroke="#6366F1" strokeWidth="0.5" />
            <line x1="40" y1="40" x2="80" y2="0" stroke="#6366F1" strokeWidth="0.5" />
            <line x1="40" y1="40" x2="0" y2="80" stroke="#6366F1" strokeWidth="0.5" />
            <line x1="40" y1="40" x2="80" y2="80" stroke="#6366F1" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#neural-pattern)" />
      </svg>
    </div>
  );
}
