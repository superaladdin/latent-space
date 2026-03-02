'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MathFormula from '@/components/concepts/MathFormula';
import Link from 'next/link';
import { conceptMap, LAYER_COLORS } from '@/data/concepts';

interface PaperSection {
  id: string;
  number: string;
  titleEn: string;
  titleZh: string;
  summary: string;
  keyFormulas?: { latex: string; description: string }[];
  keyConcepts: string[];
}

interface Props {
  sections: PaperSection[];
}

function SectionItem({ section, index }: { section: PaperSection; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: '1px solid #E5E1D8' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors hover:opacity-80"
        style={{ backgroundColor: open ? 'rgba(99,102,241,0.06)' : '#F8F6F1' }}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-xs font-mono px-2 py-0.5 rounded flex-shrink-0"
            style={{
              backgroundColor: open ? 'rgba(99,102,241,0.15)' : '#E5E1D8',
              color: open ? '#6366F1' : '#4a4a5a',
            }}
          >
            §{section.number}
          </span>
          <div>
            <p className="font-semibold text-sm" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
              {section.titleEn}
            </p>
            <p className="text-xs" style={{ color: '#4a4a5a' }}>{section.titleZh}</p>
          </div>
        </div>
        <span
          className="ml-4 flex-shrink-0 transition-transform"
          style={{ color: '#6366F1', transform: open ? 'rotate(180deg)' : 'none' }}
        >
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-5 py-4 space-y-4 border-t" style={{ borderColor: '#E5E1D8' }}>
              {/* Summary */}
              <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>
                {section.summary}
              </p>

              {/* Key formulas */}
              {section.keyFormulas && section.keyFormulas.length > 0 && (
                <div className="space-y-3">
                  {section.keyFormulas.map((f, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-4"
                      style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8' }}
                    >
                      <div className="overflow-x-auto text-center mb-2">
                        <MathFormula display formula={f.latex} />
                      </div>
                      <p className="text-xs text-center" style={{ color: '#4a4a5a' }}>
                        {f.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Key concepts */}
              {section.keyConcepts.length > 0 && (
                <div>
                  <p className="text-xs font-semibold mb-2" style={{ color: '#4a4a5a' }}>
                    涉及概念
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {section.keyConcepts.map((id) => {
                      const c = conceptMap.get(id);
                      if (!c) return null;
                      const col = LAYER_COLORS[c.layer];
                      return (
                        <Link
                          key={id}
                          href={`/concepts/${id}`}
                          className="text-xs px-2 py-0.5 rounded-full hover:opacity-80 transition-opacity"
                          style={{ backgroundColor: `${col}15`, color: col, border: `1px solid ${col}30` }}
                        >
                          {c.nameZh}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PaperSectionAccordion({ sections }: Props) {
  return (
    <div className="space-y-3">
      {sections.map((s, i) => (
        <SectionItem key={s.id} section={s} index={i} />
      ))}
    </div>
  );
}
