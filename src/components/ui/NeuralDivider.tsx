"use client";

export default function NeuralDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center gap-4 my-8 ${className}`}>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, #E5E1D8)" }} />
      <svg width="48" height="16" viewBox="0 0 48 16" fill="none">
        <circle cx="8" cy="8" r="3" fill="#6366F1" opacity="0.4" />
        <circle cx="24" cy="8" r="4" fill="#6366F1" opacity="0.7" />
        <circle cx="40" cy="8" r="3" fill="#6366F1" opacity="0.4" />
        <line x1="11" y1="8" x2="20" y2="8" stroke="#6366F1" strokeWidth="1" opacity="0.4" />
        <line x1="28" y1="8" x2="37" y2="8" stroke="#6366F1" strokeWidth="1" opacity="0.4" />
      </svg>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #E5E1D8, transparent)" }} />
    </div>
  );
}
