'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { papersMap } from '@/data/papers';
import { conceptMap, LAYER_COLORS } from '@/data/concepts';
import PaperSectionAccordion from '@/components/papers/PaperSectionAccordion';
import NeuralDivider from '@/components/ui/NeuralDivider';

const DEPTH_LABELS: Record<string, { label: string; color: string }> = {
  'section-guide': { label: '逐节导读', color: '#8B5CF6' },
  'full-guide': { label: '全文导读', color: '#6366F1' },
  overview: { label: '概览', color: '#3B82F6' },
};

export default function PaperDetailClient({ paperId }: { paperId: string }) {
  const paper = papersMap.get(paperId);
  if (!paper) return null;

  const depth = DEPTH_LABELS[paper.depth];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 pt-28">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <Link href="/papers" className="text-xs flex items-center gap-1 mb-4 hover:opacity-70 transition-opacity" style={{ color: '#4a4a5a' }}>
            ← 论文列表
          </Link>

          <div className="flex items-center gap-3 flex-wrap mb-4">
            <span className="text-sm font-bold" style={{ color: '#4a4a5a', fontFamily: 'var(--font-jetbrains-mono)' }}>
              {paper.year}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${depth.color}15`, color: depth.color }}>
              {depth.label}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#6366F115', color: '#6366F1' }}>
              {paper.institution}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold leading-snug mb-2" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
            {paper.title}
          </h1>
          <p className="text-lg mb-3" style={{ color: '#6366F1', fontWeight: 500 }}>{paper.titleZh}</p>
          <p className="text-sm mb-5" style={{ color: '#4a4a5a' }}>{paper.authors}</p>

          <a
            href={paper.arxivUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
            style={{ backgroundColor: '#6366F115', color: '#6366F1', border: '1px solid #6366F130' }}
          >
            📄 查看原文
          </a>
        </motion.header>

        {/* Core contribution */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl mb-8"
          style={{ backgroundColor: `${depth.color}10`, border: `1px solid ${depth.color}30` }}
        >
          <p className="text-lg font-medium leading-relaxed" style={{ color: '#1a1a2e' }}>
            {paper.coreContribution}
          </p>
        </motion.div>

        <div className="space-y-10">
          {/* Abstract */}
          <Section title="摘要翻译" color={depth.color}>
            <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>{paper.abstract}</p>
          </Section>

          <NeuralDivider />

          {/* Significance */}
          <Section title="历史意义" color={depth.color}>
            <div className="rounded-xl p-5" style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8', borderLeft: `4px solid ${depth.color}` }}>
              <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>{paper.significance}</p>
            </div>
          </Section>

          <NeuralDivider />

          {/* Key ideas */}
          <Section title="关键要点" color={depth.color}>
            <ul className="space-y-3">
              {paper.keyIdeas.map((idea, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5" style={{ backgroundColor: `${depth.color}20`, color: depth.color }}>
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: '#1a1a2e' }}>{idea}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* Section guide */}
          {paper.sections && paper.sections.length > 0 && (
            <>
              <NeuralDivider />
              <Section title="逐节导读" color={depth.color}>
                <PaperSectionAccordion sections={paper.sections} />
              </Section>
            </>
          )}

          {/* Related concepts */}
          {paper.relatedConcepts.length > 0 && (
            <>
              <NeuralDivider />
              <Section title="关联概念" color={depth.color}>
                <div className="flex flex-wrap gap-2">
                  {paper.relatedConcepts.map((id) => {
                    const c = conceptMap.get(id);
                    if (!c) return null;
                    const col = LAYER_COLORS[c.layer];
                    return (
                      <Link
                        key={id}
                        href={`/concepts/${id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: `${col}15`, color: col, border: `1px solid ${col}30` }}
                      >
                        {c.nameZh}
                        <span className="text-xs opacity-60">({c.nameEn.split(' ')[0]})</span>
                      </Link>
                    );
                  })}
                </div>
              </Section>
            </>
          )}
        </div>
      </article>
    </div>
  );
}

function Section({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl font-bold mb-5 flex items-center gap-3" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
        <span className="w-1 h-6 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        {title}
      </h2>
      {children}
    </motion.section>
  );
}
