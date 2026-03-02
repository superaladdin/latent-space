"use client";

import { motion } from "framer-motion";
import { LAYER_COLORS, LAYER_NAMES } from "@/data/concepts";
import NeuralDivider from "@/components/ui/NeuralDivider";

interface Section {
  title: string;
  content: React.ReactNode;
}

interface Props {
  id: string;
  nameZh: string;
  nameEn: string;
  layer: 1 | 2 | 3 | 4 | 5;
  definition: string;
  sections: Section[];
}

export default function ConceptOverview({
  nameZh,
  nameEn,
  layer,
  definition,
  sections,
}: Props) {
  const color = LAYER_COLORS[layer];

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 pt-28">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        {/* Layer badge */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3 mb-4"
        >
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: `${color}20`, color }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            第{layer}层 · {LAYER_NAMES[layer]}
          </span>
        </motion.div>

        {/* Title */}
        <h1
          className="text-4xl sm:text-5xl font-bold leading-tight mb-2"
          style={{ color: "#1a1a2e", fontFamily: "var(--font-space-grotesk)" }}
        >
          {nameZh}
        </h1>
        <p className="text-xl" style={{ color: "#4a4a5a" }}>
          {nameEn}
        </p>

        {/* Definition */}
        <div
          className="mt-6 p-5 rounded-2xl"
          style={{
            backgroundColor: `${color}10`,
            border: `1px solid ${color}30`,
          }}
        >
          <p
            className="text-lg font-medium leading-relaxed"
            style={{ color: "#1a1a2e" }}
          >
            {definition}
          </p>
        </div>
      </motion.header>

      {/* Sections */}
      <div className="space-y-12">
        {sections.map((section, i) => (
          <motion.section
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
          >
            <h2
              className="text-xl font-bold mb-5 flex items-center gap-3"
              style={{ color: "#1a1a2e", fontFamily: "var(--font-space-grotesk)" }}
            >
              <span
                className="w-1 h-6 rounded-full"
                style={{ backgroundColor: color }}
              />
              {section.title}
            </h2>
            {section.content}
            {i < sections.length - 1 && <NeuralDivider className="mt-10" />}
          </motion.section>
        ))}
      </div>
    </article>
  );
}
