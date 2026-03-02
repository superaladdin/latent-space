'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import PaperCard from '@/components/papers/PaperCard';
import { papers } from '@/data/papers';

const DEPTH_LABELS: Record<string, { label: string; color: string }> = {
  'section-guide': { label: '逐节导读', color: '#8B5CF6' },
  'full-guide': { label: '全文导读', color: '#6366F1' },
  overview: { label: '概览', color: '#3B82F6' },
};

export default function PapersPage() {
  const [depthFilter, setDepthFilter] = useState<string | null>(null);

  const filtered = useMemo(
    () => papers.filter((p) => depthFilter === null || p.depth === depthFilter),
    [depthFilter]
  );

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
            里程碑论文
          </h1>
          <p className="text-lg" style={{ color: '#4a4a5a' }}>
            {papers.length} 篇划时代 AI 论文 · 从 Word2Vec 到 InstructGPT
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            onClick={() => setDepthFilter(null)}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              backgroundColor: depthFilter === null ? '#1a1a2e' : '#FFFFFF',
              color: depthFilter === null ? '#f5f0e8' : '#4a4a5a',
              border: '1px solid #E5E1D8',
            }}
          >
            全部 ({papers.length})
          </button>
          {Object.entries(DEPTH_LABELS).map(([key, { label, color }]) => {
            const count = papers.filter((p) => p.depth === key).length;
            return (
              <button
                key={key}
                onClick={() => setDepthFilter(depthFilter === key ? null : key)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                style={{
                  backgroundColor: depthFilter === key ? color : '#FFFFFF',
                  color: depthFilter === key ? 'white' : color,
                  border: `1px solid ${color}50`,
                }}
              >
                {label} ({count})
              </button>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.slice().sort((a, b) => b.year - a.year).map((paper, i) => (
            <PaperCard key={paper.id} paper={paper} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
