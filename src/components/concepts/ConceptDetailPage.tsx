'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LAYER_COLORS, LAYER_NAMES, conceptMap } from '@/data/concepts';
import { useLearningStore } from '@/store/learningStore';
import MathFormula from './MathFormula';
import CodeExample from './CodeExample';
import NeuralDivider from '@/components/ui/NeuralDivider';

interface Formula { latex: string; description: string; }
interface Misconception { myth: string; reality: string; }
interface ReadingLink { title: string; url: string; type: string; }

export interface ConceptDetailData {
  id: string;
  nameZh: string;
  nameEn: string;
  layer: 1 | 2 | 3 | 4 | 5;
  oneLiner: string;
  prerequisites: string[];
  intuition: { analogy: string; explanation: string };
  math?: { formulas: Formula[] };
  code?: { language: string; snippet: string; explanation: string };
  misconceptions: Misconception[];
  relatedConcepts: string[];
  furtherReading: ReadingLink[];
}

function SectionHeader({ title, color }: { title: string; color: string }) {
  return (
    <h2
      className="text-xl font-bold mb-5 flex items-center gap-3"
      style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
    >
      <span className="w-1 h-6 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
      {title}
    </h2>
  );
}

export default function ConceptDetailPage({ data }: { data: ConceptDetailData }) {
  const color = LAYER_COLORS[data.layer];
  const { isMastered, toggleMastered, markVisited } = useLearningStore();
  const [mastered, setMastered] = useState(false);

  useEffect(() => {
    markVisited(data.id);
    setMastered(isMastered(data.id));
  }, [data.id, isMastered, markVisited]);

  const handleToggle = () => {
    toggleMastered(data.id);
    setMastered(isMastered(data.id));
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 pt-28">
      {/* ── Header ── */}
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <Link
            href="/concepts"
            className="text-xs flex items-center gap-1 hover:opacity-70 transition-opacity"
            style={{ color: '#4a4a5a' }}
          >
            ← 概念列表
          </Link>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: `${color}20`, color }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            第{data.layer}层 · {LAYER_NAMES[data.layer]}
          </span>
          {mastered && (
            <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: '#10B98120', color: '#10B981' }}>
              ✓ 已掌握
            </span>
          )}
        </div>

        <h1
          className="text-4xl sm:text-5xl font-bold leading-tight mb-2"
          style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
        >
          {data.nameZh}
        </h1>
        <p className="text-xl mb-6" style={{ color: '#4a4a5a' }}>{data.nameEn}</p>

        <div
          className="p-5 rounded-2xl mb-6"
          style={{ backgroundColor: `${color}10`, border: `1px solid ${color}30` }}
        >
          <p className="text-lg font-medium leading-relaxed" style={{ color: '#1a1a2e' }}>
            {data.oneLiner}
          </p>
        </div>

        {/* Mastered button */}
        <button
          onClick={handleToggle}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{
            backgroundColor: mastered ? '#10B981' : `${color}15`,
            color: mastered ? 'white' : color,
            border: `1px solid ${mastered ? '#10B981' : color}40`,
          }}
        >
          {mastered ? '✓ 已标记为掌握' : '○ 标记为已掌握'}
        </button>
      </motion.header>

      {/* ── Sections ── */}
      <div className="space-y-12">
        {/* Intuition */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader title="直觉解释" color={color} />
          <div
            className="rounded-2xl p-6"
            style={{
              backgroundColor: 'rgba(99,102,241,0.06)',
              border: '1px solid rgba(99,102,241,0.2)',
              borderLeft: '4px solid #6366F1',
            }}
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl flex-shrink-0">💡</span>
              <div>
                <p
                  className="font-semibold text-base mb-2"
                  style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {data.intuition.analogy}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>
                  {data.intuition.explanation}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Math */}
        {data.math && data.math.formulas.length > 0 && (
          <>
            <NeuralDivider />
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
            >
              <SectionHeader title="数学表达" color={color} />
              <div className="space-y-4">
                {data.math.formulas.map((f, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-5"
                    style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8' }}
                  >
                    <div className="overflow-x-auto text-center mb-3">
                      <MathFormula display formula={f.latex} />
                    </div>
                    <p className="text-xs text-center" style={{ color: '#4a4a5a' }}>
                      {f.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          </>
        )}

        {/* Code */}
        {data.code && (
          <>
            <NeuralDivider />
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
            >
              <SectionHeader title="代码示例" color={color} />
              <CodeExample
                code={data.code.snippet}
                language={data.code.language}
                title={`${data.id}.py`}
              />
              {data.code.explanation && (
                <p className="mt-3 text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>
                  {data.code.explanation}
                </p>
              )}
            </motion.section>
          </>
        )}

        {/* Misconceptions */}
        {data.misconceptions.length > 0 && (
          <>
            <NeuralDivider />
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
            >
              <SectionHeader title="常见误解" color={color} />
              <div className="space-y-4">
                {data.misconceptions.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-xl overflow-hidden"
                    style={{ border: '1px solid #E5E1D8' }}
                  >
                    <div className="px-4 py-3" style={{ backgroundColor: '#FEF3C7' }}>
                      <p className="text-sm font-medium flex items-start gap-2" style={{ color: '#92400E' }}>
                        <span className="mt-0.5">✗</span>
                        <span><strong>误区：</strong>{m.myth}</span>
                      </p>
                    </div>
                    <div className="px-4 py-3" style={{ backgroundColor: '#ECFDF5' }}>
                      <p className="text-sm font-medium flex items-start gap-2" style={{ color: '#065F46' }}>
                        <span className="mt-0.5">✓</span>
                        <span><strong>实际上：</strong>{m.reality}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </>
        )}

        {/* Related Concepts */}
        {(data.relatedConcepts.length > 0 || data.prerequisites.length > 0 || data.furtherReading.length > 0) && (
          <>
            <NeuralDivider />
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
            >
              <SectionHeader title="关联概念与延伸阅读" color={color} />
              <div className="space-y-6">
                {/* Prerequisites */}
                {data.prerequisites.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#4a4a5a' }}>
                      前置概念
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {data.prerequisites.map((id) => {
                        const c = conceptMap.get(id);
                        if (!c) return null;
                        const lc = LAYER_COLORS[c.layer];
                        return (
                          <Link
                            key={id}
                            href={`/concepts/${id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium hover:opacity-80 transition-opacity"
                            style={{ backgroundColor: `${lc}15`, color: lc, border: `1px solid ${lc}30` }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            {c.nameZh}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Related */}
                {data.relatedConcepts.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#4a4a5a' }}>
                      关联概念
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {data.relatedConcepts.map((id) => {
                        const c = conceptMap.get(id);
                        if (!c) return null;
                        const lc = LAYER_COLORS[c.layer];
                        return (
                          <Link
                            key={id}
                            href={`/concepts/${id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium hover:opacity-80 transition-opacity"
                            style={{ backgroundColor: `${lc}15`, color: lc, border: `1px solid ${lc}30` }}
                          >
                            {c.nameZh}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Further Reading */}
                {data.furtherReading.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#4a4a5a' }}>
                      延伸阅读
                    </p>
                    <ul className="space-y-2">
                      {data.furtherReading.map((r, i) => (
                        <li key={i}>
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2 text-sm group"
                            style={{ color: '#6366F1' }}
                          >
                            <span className="mt-1 flex-shrink-0">→</span>
                            <span className="group-hover:underline">{r.title}</span>
                            <span
                              className="ml-auto flex-shrink-0 text-xs px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: '#6366F115', color: '#6366F1' }}
                            >
                              {r.type}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.section>
          </>
        )}
      </div>

      {/* Bottom navigation */}
      <div
        className="mt-16 pt-8 flex items-center justify-between"
        style={{ borderTop: '1px solid #E5E1D8' }}
      >
        <Link
          href="/concepts"
          className="text-sm flex items-center gap-1 hover:opacity-70"
          style={{ color: '#4a4a5a' }}
        >
          ← 返回概念列表
        </Link>
        <button
          onClick={handleToggle}
          className="text-sm px-4 py-2 rounded-xl font-medium transition-all"
          style={{
            backgroundColor: mastered ? '#10B98120' : `${color}15`,
            color: mastered ? '#10B981' : color,
          }}
        >
          {mastered ? '✓ 已掌握' : '标记已掌握'}
        </button>
      </div>
    </article>
  );
}
