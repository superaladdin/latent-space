'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MathFormula from '@/components/concepts/MathFormula';
import { attentionExamples, type AttentionExample } from '@/data/attention-data';

// ── Color interpolation: 0 → white, 1 → indigo #6366F1 ──────────────────────
function weightToColor(w: number): string {
  const r = Math.round(255 * (1 - w) + 99  * w);
  const g = Math.round(255 * (1 - w) + 102 * w);
  const b = Math.round(255 * (1 - w) + 241 * w);
  return `rgb(${r},${g},${b})`;
}

function weightToText(w: number): string {
  return w > 0.35 ? 'white' : '#1a1a2e';
}

// ── Simplified QKV display (4-dim) ───────────────────────────────────────────
function makeQKV(tokens: string[], headId: number): { Q: number[][]; K: number[][]; V: number[][] } {
  const seed = headId * 17;
  const pseudo = (i: number, j: number) =>
    Math.sin(i * 3.7 + j * 5.3 + seed) * 0.5 + Math.cos(i * 2.1 + j * 7.1 + seed * 0.3) * 0.5;

  const Q = tokens.map((_, i) => [pseudo(i,1), pseudo(i,2), pseudo(i,3), pseudo(i,4)]);
  const K = tokens.map((_, i) => [pseudo(i,5), pseudo(i,6), pseudo(i,7), pseudo(i,8)]);
  const V = tokens.map((_, i) => [pseudo(i,9), pseudo(i,10), pseudo(i,11), pseudo(i,12)]);
  return { Q, K, V };
}

