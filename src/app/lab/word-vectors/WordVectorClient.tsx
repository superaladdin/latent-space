'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import * as d3 from 'd3';
import {
  wordVectors, wordMap, GROUP_COLORS, GROUP_LABELS,
  vectorExperiments, type WordVector, type VectorExperiment,
} from '@/data/word-vectors';

// ── Cosine similarity ─────────────────────────────────────────────────────────
function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na  += a[i] * a[i];
    nb  += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

// A - B + C vector arithmetic
function vecArithmetic(a: number[], b: number[], c: number[]): number[] {
  return a.map((v, i) => v - b[i] + c[i]);
}

// Find top-k nearest neighbours (excluding exact matches)
function nearestNeighbours(target: number[], exclude: string[], k = 5): { word: string; sim: number }[] {
  return wordVectors
    .filter(w => !exclude.includes(w.word))
    .map(w => ({ word: w.word, sim: cosineSimilarity(target, w.vec) }))
    .sort((a, b) => b.sim - a.sim)
    .slice(0, k);
}

// ── Main component ────────────────────────────────────────────────────────────
export default function WordVectorClient() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [simWordA, setSimWordA] = useState('king');
  const [simWordB, setSimWordB] = useState('queen');
  const [arithA, setArithA] = useState('king');
  const [arithB, setArithB] = useState('man');
  const [arithC, setArithC] = useState('woman');
  const [arithResults, setArithResults] = useState<{ word: string; sim: number }[]>([]);
  const [activeExp, setActiveExp] = useState<VectorExperiment | null>(null);
  const [activeGroups, setActiveGroups] = useState<Set<string>>(new Set(Object.keys(GROUP_COLORS)));

  const allWords = wordVectors.map(w => w.word);
  const groups = Object.keys(GROUP_COLORS);

  // Cosine similarity between selected pair
  const wA = wordMap.get(simWordA);
  const wB = wordMap.get(simWordB);
  const simValue = wA && wB ? cosineSimilarity(wA.vec, wB.vec) : 0;
  const angleValue = Math.acos(Math.max(-1, Math.min(1, simValue))) * (180 / Math.PI);

  // Run vector arithmetic
  const runArithmetic = useCallback(() => {
    const va = wordMap.get(arithA);
    const vb = wordMap.get(arithB);
    const vc = wordMap.get(arithC);
    if (!va || !vb || !vc) return;
    const result = vecArithmetic(va.vec, vb.vec, vc.vec);
    const neighbours = nearestNeighbours(result, [arithA, arithB, arithC]);
    setArithResults(neighbours);
  }, [arithA, arithB, arithC]);

  useEffect(() => { runArithmetic(); }, [runArithmetic]);

  // Load a preset experiment
  const loadExperiment = (exp: VectorExperiment) => {
    setActiveExp(exp);
    setArithA(exp.wordA);
    setArithB(exp.wordB);
    setArithC(exp.wordC);
  };

  // Search highlighting
  useEffect(() => {
    if (searchQuery.trim()) {
      const match = wordVectors.find(w => w.word.startsWith(searchQuery.toLowerCase().trim()));
      setHighlighted(match?.word ?? null);
    } else {
      setHighlighted(null);
    }
  }, [searchQuery]);

  // D3 scatter plot
  useEffect(() => {
    if (!svgRef.current) return;
    const el = svgRef.current;
    const svg = d3.select(el);
    const W = el.clientWidth || 560;
    const H = el.clientHeight || 440;
    const margin = 20;

    svg.selectAll('*').remove();

    const filtered = wordVectors.filter(w => activeGroups.has(w.group));

    const xExtent = d3.extent(filtered, d => d.x) as [number, number];
    const yExtent = d3.extent(filtered, d => d.y) as [number, number];
    const padX = (xExtent[1] - xExtent[0]) * 0.08;
    const padY = (yExtent[1] - yExtent[0]) * 0.08;

    const xScale = d3.scaleLinear()
      .domain([xExtent[0] - padX, xExtent[1] + padX])
      .range([margin, W - margin]);
    const yScale = d3.scaleLinear()
      .domain([yExtent[0] - padY, yExtent[1] + padY])
      .range([H - margin, margin]);

    const g = svg.append('g');

    // Zoom
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 8])
      .on('zoom', (event) => { g.attr('transform', event.transform); });
    svg.call(zoom);

    // Draw points
    const dots = g.selectAll('g.dot')
      .data(filtered)
      .join('g')
      .attr('class', 'dot')
      .attr('transform', d => `translate(${xScale(d.x)},${yScale(d.y)})`)
      .style('cursor', 'pointer')
      .on('click', (_, d: WordVector) => {
        setHighlighted(prev => prev === d.word ? null : d.word);
      });

    dots.append('circle')
      .attr('r', d => highlighted === d.word ? 9 : 6)
      .attr('fill', d => GROUP_COLORS[d.group])
      .attr('opacity', d => highlighted && highlighted !== d.word ? 0.25 : 0.85)
      .attr('stroke', d => highlighted === d.word ? '#1a1a2e' : 'white')
      .attr('stroke-width', d => highlighted === d.word ? 2 : 1);

    dots.append('text')
      .attr('dy', -10)
      .attr('text-anchor', 'middle')
      .attr('font-size', d => highlighted === d.word ? '13px' : '10px')
      .attr('fill', d => highlighted === d.word ? '#1a1a2e' : GROUP_COLORS[d.group])
      .attr('font-weight', d => highlighted === d.word ? '700' : '500')
      .attr('font-family', 'var(--font-inter), sans-serif')
      .text(d => d.word);

    // Pan to highlighted word
    if (highlighted) {
      const hw = filtered.find(w => w.word === highlighted);
      if (hw) {
        const tx = W / 2 - xScale(hw.x);
        const ty = H / 2 - yScale(hw.y);
        svg.transition().duration(500).call(
          zoom.transform,
          d3.zoomIdentity.translate(tx, ty).scale(1.5)
        );
      }
    }
  }, [wordVectors, highlighted, activeGroups]);

  const toggleGroup = (g: string) => {
    setActiveGroups(prev => {
      const next = new Set(prev);
      next.has(g) ? next.delete(g) : next.add(g);
      return next;
    });
  };

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/lab" className="text-xs hover:opacity-70" style={{ color: '#4a4a5a' }}>← 实验室</Link>
          <span style={{ color: '#E5E1D8' }}>/</span>
          <span className="text-xs" style={{ color: '#10B981' }}>词向量游乐场</span>
        </div>
        <h1 className="text-3xl font-bold mb-1" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
          词向量游乐场
        </h1>
        <p className="text-sm mb-6" style={{ color: '#4a4a5a' }}>
          在 2D 空间中探索语义距离 · 80 个预训练词向量 · 真实余弦相似度计算
        </p>

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* ── LEFT: Scatter plot ── */}
          <div className="flex-1 min-w-0">
            {/* Group filter chips */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              <button
                onClick={() => setActiveGroups(new Set(groups))}
                className="text-xs px-2 py-0.5 rounded-full border"
                style={{ backgroundColor: activeGroups.size === groups.length ? '#1a1a2e' : '#fff', color: activeGroups.size === groups.length ? '#fff' : '#4a4a5a', borderColor: '#E5E1D8' }}
              >全部</button>
              {groups.map(gr => (
                <button
                  key={gr}
                  onClick={() => toggleGroup(gr)}
                  className="text-xs px-2 py-0.5 rounded-full border transition-all"
                  style={{
                    backgroundColor: activeGroups.has(gr) ? GROUP_COLORS[gr] : '#fff',
                    color: activeGroups.has(gr) ? '#fff' : GROUP_COLORS[gr],
                    borderColor: `${GROUP_COLORS[gr]}50`,
                  }}
                >
                  {GROUP_LABELS[gr]}
                </button>
              ))}
            </div>

            {/* SVG scatter plot */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8', height: 440 }}
            >
              <svg ref={svgRef} width="100%" height="100%" />
            </div>
            <p className="text-xs mt-2 text-center" style={{ color: '#9CA3AF' }}>
              滚轮缩放 · 拖拽平移 · 点击单词高亮
            </p>
          </div>

          {/* ── RIGHT: Control panel ── */}
          <div className="lg:w-80 space-y-4">

            {/* Search */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-xs font-semibold mb-2" style={{ color: '#1a1a2e' }}>搜索 & 高亮</p>
              <input
                type="text"
                placeholder="输入单词，如 king…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8', color: '#1a1a2e' }}
              />
              {highlighted && (
                <p className="text-xs mt-2" style={{ color: '#10B981' }}>
                  已高亮: <strong>{highlighted}</strong>（{GROUP_LABELS[wordMap.get(highlighted)?.group ?? '']}）
                </p>
              )}
            </div>

            {/* Cosine similarity */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-xs font-semibold mb-3" style={{ color: '#1a1a2e' }}>余弦相似度</p>
              <div className="flex items-center gap-2 mb-3">
                <WordSelect value={simWordA} onChange={setSimWordA} words={allWords} />
                <span className="text-sm" style={{ color: '#4a4a5a' }}>·</span>
                <WordSelect value={simWordB} onChange={setSimWordB} words={allWords} />
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold" style={{ color: '#6366F1', fontFamily: 'var(--font-jetbrains-mono)' }}>
                  {simValue.toFixed(3)}
                </span>
                <p className="text-xs mt-1" style={{ color: '#4a4a5a' }}>夹角 {angleValue.toFixed(1)}°</p>
              </div>
              {/* Angle arc visualization */}
              <svg width="100%" height="80" viewBox="0 0 200 80" style={{ marginTop: 8 }}>
                <path d="M 20 70 A 60 60 0 0 1 100 10" stroke="#E5E1D8" strokeWidth="2" fill="none" />
                <path
                  d={`M 20 70 A 60 60 0 ${angleValue > 90 ? 1 : 0} 1 ${
                    20 + 60 * Math.cos((90 - angleValue) * Math.PI / 180)
                  } ${70 - 60 * Math.sin((90 - angleValue) * Math.PI / 180)}`}
                  stroke="#6366F1" strokeWidth="2.5" fill="none" strokeLinecap="round"
                />
                <line x1="20" y1="70" x2="100" y2="10" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4,3" />
                <line
                  x1="20" y1="70"
                  x2={20 + 80 * Math.cos((90 - angleValue) * Math.PI / 180)}
                  y2={70 - 80 * Math.sin((90 - angleValue) * Math.PI / 180)}
                  stroke="#6366F1" strokeWidth="1.5" strokeDasharray="4,3"
                />
                <text x="105" y="14" fontSize="9" fill="#10B981">{simWordA}</text>
                <text x={22 + 82 * Math.cos((90 - angleValue) * Math.PI / 180)} y={72 - 82 * Math.sin((90 - angleValue) * Math.PI / 180)} fontSize="9" fill="#6366F1">{simWordB}</text>
              </svg>
            </div>

            {/* Vector arithmetic */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-xs font-semibold mb-3" style={{ color: '#1a1a2e' }}>向量运算: A − B + C</p>

              {/* Preset experiments */}
              <div className="flex flex-wrap gap-1 mb-3">
                {vectorExperiments.map(exp => (
                  <button
                    key={exp.id}
                    onClick={() => loadExperiment(exp)}
                    className="text-xs px-2 py-0.5 rounded-full transition-all"
                    style={{
                      backgroundColor: activeExp?.id === exp.id ? '#6366F1' : '#6366F110',
                      color: activeExp?.id === exp.id ? '#fff' : '#6366F1',
                      border: '1px solid #6366F130',
                    }}
                  >
                    {exp.title}
                  </button>
                ))}
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs w-5 font-bold" style={{ color: '#10B981' }}>A</span>
                  <WordSelect value={arithA} onChange={setArithA} words={allWords} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs w-5 font-bold" style={{ color: '#EF4444' }}>−B</span>
                  <WordSelect value={arithB} onChange={setArithB} words={allWords} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs w-5 font-bold" style={{ color: '#3B82F6' }}>+C</span>
                  <WordSelect value={arithC} onChange={setArithC} words={allWords} />
                </div>
              </div>

              {arithResults.length > 0 && (
                <div>
                  <p className="text-xs mb-2" style={{ color: '#4a4a5a' }}>最近邻结果：</p>
                  {arithResults.map((r, i) => (
                    <div key={r.word} className="flex items-center justify-between py-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ backgroundColor: i === 0 ? '#10B981' : '#F3F4F6', color: i === 0 ? '#fff' : '#6B7280' }}
                        >
                          {i + 1}
                        </span>
                        <span className="text-sm font-medium" style={{ color: '#1a1a2e' }}>{r.word}</span>
                        {i === 0 && <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: '#10B98115', color: '#10B981' }}>✓</span>}
                      </div>
                      <span className="text-xs font-mono" style={{ color: '#6366F1' }}>{r.sim.toFixed(3)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Experiment explanation */}
              <AnimatePresence>
                {activeExp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 p-3 rounded-xl"
                    style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8' }}
                  >
                    <p className="text-xs font-semibold mb-1" style={{ color: '#6366F1' }}>{activeExp.formula}</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#4a4a5a' }}>{activeExp.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom explanation */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: '为什么词可以变成向量？',
              body: '词向量（Word Embeddings）是通过在大规模文本上训练神经网络，让它预测词的上下文，从而学到的。语义相近的词往往出现在相似的上下文中，因此它们的向量也相近。',
            },
            {
              title: '余弦相似度的几何直觉',
              body: '两个向量的夹角越小，它们越相似（余弦值越接近 1）。90°表示无关，180°表示意义相反。这个度量不依赖向量长度，只看方向。',
            },
            {
              title: '向量运算为何有效？',
              body: '词向量空间是线性的：性别、国籍、时态等概念都对应一个固定的方向。A − B 提取出一种"关系"，+ C 将这种关系迁移到新的词上。',
            },
          ].map(card => (
            <div key={card.title} className="rounded-xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-sm font-semibold mb-2" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>{card.title}</p>
              <p className="text-xs leading-relaxed" style={{ color: '#4a4a5a' }}>{card.body}</p>
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-6 justify-center flex-wrap">
          {[
            { href: '/concepts/vector', label: '→ 向量概念详解' },
            { href: '/concepts/embedding', label: '→ 嵌入概念详解' },
            { href: '/concepts/cosine-similarity', label: '→ 余弦相似度详解' },
          ].map(l => (
            <Link key={l.href} href={l.href} className="text-sm hover:opacity-70 transition-opacity" style={{ color: '#6366F1' }}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function WordSelect({ value, onChange, words }: { value: string; onChange: (w: string) => void; words: string[] }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="flex-1 px-2 py-1.5 rounded-lg text-sm outline-none"
      style={{ backgroundColor: '#F8F6F1', border: '1px solid #E5E1D8', color: '#1a1a2e' }}
    >
      {words.map(w => <option key={w} value={w}>{w}</option>)}
    </select>
  );
}
