'use client';

import Link from 'next/link';
import { concepts, LAYER_COLORS, conceptMap } from '@/data/concepts';
import { useLearningStore } from '@/store/learningStore';
import { useState, useEffect } from 'react';

interface Props {
  conceptId: string;
  prerequisites: string[];
}

export default function ConceptSidebar({ conceptId, prerequisites }: Props) {
  const { isMastered } = useLearningStore();
  const [, rerender] = useState(0);

  useEffect(() => {
    rerender((n) => n + 1);
  }, []);

  // Find concepts that have this concept as a prerequisite
  const nextConcepts = concepts
    .filter((c) => c.prerequisites.includes(conceptId))
    .slice(0, 6);

  return (
    <aside className="space-y-6">
      {/* Prerequisites */}
      {prerequisites.length > 0 && (
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8' }}
        >
          <h3 className="text-sm font-bold mb-4" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
            学习此概念前，建议先了解
          </h3>
          <div className="space-y-2">
            {prerequisites.map((id) => {
              const c = conceptMap.get(id);
              if (!c) return null;
              const color = LAYER_COLORS[c.layer];
              const mastered = isMastered(id);
              return (
                <Link
                  key={id}
                  href={`/concepts/${id}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:opacity-80"
                  style={{ backgroundColor: `${color}10`, border: `1px solid ${color}20` }}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                    style={{ backgroundColor: mastered ? '#10B981' : `${color}30`, color: mastered ? 'white' : color }}
                  >
                    {mastered ? '✓' : '○'}
                  </span>
                  <span className="text-sm font-medium" style={{ color: '#1a1a2e' }}>{c.nameZh}</span>
                  <span className="text-xs ml-auto" style={{ color: '#4a4a5a' }}>{c.nameEn.split(' ')[0]}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Next concepts */}
      {nextConcepts.length > 0 && (
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8' }}
        >
          <h3 className="text-sm font-bold mb-4" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
            掌握后可继续学习
          </h3>
          <div className="space-y-2">
            {nextConcepts.map((c) => {
              const color = LAYER_COLORS[c.layer];
              const mastered = isMastered(c.id);
              return (
                <Link
                  key={c.id}
                  href={`/concepts/${c.id}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:opacity-80"
                  style={{ backgroundColor: `${color}10`, border: `1px solid ${color}20` }}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                    style={{ backgroundColor: mastered ? '#10B981' : `${color}30`, color: mastered ? 'white' : color }}
                  >
                    {mastered ? '✓' : '→'}
                  </span>
                  <span className="text-sm font-medium" style={{ color: '#1a1a2e' }}>{c.nameZh}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
