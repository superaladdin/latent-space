'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useMemo, useEffect } from 'react';
import { concepts, LAYER_COLORS, LAYER_NAMES } from '@/data/concepts';
import { useLearningStore } from '@/store/learningStore';

const LAYERS = [1, 2, 3, 4, 5] as const;

export default function ConceptsPage() {
  const [query, setQuery] = useState('');
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const { isMastered } = useLearningStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return concepts.filter((c) => {
      const matchLayer = activeLayer === null || c.layer === activeLayer;
      const matchQuery =
        !q ||
        c.nameZh.includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.definition.includes(q) ||
        c.id.includes(q);
      return matchLayer && matchQuery;
    });
  }, [query, activeLayer]);

  const totalMastered = mounted
    ? concepts.filter((c) => isMastered(c.id)).length
    : 0;

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1
            className="text-4xl font-bold mb-3"
            style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
          >
            概念导读
          </h1>
          <p className="text-lg mb-2" style={{ color: '#4a4a5a' }}>
            {concepts.length} 个核心概念 · 从数学地基到应用前沿
          </p>
          {mounted && (
            <p className="text-sm" style={{ color: '#10B981' }}>
              已掌握 {totalMastered} / {concepts.length}
            </p>
          )}
        </motion.div>

        {/* Search + Filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8 space-y-4"
        >
          {/* Search input */}
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              placeholder="搜索概念名称、英文或关键词…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-5 py-3 rounded-2xl text-sm outline-none transition-shadow"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E1D8',
                color: '#1a1a2e',
                fontFamily: 'var(--font-inter)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#6366F1';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E5E1D8';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
              }}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm hover:opacity-60"
                style={{ color: '#4a4a5a' }}
              >
                ×
              </button>
            )}
          </div>

          {/* Layer filter chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveLayer(null)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                backgroundColor: activeLayer === null ? '#1a1a2e' : '#FFFFFF',
                color: activeLayer === null ? '#f5f0e8' : '#4a4a5a',
                border: '1px solid #E5E1D8',
              }}
            >
              全部 ({concepts.length})
            </button>
            {LAYERS.map((l) => {
              const color = LAYER_COLORS[l];
              const count = concepts.filter((c) => c.layer === l).length;
              return (
                <button
                  key={l}
                  onClick={() => setActiveLayer(activeLayer === l ? null : l)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5"
                  style={{
                    backgroundColor: activeLayer === l ? color : '#FFFFFF',
                    color: activeLayer === l ? 'white' : color,
                    border: `1px solid ${color}50`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: activeLayer === l ? 'white' : color }}
                  />
                  {LAYER_NAMES[l]} ({count})
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Results count when searching */}
        {query && (
          <p className="text-center text-sm mb-6" style={{ color: '#4a4a5a' }}>
            找到 {filtered.length} 个概念
          </p>
        )}

        {/* Concept grid — grouped by layer */}
        {query || activeLayer !== null ? (
          // Flat grid when filtering
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((concept, i) => (
              <ConceptCard key={concept.id} concept={concept} index={i} mastered={mounted && isMastered(concept.id)} />
            ))}
          </div>
        ) : (
          // Grouped by layer
          <div className="space-y-12">
            {LAYERS.map((layer) => {
              const layerConcepts = concepts.filter((c) => c.layer === layer);
              const color = LAYER_COLORS[layer];
              return (
                <motion.section
                  key={layer}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                    <h2
                      className="text-xl font-bold"
                      style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      第{layer}层 · {LAYER_NAMES[layer]}
                    </h2>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${color}20`, color }}
                    >
                      {layerConcepts.length} 个概念
                    </span>
                    {mounted && (
                      <span className="text-xs ml-auto" style={{ color: '#10B981' }}>
                        已掌握 {layerConcepts.filter((c) => isMastered(c.id)).length}/{layerConcepts.length}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {layerConcepts.map((concept, i) => (
                      <ConceptCard
                        key={concept.id}
                        concept={concept}
                        index={i}
                        mastered={mounted && isMastered(concept.id)}
                      />
                    ))}
                  </div>
                </motion.section>
              );
            })}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl mb-2">🔍</p>
            <p style={{ color: '#4a4a5a' }}>没有找到匹配的概念，试试其他关键词</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ConceptCard({
  concept,
  index,
  mastered,
}: {
  concept: { id: string; nameZh: string; nameEn: string; layer: 1|2|3|4|5; definition: string; prerequisites: string[] };
  index: number;
  mastered: boolean;
}) {
  const color = LAYER_COLORS[concept.layer];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
    >
      <Link
        href={`/concepts/${concept.id}`}
        className="block rounded-xl p-4 transition-all hover:shadow-md group h-full"
        style={{
          backgroundColor: '#FFFFFF',
          border: `1px solid ${color}25`,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}60`;
          (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}25`;
          (e.currentTarget as HTMLAnchorElement).style.transform = 'none';
        }}
      >
        <div className="flex items-start justify-between mb-2">
          <div>
            <p
              className="font-semibold text-sm leading-tight"
              style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
            >
              {concept.nameZh}
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#4a4a5a' }}>{concept.nameEn}</p>
          </div>
          {mastered && (
            <span
              className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: '#10B98120', color: '#10B981' }}
            >
              ✓
            </span>
          )}
        </div>
        <p className="text-xs leading-relaxed line-clamp-2" style={{ color: '#4a4a5a' }}>
          {concept.definition}
        </p>
        {concept.prerequisites.length > 0 && (
          <p className="text-xs mt-2" style={{ color: color, opacity: 0.7 }}>
            前置 {concept.prerequisites.length} 个概念
          </p>
        )}
      </Link>
    </motion.div>
  );
}
