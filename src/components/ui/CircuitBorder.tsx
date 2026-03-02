"use client";

export default function CircuitBorder({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Corner decorations */}
      <svg className="absolute top-0 left-0 w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M0 12 L12 12 L12 0" stroke="#6366F1" strokeWidth="1.5" opacity="0.4" />
        <circle cx="12" cy="12" r="2" fill="#6366F1" opacity="0.6" />
      </svg>
      <svg className="absolute top-0 right-0 w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M24 12 L12 12 L12 0" stroke="#6366F1" strokeWidth="1.5" opacity="0.4" />
        <circle cx="12" cy="12" r="2" fill="#6366F1" opacity="0.6" />
      </svg>
      <svg className="absolute bottom-0 left-0 w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M0 12 L12 12 L12 24" stroke="#6366F1" strokeWidth="1.5" opacity="0.4" />
        <circle cx="12" cy="12" r="2" fill="#6366F1" opacity="0.6" />
      </svg>
      <svg className="absolute bottom-0 right-0 w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M24 12 L12 12 L12 24" stroke="#6366F1" strokeWidth="1.5" opacity="0.4" />
        <circle cx="12" cy="12" r="2" fill="#6366F1" opacity="0.6" />
      </svg>
      <div className="px-8 py-6">{children}</div>
    </div>
  );
}
