"use client";

import { useState } from "react";

interface Props {
  code: string;
  language?: string;
  title?: string;
}

function highlight(code: string): string {
  // Simple keyword highlighting for Python/PyTorch pseudo-code
  return code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // strings
    .replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span style="color:#a3e635">$&</span>')
    // comments
    .replace(/(#[^\n]*)/g, '<span style="color:#6b7280;font-style:italic">$1</span>')
    // keywords
    .replace(
      /\b(import|from|def|class|return|for|in|if|else|elif|and|or|not|True|False|None|with|as|pass|lambda|yield|raise|try|except|finally|while|break|continue|self|super)\b/g,
      '<span style="color:#c084fc">$1</span>'
    )
    // built-ins / common types
    .replace(
      /\b(int|float|str|bool|list|dict|tuple|set|len|print|range|enumerate|zip|map|filter|type|isinstance)\b/g,
      '<span style="color:#60a5fa">$1</span>'
    )
    // torch / numpy common
    .replace(
      /\b(torch|nn|F|np|einsum|softmax|matmul|sqrt|zeros|ones|randn|tensor|Tensor|Linear|Module|forward|math|sin|cos|exp|log)\b/g,
      '<span style="color:#34d399">$1</span>'
    )
    // numbers
    .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#fb923c">$1</span>');
}

export default function CodeExample({ code, language = "python", title }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ backgroundColor: "#1E1E2E" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ backgroundColor: "#16162A", borderBottom: "1px solid #2d2d4a" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#ff5f57" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#ffbd2e" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#28c940" }} />
          {title && (
            <span className="ml-3 text-xs" style={{ color: "#6b7280", fontFamily: "var(--font-jetbrains-mono)" }}>
              {title}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: "#6366F120", color: "#6366F1" }}>
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="text-xs transition-colors hover:opacity-80"
            style={{ color: copied ? "#10B981" : "#6b7280" }}
          >
            {copied ? "✓ 已复制" : "复制"}
          </button>
        </div>
      </div>
      {/* Code */}
      <pre
        className="overflow-x-auto p-5 text-sm leading-7"
        style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          color: "#E2E8F0",
          margin: 0,
        }}
      >
        <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
      </pre>
    </div>
  );
}
