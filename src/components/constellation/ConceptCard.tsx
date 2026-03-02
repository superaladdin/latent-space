"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Concept, LAYER_COLORS, LAYER_NAMES, conceptMap } from "@/data/concepts";

interface Props {
  concept: Concept;
  onClose: () => void;
}

export default function ConceptCard({ concept, onClose }: Props) {
  const color = LAYER_COLORS[concept.layer];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="rounded-2xl shadow-2xl overflow-hidden"
      style={{
        width: "260px",
        backgroundColor: "#ffffff",
        border: `1px solid ${color}40`,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-start justify-between"
        style={{ backgroundColor: `${color}15`, borderBottom: `1px solid ${color}30` }}
      >
        <div>
          <p
            className="font-bold text-base leading-tight"
            style={{ color: "#1a1a2e", fontFamily: "var(--font-space-grotesk)" }}
          >
            {concept.nameZh}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#4a4a5a" }}>
            {concept.nameEn}
          </p>
        </div>
        <button
          onClick={onClose}
          className="ml-2 flex-shrink-0 text-lg leading-none hover:opacity-60 transition-opacity"
          style={{ color: "#4a4a5a" }}
        >
          ×
        </button>
      </div>

      {/* Body */}
      <div className="px-4 py-3 space-y-3">
        {/* Layer badge */}
        <span
          className="inline-block text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: `${color}20`, color }}
        >
          第{concept.layer}层 · {LAYER_NAMES[concept.layer]}
        </span>

        {/* Definition */}
        <p className="text-sm leading-relaxed" style={{ color: "#1a1a2e" }}>
          {concept.definition}
        </p>

        {/* Prerequisites */}
        {concept.prerequisites.length > 0 && (
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: "#4a4a5a" }}>
              前置概念
            </p>
            <div className="flex flex-wrap gap-1">
              {concept.prerequisites.map((prereqId) => {
                const prereq = conceptMap.get(prereqId);
                return prereq ? (
                  <Link
                    key={prereqId}
                    href={`/concepts/${prereqId}`}
                    className="text-xs px-2 py-0.5 rounded-md transition-colors hover:opacity-80"
                    style={{
                      backgroundColor: `${LAYER_COLORS[prereq.layer]}20`,
                      color: LAYER_COLORS[prereq.layer],
                    }}
                  >
                    {prereq.nameZh}
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        )}

        {/* CTA */}
        <Link
          href={`/concepts/${concept.id}`}
          className="block w-full text-center text-sm font-semibold py-2 rounded-xl transition-all hover:opacity-90 active:scale-95"
          style={{ backgroundColor: color, color: "white" }}
        >
          深入学习 →
        </Link>
      </div>
    </motion.div>
  );
}
