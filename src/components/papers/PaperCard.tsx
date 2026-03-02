'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface PaperCardData {
  id: string;
  title: string;
  titleZh: string;
  authors: string;
  institution: string;
  year: number;
  coreContribution: string;
  depth: 'section-guide' | 'full-guide' | 'overview';
  relatedConcepts: string[];
}

const DEPTH_LABELS: Record<string, { label: string; color: string }> = {
  'section-guide': { label: '逐节导读', color: '#8B5CF6' },
  'full-guide': { label: '全文导读', color: '#6366F1' },
  overview: { label: '概览', color: '#3B82F6' },
};

interface Props {
  paper: PaperCardData;
  index: number;
}

export default function PaperCard({ paper, index }: Props) {
  const depth = DEPTH_LABELS[paper.depth];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
    >
      <Link
        href={`/papers/${paper.id}`}
        className="block rounded-2xl p-6 transition-all duration-300 group"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5E1D8',
          boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.borderColor = `${depth.color}50`;
          el.style.boxShadow = `0 8px 30px ${depth.color}15`;
          el.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.borderColor = '#E5E1D8';
          el.style.boxShadow = '0 2px 10px rgba(0,0,0,0.04)';
          el.style.transform = 'none';
        }}
      >
        {/* Year + Depth tag */}
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-sm font-bold"
            style={{ color: '#4a4a5a', fontFamily: 'var(--font-jetbrains-mono)' }}
          >
            {paper.year}
          </span>
          <div className="flex items-center gap-2">
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: `${depth.color}15`, color: depth.color }}
            >
              {depth.label}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3
          className="font-bold text-base leading-snug mb-1 group-hover:opacity-80 transition-opacity"
          style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
        >
          {paper.title}
        </h3>
        <p className="text-sm mb-3" style={{ color: '#6366F1', fontWeight: 500 }}>
          {paper.titleZh}
        </p>

        {/* Authors + Institution */}
        <p className="text-xs mb-3 line-clamp-1" style={{ color: '#4a4a5a' }}>
          {paper.authors} · <span style={{ color: '#6366F1' }}>{paper.institution}</span>
        </p>

        {/* Core contribution */}
        <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>
          {paper.coreContribution}
        </p>
      </Link>
    </motion.div>
  );
}
