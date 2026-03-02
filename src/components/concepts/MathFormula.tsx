"use client";

import { useEffect, useRef } from "react";
import katex from "katex";

interface Props {
  formula: string;
  display?: boolean;
  className?: string;
}

export default function MathFormula({ formula, display = false, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(formula, ref.current, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  }, [formula, display]);

  return (
    <span
      ref={ref}
      className={className}
      style={{ fontFamily: "var(--font-jetbrains-mono), KaTeX_Main, serif" }}
    />
  );
}
