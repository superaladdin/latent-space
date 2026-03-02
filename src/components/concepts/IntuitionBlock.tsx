"use client";

import { motion } from "framer-motion";

interface Props {
  analogy: string;
  explanation: string;
  icon?: string;
}

export default function IntuitionBlock({ analogy, explanation, icon = "💡" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-6"
      style={{
        backgroundColor: "rgba(99,102,241,0.06)",
        border: "1px solid rgba(99,102,241,0.2)",
        borderLeft: "4px solid #6366F1",
      }}
    >
      <div className="flex items-start gap-4">
        <span className="text-2xl flex-shrink-0">{icon}</span>
        <div>
          <p
            className="font-semibold text-base mb-2"
            style={{ color: "#1a1a2e", fontFamily: "var(--font-space-grotesk)" }}
          >
            {analogy}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#4a4a5a" }}>
            {explanation}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
