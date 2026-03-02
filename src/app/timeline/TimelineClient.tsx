'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  TIMELINE_EVENTS,
  TRACK_META,
  JUMP_ANCHORS,
  type AITimelineEvent,
  type TimelineCategory,
} from '@/data/ai-timeline';

// ── Layout constants ────────────────────────────────────────────────────────
const YEAR_START = 1940;
const YEAR_END   = 2025;
const PX_PER_YEAR = 60;
const TRACK_HEIGHT = 90;
const RULER_H = 40;
const PAD_LEFT = 80;
const TRACKS: TimelineCategory[] = ['foundation', 'language-model', 'breakthrough', 'product'];

function yearToX(year: number): number {
  return PAD_LEFT + (year - YEAR_START) * PX_PER_YEAR;
}

const TOTAL_W = PAD_LEFT + (YEAR_END - YEAR_START + 2) * PX_PER_YEAR;

// ── Event node ──────────────────────────────────────────────────────────────
function EventNode({
  event,
  trackIdx,
  isSelected,
  onClick,
}: {
  event: AITimelineEvent;
  trackIdx: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const { color } = TRACK_META[event.category];
  const cx = yearToX(event.year);
  const cy = TRACK_HEIGHT * trackIdx + TRACK_HEIGHT / 2;

  return (
    <g className="cursor-pointer" onClick={onClick}>
      {/* Line from ruler to dot */}
      <line
        x1={cx} y1={cy - 14}
        x2={cx} y2={cy + 14}
        stroke={color}
        strokeWidth={isSelected ? 2 : 1}
        opacity={0.4}
      />
      {/* Dot */}
      <circle
        cx={cx} cy={cy}
        r={isSelected ? 9 : 7}
        fill={isSelected ? color : '#fff'}
        stroke={color}
        strokeWidth={2}
      />
      {/* Year label (on hover via title) */}
      <title>{event.year} — {event.title}</title>
      {/* Small title on hover - rendered via CSS tooltip */}
    </g>
  );
}

// ── Detail card ─────────────────────────────────────────────────────────────
function DetailCard({
  event,
  onClose,
}: {
  event: AITimelineEvent;
  onClose: () => void;
}) {
  const { color, label } = TRACK_META[event.category];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
      style={{ pointerEvents: 'none' }}
    >
      <div
        className="max-w-2xl mx-auto rounded-2xl p-5 relative"
        style={{
          background: '#fff',
          boxShadow: '0 -4px 40px rgba(0,0,0,0.15)',
          pointerEvents: 'all',
          borderTop: `3px solid ${color}`,
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-sm"
          style={{ background: '#f3f4f6', color: '#888' }}
        >
          ×
        </button>
        <div className="flex items-start gap-3">
          <div
            className="px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 mt-0.5"
            style={{ background: `${color}20`, color }}
          >
            {event.year} · {label}
          </div>
        </div>
        <h2 className="text-lg font-bold mt-2 pr-8" style={{ color: '#1a1a2e' }}>{event.title}</h2>
        {event.figure && (
          <p className="text-xs mt-1" style={{ color: '#888' }}>
            {event.figure}{event.institution ? ` · ${event.institution}` : ''}
          </p>
        )}
        <p className="text-sm leading-relaxed mt-3" style={{ color: '#4a4a5a' }}>{event.description}</p>
        <div className="mt-3 p-2 rounded-lg text-xs italic" style={{ background: `${color}0d`, color }}>
          💡 {event.significance}
        </div>
        <div className="flex gap-3 mt-3 flex-wrap">
          {event.relatedPaperIds?.map(pid => (
            <Link key={pid} href={`/papers/${pid}`} className="text-xs px-3 py-1 rounded-full" style={{ background: '#f3f4f6', color: '#6366F1' }}>
              查看论文 →
            </Link>
          ))}
          {event.relatedConceptIds?.slice(0, 3).map(cid => (
            <Link key={cid} href={`/concepts/${cid}`} className="text-xs px-3 py-1 rounded-full" style={{ background: '#f3f4f6', color: '#10B981' }}>
              {cid} →
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function TimelineClient() {
  const [selectedEvent, setSelectedEvent] = useState<AITimelineEvent | null>(null);
  const [visibleTracks, setVisibleTracks] = useState<Set<TimelineCategory>>(
    new Set(TRACKS)
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const [allEvents] = useState(() =>
    TIMELINE_EVENTS.sort((a, b) => a.year - b.year)
  );

  // Map events by category for positioning
  const eventsByCategory = new Map<TimelineCategory, AITimelineEvent[]>();
  for (const cat of TRACKS) {
    eventsByCategory.set(cat, allEvents.filter(e => e.category === cat));
  }

  // Jump to year
  const jumpToYear = useCallback((year: number) => {
    const x = yearToX(year) - 200;
    scrollRef.current?.scrollTo({ left: Math.max(0, x), behavior: 'smooth' });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const SCROLL_STEP = 200;
    const handler = (e: KeyboardEvent) => {
      if (!scrollRef.current) return;
      if (e.key === 'ArrowRight') scrollRef.current.scrollLeft += SCROLL_STEP;
      if (e.key === 'ArrowLeft')  scrollRef.current.scrollLeft -= SCROLL_STEP;
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const TRACK_TOTAL_H = TRACKS.length * TRACK_HEIGHT;
  const SVG_H = TRACK_TOTAL_H + RULER_H;
  const TRACK_COLORS = TRACKS.map(t => TRACK_META[t].color);

  // Ruler ticks
  const TICK_YEARS = Array.from(
    { length: Math.floor((YEAR_END - YEAR_START) / 5) + 1 },
    (_, i) => YEAR_START + i * 5
  );

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div style={{ background: '#1a1a2e' }} className="px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-white">AI 发展里程碑时间线</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }} className="text-sm mt-1">
            1943–2024 · {allEvents.length} 个关键事件
          </p>

          {/* Track filters */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {TRACKS.map(cat => {
              const { label, color } = TRACK_META[cat];
              const active = visibleTracks.has(cat);
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setVisibleTracks(prev => {
                      const next = new Set(prev);
                      if (next.has(cat) && next.size > 1) next.delete(cat);
                      else next.add(cat);
                      return next;
                    });
                  }}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all"
                  style={{
                    background: active ? `${color}30` : 'rgba(255,255,255,0.08)',
                    color: active ? color : 'rgba(255,255,255,0.4)',
                    border: `1px solid ${active ? color : 'transparent'}`,
                  }}
                >
                  ● {label}
                </button>
              );
            })}
          </div>

          {/* Jump anchors */}
          <div className="flex gap-2 mt-3 flex-wrap">
            {JUMP_ANCHORS.map(a => (
              <button
                key={a.year}
                onClick={() => jumpToYear(a.year)}
                className="px-3 py-1 rounded text-xs transition-all"
                style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}
              >
                {a.label} ({a.year})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline SVG canvas */}
      <div
        ref={scrollRef}
        style={{ overflowX: 'auto', overflowY: 'hidden', cursor: 'grab' }}
        className="relative"
      >
        <svg
          width={TOTAL_W}
          height={SVG_H}
          style={{ display: 'block', minHeight: SVG_H }}
        >
          {/* Track backgrounds */}
          {TRACKS.map((cat, ti) => {
            if (!visibleTracks.has(cat)) return null;
            return (
              <rect
                key={cat}
                x={0} y={ti * TRACK_HEIGHT}
                width={TOTAL_W} height={TRACK_HEIGHT}
                fill={ti % 2 === 0 ? '#fafafa' : '#f5f5f5'}
                opacity={0.6}
              />
            );
          })}

          {/* Track labels */}
          {TRACKS.map((cat, ti) => {
            if (!visibleTracks.has(cat)) return null;
            const { label, color } = TRACK_META[cat];
            return (
              <text
                key={cat}
                x={10} y={ti * TRACK_HEIGHT + TRACK_HEIGHT / 2 + 5}
                fill={color}
                fontSize={11}
                fontWeight="600"
                style={{ userSelect: 'none' }}
              >
                {label}
              </text>
            );
          })}

          {/* Year ruler */}
          <rect
            x={0} y={TRACK_TOTAL_H}
            width={TOTAL_W} height={RULER_H}
            fill="#1a1a2e"
          />
          {TICK_YEARS.map(y => {
            const x = yearToX(y);
            const isMajor = y % 10 === 0;
            return (
              <g key={y}>
                <line
                  x1={x} y1={TRACK_TOTAL_H}
                  x2={x} y2={TRACK_TOTAL_H + (isMajor ? 12 : 6)}
                  stroke={isMajor ? '#6366F1' : 'rgba(255,255,255,0.3)'}
                  strokeWidth={isMajor ? 1.5 : 1}
                />
                {isMajor && (
                  <text
                    x={x} y={TRACK_TOTAL_H + RULER_H - 8}
                    fill="rgba(255,255,255,0.7)"
                    fontSize={11}
                    textAnchor="middle"
                    style={{ userSelect: 'none' }}
                  >
                    {y}
                  </text>
                )}
              </g>
            );
          })}

          {/* Track separator lines */}
          {TRACKS.map((_, ti) => (
            <line
              key={ti}
              x1={0} y1={(ti + 1) * TRACK_HEIGHT}
              x2={TOTAL_W} y2={(ti + 1) * TRACK_HEIGHT}
              stroke="#e5e7eb"
              strokeWidth={1}
            />
          ))}

          {/* Vertical year markers (major) */}
          {TICK_YEARS.filter(y => y % 10 === 0).map(y => (
            <line
              key={`vline-${y}`}
              x1={yearToX(y)} y1={0}
              x2={yearToX(y)} y2={TRACK_TOTAL_H}
              stroke="rgba(0,0,0,0.05)"
              strokeWidth={1}
              strokeDasharray="4,4"
            />
          ))}

          {/* Events */}
          {TRACKS.map((cat, ti) => {
            if (!visibleTracks.has(cat)) return null;
            return eventsByCategory.get(cat)?.map(event => (
              <EventNode
                key={event.id}
                event={event}
                trackIdx={ti}
                isSelected={selectedEvent?.id === event.id}
                onClick={() => setSelectedEvent(
                  selectedEvent?.id === event.id ? null : event
                )}
              />
            ));
          })}

          {/* Hover labels for visible nodes */}
          {TRACKS.map((cat, ti) => {
            if (!visibleTracks.has(cat)) return null;
            const { color } = TRACK_META[cat];
            return eventsByCategory.get(cat)?.map(event => {
              const cx = yearToX(event.year);
              const cy = TRACK_HEIGHT * ti + TRACK_HEIGHT / 2;
              const isSelected = selectedEvent?.id === event.id;
              const shortTitle = event.title.length > 18
                ? event.title.slice(0, 18) + '…'
                : event.title;
              return (
                <text
                  key={`label-${event.id}`}
                  x={cx}
                  y={isSelected ? cy - 14 : cy - 12}
                  textAnchor="middle"
                  fontSize={isSelected ? 10 : 9}
                  fill={color}
                  fontWeight={isSelected ? '700' : '400'}
                  opacity={isSelected ? 1 : 0.75}
                  style={{ userSelect: 'none', pointerEvents: 'none' }}
                >
                  {shortTitle}
                </text>
              );
            });
          })}
        </svg>
      </div>

      {/* Keyboard hint */}
      <p className="text-center text-xs py-2" style={{ color: '#bbb' }}>
        ← → 键盘导航 · 点击事件节点查看详情
      </p>

      {/* Track legend (mobile) */}
      <div className="flex gap-4 flex-wrap justify-center pb-24 px-4">
        {TRACKS.map(cat => {
          const { label, color } = TRACK_META[cat];
          return (
            <div key={cat} className="flex items-center gap-1 text-xs">
              <div className="w-3 h-3 rounded-full" style={{ background: color }} />
              <span style={{ color: '#888' }}>{label}</span>
            </div>
          );
        })}
      </div>

      {/* Detail card overlay */}
      <AnimatePresence>
        {selectedEvent && (
          <DetailCard
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
