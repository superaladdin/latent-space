'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  TRANSFORMER_STEPS,
  type TransformerStep,
  type TokenizationOutput,
  type EmbeddingOutput,
  type PosEncOutput,
  type AttentionOutput,
  type AddNormOutput,
  type FFNOutput,
  type StackedInput,
  type OutputOutput,
} from '@/data/transformer-sim';

// ── Color helpers ──────────────────────────────────────────────────────────
function valueToColor(v: number, min = -1, max = 1): string {
  const t = Math.max(0, Math.min(1, (v - min) / (max - min)));
  const r = Math.round(t > 0.5 ? 255 : t * 2 * 255);
  const b = Math.round(t < 0.5 ? 255 : (1 - t) * 2 * 255);
  const g = Math.round(128 - Math.abs(t - 0.5) * 200);
  return `rgb(${r},${g},${b})`;
}

function attentionToColor(w: number): string {
  const r = Math.round(99 + (1 - w) * (255 - 99));
  const g = Math.round(102 + (1 - w) * (255 - 102));
  const b = Math.round(241 + (1 - w) * (255 - 241));
  return `rgb(${r},${g},${b})`;
}

// ── Matrix heat map component ──────────────────────────────────────────────
function MatrixHeatmap({
  matrix, rowLabels, colLabels, title,
}: {
  matrix: number[][];
  rowLabels: string[];
  colLabels: string[];
  title?: string;
}) {
  const allVals = matrix.flat();
  const min = Math.min(...allVals);
  const max = Math.max(...allVals);
  return (
    <div>
      {title && <p className="text-xs font-semibold mb-1" style={{ color: '#6366F1' }}>{title}</p>}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: 11 }}>
          <thead>
            <tr>
              <th />
              {colLabels.map(l => (
                <th key={l} style={{ padding: '2px 4px', color: '#888', fontWeight: 500 }}>{l}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => (
              <tr key={i}>
                <td style={{ padding: '2px 6px 2px 0', color: '#888', fontWeight: 500, whiteSpace: 'nowrap' }}>
                  {rowLabels[i]}
                </td>
                {row.map((v, j) => (
                  <td
                    key={j}
                    style={{
                      width: 40, height: 30,
                      background: valueToColor(v, min, max),
                      textAlign: 'center',
                      border: '1px solid #fff',
                      fontSize: 10,
                      color: Math.abs(v) > (max - min) * 0.5 ? '#fff' : '#333',
                      fontFamily: 'monospace',
                    }}
                  >{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Step visualizations ────────────────────────────────────────────────────

function StepTokenization({ output }: { output: TokenizationOutput }) {
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    setRevealed(0);
    const t = setInterval(() => setRevealed(p => {
      if (p >= output.tokens.length) { clearInterval(t); return p; }
      return p + 1;
    }), 400);
    return () => clearInterval(t);
  }, [output.tokens.length]);

  const COLORS = ['#6366F1', '#10B981', '#F59E0B'];
  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-sm" style={{ color: '#888' }}>输入文本</p>
        <p className="text-2xl font-bold mt-1" style={{ color: '#1a1a2e', fontFamily: 'monospace' }}>
          &quot;The cat sat&quot;
        </p>
      </div>
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {output.tokens.map((tok, i) => (
          <AnimatePresence key={tok.text}>
            {i < revealed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className="px-4 py-2 rounded-lg font-bold text-white text-lg"
                  style={{ background: COLORS[i % COLORS.length], fontFamily: 'monospace' }}
                >
                  {tok.text}
                </div>
                <div className="text-xs" style={{ color: '#888', fontFamily: 'monospace' }}>
                  ID: {tok.id}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
}

function StepEmbedding({ output }: { output: EmbeddingOutput }) {
  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: '#888' }}>
        每个 Token ID 查表得到 8 维向量（颜色越深 = 数值越大）
      </p>
      <MatrixHeatmap
        matrix={output.matrix}
        rowLabels={output.labels}
        colLabels={output.dimLabels}
        title="Token Embedding Matrix (3×8)"
      />
    </div>
  );
}

function StepPosEnc({ output }: { output: PosEncOutput }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <MatrixHeatmap
            matrix={output.embedding}
            rowLabels={output.labels}
            colLabels={['d₀','d₁','d₂','d₃','d₄','d₅','d₆','d₇']}
            title="① Token Embedding"
          />
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-2xl font-bold" style={{ color: '#6366F1' }}>＋</p>
          <MatrixHeatmap
            matrix={output.positional}
            rowLabels={output.labels}
            colLabels={['d₀','d₁','d₂','d₃','d₄','d₅','d₆','d₇']}
            title="② Positional Encoding"
          />
        </div>
        <div>
          <MatrixHeatmap
            matrix={output.combined}
            rowLabels={output.labels}
            colLabels={['d₀','d₁','d₂','d₃','d₄','d₅','d₆','d₇']}
            title="③ Combined (输入 Attention)"
          />
        </div>
      </div>
      <p className="text-xs" style={{ color: '#888' }}>
        正弦/余弦位置编码与 Token 嵌入直接相加，不增加任何参数
      </p>
    </div>
  );
}

function StepAttention({ output }: { output: AttentionOutput }) {
  const [showQKV, setShowQKV] = useState(false);
  const dim = ['q₀','q₁','q₂','q₃'];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <button
            onClick={() => setShowQKV(v => !v)}
            className="text-xs px-3 py-1 rounded-full border"
            style={{ borderColor: '#6366F1', color: '#6366F1' }}
          >
            {showQKV ? '▲ 隐藏' : '▼ 展开'} Q / K / V 矩阵
          </button>
          {showQKV && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <MatrixHeatmap matrix={output.Q} rowLabels={output.labels} colLabels={dim} title="Q (查询)" />
              <MatrixHeatmap matrix={output.K} rowLabels={output.labels} colLabels={dim} title="K (键)" />
              <MatrixHeatmap matrix={output.V} rowLabels={output.labels} colLabels={dim} title="V (值)" />
            </motion.div>
          )}
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold mb-1" style={{ color: '#6366F1' }}>注意力权重 (softmax 后)</p>
            <div style={{ display: 'grid', gridTemplateColumns: `auto repeat(${output.labels.length}, 1fr)`, gap: 2 }}>
              <div />
              {output.labels.map(l => (
                <div key={l} className="text-center text-xs" style={{ color: '#888' }}>{l}</div>
              ))}
              {output.weights.map((row, i) => (
                <React.Fragment key={i}>
                  <div className="text-xs pr-2" style={{ color: '#888', whiteSpace: 'nowrap' }}>{output.labels[i]}</div>
                  {row.map((w, j) => (
                    <div
                      key={j}
                      style={{
                        height: 40,
                        background: attentionToColor(w),
                        borderRadius: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        color: w > 0.5 ? '#fff' : '#333',
                        fontFamily: 'monospace',
                      }}
                    >{w.toFixed(2)}</div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepAddNorm({ output }: { output: AddNormOutput }) {
  const dim = ['d₀','d₁','d₂','d₃'];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MatrixHeatmap matrix={output.added} rowLabels={output.labels} colLabels={dim} title="① 残差相加 (x + Attn(x))" />
        <MatrixHeatmap matrix={output.normalized} rowLabels={output.labels} colLabels={dim} title="② LayerNorm 后" />
      </div>
      <div className="rounded-xl p-4" style={{ background: 'rgba(99,102,241,0.06)' }}>
        <p className="text-sm" style={{ color: '#4a4a5a' }}>
          残差连接保留了输入信息，相当于为梯度提供了"高速公路"。层归一化将每行的均值归零、方差归一，使训练更稳定。
        </p>
      </div>
    </div>
  );
}

function StepFFN({ output }: { output: FFNOutput }) {
  const maxH = Math.max(...output.hidden.map(Math.abs), 0.01);
  const maxO = Math.max(...output.output.map(Math.abs), 0.01);
  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: '#888' }}>以第一个 Token "The" 的向量为例，展示维度变化：</p>
      <div className="flex items-end justify-center gap-4 flex-wrap">
        {/* Input */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-1 items-end">
            {output.input.map((v, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    width: 18,
                    height: Math.abs(v) * 50 + 10,
                    background: v >= 0 ? '#6366F1' : '#EF4444',
                    borderRadius: 3,
                    opacity: 0.85,
                  }}
                />
                <span style={{ fontSize: 9, color: '#888' }}>{v.toFixed(1)}</span>
              </div>
            ))}
          </div>
          <p className="text-xs" style={{ color: '#888' }}>输入 (dim=4)</p>
        </div>
        <div className="text-xl font-bold" style={{ color: '#6366F1' }}>→</div>
        {/* Hidden */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-0.5 items-end flex-wrap" style={{ maxWidth: 200 }}>
            {output.hidden.map((v, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    width: 10,
                    height: Math.max(3, (v / maxH) * 60),
                    background: v > 0 ? '#10B981' : '#ccc',
                    borderRadius: 2,
                  }}
                />
              </div>
            ))}
          </div>
          <p className="text-xs" style={{ color: '#888' }}>隐层 ReLU (dim=16)</p>
        </div>
        <div className="text-xl font-bold" style={{ color: '#6366F1' }}>→</div>
        {/* Output */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-1 items-end">
            {output.output.map((v, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    width: 18,
                    height: Math.abs(v / maxO) * 50 + 10,
                    background: v >= 0 ? '#F59E0B' : '#EF4444',
                    borderRadius: 3,
                    opacity: 0.85,
                  }}
                />
                <span style={{ fontSize: 9, color: '#888' }}>{v.toFixed(1)}</span>
              </div>
            ))}
          </div>
          <p className="text-xs" style={{ color: '#888' }}>输出 (dim=4)</p>
        </div>
      </div>
    </div>
  );
}

function StepStacked({ input }: { input: StackedInput }) {
  return (
    <div className="space-y-3">
      <p className="text-sm" style={{ color: '#888' }}>
        模型共 {input.numLayers} 层，每层结构相同：Attention → Add&Norm → FFN → Add&Norm
      </p>
      <div className="flex flex-col gap-2 items-center">
        {Array.from({ length: input.numLayers }, (_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            style={{
              width: '100%',
              maxWidth: 400,
              padding: '8px 16px',
              borderRadius: 8,
              background: `rgba(99,102,241,${0.1 + (i / input.numLayers) * 0.15})`,
              border: `1px solid rgba(99,102,241,${0.2 + (i / input.numLayers) * 0.3})`,
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 12,
              color: '#4a4a5a',
            }}
          >
            <span>Layer {i + 1}</span>
            <span style={{ color: '#6366F1', fontSize: 11 }}>MHA → Add&Norm → FFN → Add&Norm</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StepOutput({ output }: { output: OutputOutput }) {
  const maxP = Math.max(...output.probs.map(d => d.prob));
  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: '#888' }}>
        隐状态经 unembedding 层投影到词汇表，softmax 得到概率分布：
      </p>
      <div className="flex items-end gap-2 flex-wrap">
        {output.probs.map(d => {
          const isPredicted = d.token === output.predicted;
          const h = Math.round((d.prob / maxP) * 120);
          return (
            <div key={d.token} className="flex flex-col items-center gap-1">
              <span className="text-xs" style={{ color: '#888', fontFamily: 'monospace' }}>
                {(d.prob * 100).toFixed(1)}%
              </span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: h }}
                transition={{ duration: 0.5 }}
                style={{
                  width: 48,
                  background: isPredicted ? '#6366F1' : 'rgba(99,102,241,0.25)',
                  borderRadius: '4px 4px 0 0',
                  border: isPredicted ? '2px solid #6366F1' : 'none',
                }}
              />
              <span
                className="text-xs font-bold"
                style={{ color: isPredicted ? '#6366F1' : '#888', fontFamily: 'monospace' }}
              >
                {d.token}
              </span>
              {isPredicted && (
                <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: '#6366F1' }}>
                  预测
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Step renderer ──────────────────────────────────────────────────────────
function StepVisual({ step }: { step: TransformerStep }) {
  switch (step.id) {
    case 'tokenization':
      return <StepTokenization output={step.outputData as TokenizationOutput} />;
    case 'token-embedding':
      return <StepEmbedding output={step.outputData as EmbeddingOutput} />;
    case 'positional-encoding':
      return <StepPosEnc output={step.outputData as PosEncOutput} />;
    case 'attention':
      return <StepAttention output={step.outputData as AttentionOutput} />;
    case 'add-norm':
      return <StepAddNorm output={step.outputData as AddNormOutput} />;
    case 'ffn':
      return <StepFFN output={step.outputData as FFNOutput} />;
    case 'stacked':
      return <StepStacked input={step.inputData as StackedInput} />;
    case 'output':
      return <StepOutput output={step.outputData as OutputOutput} />;
    default:
      return null;
  }
}

// ── KaTeX formula renderer ─────────────────────────────────────────────────
function FormulaBlock({ formula }: { formula: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    import('katex').then(({ default: katex }) => {
      if (ref.current) {
        katex.render(formula, ref.current, { throwOnError: false, displayMode: true });
      }
    });
  }, [formula]);
  return <div ref={ref} className="overflow-x-auto py-2" />;
}

// ── Main component ─────────────────────────────────────────────────────────
export default function TransformerClient() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const total = TRANSFORMER_STEPS.length;
  const step = TRANSFORMER_STEPS[current];

  const prev = useCallback(() => setCurrent(c => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent(c => Math.min(total - 1, c + 1)), [total]);
  const reset = useCallback(() => { setCurrent(0); setAutoPlay(false); }, []);

  // Auto-play
  useEffect(() => {
    if (!autoPlay) return;
    const t = setInterval(() => {
      setCurrent(c => {
        if (c >= total - 1) { setAutoPlay(false); return c; }
        return c + 1;
      });
    }, 3500);
    return () => clearInterval(t);
  }, [autoPlay, total]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next]);

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div style={{ background: '#1a1a2e' }} className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/lab" className="text-sm mb-3 block" style={{ color: 'rgba(255,255,255,0.5)' }}>
            ← 返回实验室
          </Link>
          <h1 className="text-2xl font-bold text-white">Transformer 逐步模拟器</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }} className="text-sm mt-1">
            跟随 "The cat sat" 穿越 Transformer 的每一个组件
          </p>
          {/* Progress dots */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {TRANSFORMER_STEPS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setCurrent(i)}
                className="flex items-center gap-2 px-3 py-1 rounded-full transition-all"
                style={{
                  background: i === current ? '#6366F1' : i < current ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.1)',
                  color: i === current ? '#fff' : i < current ? '#a5b4fc' : 'rgba(255,255,255,0.4)',
                  fontSize: 11,
                }}
              >
                <span className="font-bold">{i + 1}</span>
                <span className="hidden sm:block">{s.titleZh}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step title */}
            <div className="rounded-2xl p-6 mb-4" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: '#6366F1' }}
                >
                  {step.stepNumber}
                </span>
                <div>
                  <h2 className="text-lg font-bold" style={{ color: '#1a1a2e' }}>{step.titleZh}</h2>
                  <p className="text-xs" style={{ color: '#888' }}>{step.title}</p>
                </div>
              </div>
              <StepVisual step={step} />
            </div>

            {/* Description + formula */}
            <div className="rounded-2xl p-6" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>{step.description}</p>
              {step.formula && (
                <div className="mt-4 p-3 rounded-xl" style={{ background: '#F8F6F1' }}>
                  <FormulaBlock formula={step.formula} />
                </div>
              )}
              {step.conceptLink && (
                <Link
                  href={`/concepts/${step.conceptLink}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs"
                  style={{ color: '#6366F1' }}
                >
                  查看相关概念 →
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-between mt-6 flex-wrap gap-3">
          <div className="flex gap-2">
            <button
              onClick={reset}
              className="px-4 py-2 rounded-full text-sm border transition-all"
              style={{ borderColor: '#ddd', color: '#888' }}
            >
              重置
            </button>
            <button
              onClick={prev}
              disabled={current === 0}
              className="px-4 py-2 rounded-full text-sm border transition-all disabled:opacity-40"
              style={{ borderColor: '#6366F1', color: '#6366F1' }}
            >
              ← 上一步
            </button>
            <button
              onClick={next}
              disabled={current === total - 1}
              className="px-4 py-2 rounded-full text-sm text-white transition-all disabled:opacity-40"
              style={{ background: '#6366F1' }}
            >
              下一步 →
            </button>
          </div>
          <button
            onClick={() => setAutoPlay(v => !v)}
            className="px-4 py-2 rounded-full text-sm text-white transition-all"
            style={{ background: autoPlay ? '#EF4444' : '#10B981' }}
          >
            {autoPlay ? '⏸ 暂停' : '▶ 自动播放'}
          </button>
        </div>
        <p className="text-xs mt-2" style={{ color: '#bbb' }}>
          ← → 键盘箭头也可导航 · 步骤 {current + 1} / {total}
        </p>
      </div>
    </div>
  );
}