// ── Main component ────────────────────────────────────────────────────────────
export default function AttentionClient() {
  const [exampleId, setExampleId] = useState(attentionExamples[0].id);
  const [headIdx, setHeadIdx] = useState(0);
  const [hoveredCell, setHoveredCell] = useState<[number, number] | null>(null);
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [showQKV, setShowQKV] = useState(false);

  const example: AttentionExample = useMemo(
    () => attentionExamples.find(e => e.id === exampleId)!,
    [exampleId]
  );
  const head = example.heads[headIdx];
  const { Q, K, V } = useMemo(() => makeQKV(example.tokens, headIdx), [example, headIdx]);

  const tokens = example.tokens;
  const weights = head.weights;

  // Effective weights for display: if a row is selected, zero-out others
  const displayWeights = useMemo(() => {
    if (selectedRow === null) return weights;
    return weights.map((row, ri) =>
      ri === selectedRow ? row : row.map(() => 0)
    );
  }, [weights, selectedRow]);

  const CELL_SIZE = Math.min(42, Math.floor(560 / (tokens.length + 1)));

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <Link href="/lab" className="text-xs hover:opacity-70" style={{ color: '#4a4a5a' }}>← 实验室</Link>
          <span style={{ color: '#E5E1D8' }}>/</span>
          <span className="text-xs" style={{ color: '#6366F1' }}>注意力可视化器</span>
        </div>
        <h1 className="text-3xl font-bold mb-1" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
          注意力可视化器
        </h1>
        <p className="text-sm mb-6" style={{ color: '#4a4a5a' }}>
          观察 Transformer 如何"阅读"每个词 · 预计算的真实语言学模式 · 4 个注意力头
        </p>

        {/* Sentence selector */}
        <div className="mb-6">
          <p className="text-xs font-semibold mb-2" style={{ color: '#4a4a5a' }}>选择示例句子</p>
          <div className="flex flex-wrap gap-2">
            {attentionExamples.map(ex => (
              <button
                key={ex.id}
                onClick={() => { setExampleId(ex.id); setHeadIdx(0); setSelectedRow(null); }}
                className="text-xs px-3 py-1.5 rounded-full transition-all"
                style={{
                  backgroundColor: exampleId === ex.id ? '#6366F1' : '#fff',
                  color: exampleId === ex.id ? '#fff' : '#4a4a5a',
                  border: `1px solid ${exampleId === ex.id ? '#6366F1' : '#E5E1D8'}`,
                }}
              >
                {ex.sentence.length > 36 ? ex.sentence.slice(0, 34) + '…' : ex.sentence}
              </button>
            ))}
          </div>
        </div>

        {/* Current sentence + description */}
        <motion.div
          key={exampleId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl"
          style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}
        >
          <p className="text-base font-semibold mb-1" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
            "{example.sentence}"
          </p>
          <p className="text-xs" style={{ color: '#4a4a5a' }}>{example.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tokens.map((tok, i) => (
              <button
                key={i}
                onClick={() => setSelectedRow(selectedRow === i ? null : i)}
                className="px-2 py-1 rounded-lg text-sm font-mono transition-all"
                style={{
                  backgroundColor: selectedRow === i ? '#6366F1' : '#F8F6F1',
                  color: selectedRow === i ? '#fff' : '#1a1a2e',
                  border: `1px solid ${selectedRow === i ? '#6366F1' : '#E5E1D8'}`,
                }}
              >
                {tok}
              </button>
            ))}
            {selectedRow !== null && (
              <button
                onClick={() => setSelectedRow(null)}
                className="px-2 py-1 rounded-lg text-xs"
                style={{ color: '#4a4a5a', border: '1px solid #E5E1D8' }}
              >
                清除选择
              </button>
            )}
          </div>
        </motion.div>

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* ── LEFT: Heatmap ── */}
          <div className="flex-1 min-w-0">
            {/* Head selector tabs */}
            <div className="flex gap-2 mb-4 flex-wrap">
              {example.heads.map((h, i) => (
                <button
                  key={h.headId}
                  onClick={() => { setHeadIdx(i); setSelectedRow(null); }}
                  className="flex-1 text-left px-3 py-2 rounded-xl transition-all text-xs"
                  style={{
                    backgroundColor: headIdx === i ? '#6366F115' : '#fff',
                    border: `1px solid ${headIdx === i ? '#6366F1' : '#E5E1D8'}`,
                    color: headIdx === i ? '#6366F1' : '#4a4a5a',
                  }}
                >
                  <span className="font-bold block">Head {h.headId + 1}</span>
                  <span className="opacity-80">{h.name}</span>
                </button>
              ))}
            </div>

            {/* Head description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${exampleId}-${headIdx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mb-4 p-3 rounded-xl text-xs"
                style={{ backgroundColor: '#6366F110', border: '1px solid #6366F120', color: '#4a4a5a' }}
              >
                <strong style={{ color: '#6366F1' }}>{head.name}：</strong>{head.description}
              </motion.div>
            </AnimatePresence>

            {/* Attention heatmap */}
            <div
              className="rounded-2xl p-4 overflow-auto"
              style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`heatmap-${exampleId}-${headIdx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Column header (Key tokens) */}
                  <div style={{ display: 'grid', gridTemplateColumns: `${CELL_SIZE}px repeat(${tokens.length}, ${CELL_SIZE}px)`, marginBottom: 2 }}>
                    <div />
                    {tokens.map((tok, j) => (
                      <div
                        key={j}
                        className="text-center text-xs font-semibold truncate"
                        style={{
                          color: '#4a4a5a',
                          transform: 'rotate(-30deg)',
                          transformOrigin: 'bottom left',
                          paddingBottom: 2,
                          height: 44,
                          paddingTop: 8,
                          fontFamily: 'var(--font-jetbrains-mono)',
                        }}
                      >
                        {tok}
                      </div>
                    ))}
                  </div>

                  {/* Rows (Query tokens) */}
                  {tokens.map((tok, ri) => (
                    <div
                      key={ri}
                      style={{ display: 'grid', gridTemplateColumns: `${CELL_SIZE}px repeat(${tokens.length}, ${CELL_SIZE}px)`, marginBottom: 2 }}
                    >
                      {/* Row label */}
                      <div
                        className="flex items-center justify-end pr-2 text-xs font-semibold truncate"
                        style={{
                          color: selectedRow === ri ? '#6366F1' : '#4a4a5a',
                          fontFamily: 'var(--font-jetbrains-mono)',
                          cursor: 'pointer',
                        }}
                        onClick={() => setSelectedRow(selectedRow === ri ? null : ri)}
                      >
                        {tok}
                      </div>
                      {/* Cells */}
                      {tokens.map((_, ci) => {
                        const w = displayWeights[ri]?.[ci] ?? 0;
                        const isHovered = hoveredCell?.[0] === ri && hoveredCell?.[1] === ci;
                        return (
                          <div
                            key={ci}
                            style={{
                              height: CELL_SIZE,
                              backgroundColor: weightToColor(w),
                              border: isHovered ? '2px solid #1a1a2e' : '1px solid #F8F6F1',
                              borderRadius: 3,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              transition: 'background-color 0.3s',
                            }}
                            onMouseEnter={() => setHoveredCell([ri, ci])}
                            onMouseLeave={() => setHoveredCell(null)}
                          >
                            {(isHovered || (w > 0.2 && CELL_SIZE >= 36)) && (
                              <span style={{
                                fontSize: 9,
                                color: weightToText(w),
                                fontFamily: 'var(--font-jetbrains-mono)',
                              }}>
                                {w.toFixed(2)}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Legend */}
              <div className="flex items-center gap-2 mt-3 justify-end">
                <span className="text-xs" style={{ color: '#9CA3AF' }}>低</span>
                <div style={{ width: 80, height: 10, borderRadius: 5, background: 'linear-gradient(to right, white, #6366F1)' }} />
                <span className="text-xs" style={{ color: '#9CA3AF' }}>高（注意力强度）</span>
              </div>

              {/* Hovered cell info */}
              {hoveredCell && (
                <div className="mt-2 text-xs" style={{ color: '#6366F1' }}>
                  "{tokens[hoveredCell[0]]}" → "{tokens[hoveredCell[1]]}"：
                  <strong> {(weights[hoveredCell[0]]?.[hoveredCell[1]] ?? 0).toFixed(4)}</strong>
                </div>
              )}
            </div>

            {/* Row = Query, Col = Key hint */}
            <p className="text-xs mt-2 text-center" style={{ color: '#9CA3AF' }}>
              行 = Query（谁在问）· 列 = Key（被关注的词）· 点击行标签 / Token 按钮高亮单行
            </p>
          </div>

          {/* ── RIGHT: Info panel ── */}
          <div className="lg:w-72 space-y-4">
            {/* Formula */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-xs font-semibold mb-3" style={{ color: '#1a1a2e' }}>注意力公式</p>
              <div className="overflow-x-auto text-center mb-2">
                <MathFormula display formula={'\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V'} />
              </div>
              <div className="space-y-1 mt-3">
                {[
                  { sym: 'Q', desc: 'Query — 当前词在"问"什么' },
                  { sym: 'K', desc: 'Key — 每个词的"关键特征"' },
                  { sym: 'V', desc: 'Value — 真正被传递的信息' },
                  { sym: '√d', desc: '缩放因子，防止点积过大' },
                ].map(({ sym, desc }) => (
                  <div key={sym} className="flex items-start gap-2 text-xs">
                    <code
                      className="px-1.5 py-0.5 rounded flex-shrink-0"
                      style={{ backgroundColor: '#6366F115', color: '#6366F1', fontFamily: 'var(--font-jetbrains-mono)' }}
                    >
                      {sym}
                    </code>
                    <span style={{ color: '#4a4a5a' }}>{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* QKV Panel */}
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #E5E1D8' }}>
              <button
                onClick={() => setShowQKV(!showQKV)}
                className="w-full flex items-center justify-between px-4 py-3 text-xs font-semibold"
                style={{ backgroundColor: '#fff', color: '#1a1a2e' }}
              >
                Q, K, V 数值展示（简化 4 维）
                <span style={{ color: '#6366F1', transform: showQKV ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
              </button>
              <AnimatePresence>
                {showQKV && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="p-4 pt-0" style={{ backgroundColor: '#F8F6F1', borderTop: '1px solid #E5E1D8' }}>
                      {(['Q', 'K', 'V'] as const).map(name => {
                        const mat = name === 'Q' ? Q : name === 'K' ? K : V;
                        return (
                          <div key={name} className="mb-3">
                            <p className="text-xs font-bold mb-1" style={{ color: '#6366F1' }}>{name} matrix</p>
                            <div className="overflow-x-auto">
                              <table>
                                <thead>
                                  <tr>
                                    <th className="text-xs pr-2" style={{ color: '#9CA3AF', fontFamily: 'var(--font-jetbrains-mono)' }}>token</th>
                                    {[0,1,2,3].map(d => (
                                      <th key={d} className="text-xs px-1" style={{ color: '#9CA3AF', fontFamily: 'var(--font-jetbrains-mono)' }}>d{d+1}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {tokens.slice(0, 4).map((tok, ti) => (
                                    <tr key={ti}>
                                      <td className="text-xs pr-2 font-semibold" style={{ color: '#1a1a2e', fontFamily: 'var(--font-jetbrains-mono)' }}>{tok}</td>
                                      {mat[ti].map((v, di) => (
                                        <td key={di} className="text-xs px-1 text-right" style={{ color: '#4a4a5a', fontFamily: 'var(--font-jetbrains-mono)' }}>
                                          {v.toFixed(2)}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                              <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>（仅显示前 4 个 token）</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Why scale by sqrt(d)? */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-xs font-semibold mb-2" style={{ color: '#1a1a2e' }}>为什么要除以 √d？</p>
              <p className="text-xs leading-relaxed" style={{ color: '#4a4a5a' }}>
                QK^T 的点积随维度 d 增大而变大，导致 softmax 进入梯度极小区域。
                除以 √d 将方差归一化，保证梯度流通。这是论文原版的关键工程细节。
              </p>
            </div>
          </div>
        </div>

        {/* Bottom explanation */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: '自注意力的工作原理',
              body: '每个词将自己投影为 Q（我想关注什么）、K（我的特征标签）、V（我能贡献的内容）。Q 与所有 K 做点积得到相似度，softmax 归一化后作为权重对 V 加权求和，得到该词的新表示。',
            },
            {
              title: '为什么需要多个头？',
              body: '一个注意力头只能捕捉一种关系模式。多头注意力在不同子空间并行运行多组 Q/K/V，每个头专注不同类型的语言现象（句法、语义、指代等），最后拼接输出。',
            },
            {
              title: '注意力权重的意义',
              body: '热力图中越深的颜色表示该位置的注意力权重越大，即该 Query 词"更关注"对应的 Key 词。这可以用于可解释性分析，但注意力权重并不等于重要性。',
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
            { href: '/concepts/self-attention', label: '→ 自注意力概念详解' },
            { href: '/concepts/qkv', label: '→ Q/K/V 矩阵详解' },
            { href: '/papers/transformer', label: '→ Attention Is All You Need 论文导读' },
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
