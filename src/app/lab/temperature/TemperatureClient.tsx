'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { TEMPERATURE_PRESETS, type TokenCandidate } from '@/data/temperature-data';

// ── Sampling calculations ──────────────────────────────────────────────────

function softmax(logits: number[]): number[] {
  const max = Math.max(...logits);
  const exp = logits.map(l => Math.exp(l - max));
  const sum = exp.reduce((a, b) => a + b, 0);
  return exp.map(v => v / sum);
}

interface SampledResult {
  candidates: Array<TokenCandidate & { prob: number; active: boolean }>;
}

function computeDistribution(
  rawCandidates: TokenCandidate[],
  temperature: number,
  topK: number,
  topP: number,
): SampledResult {
  // Apply temperature
  const scaledLogits = rawCandidates.map(c => c.logit / temperature);
  const probs = softmax(scaledLogits);

  // Sort by prob descending
  const indexed = rawCandidates.map((c, i) => ({ ...c, prob: probs[i], origIdx: i }));
  indexed.sort((a, b) => b.prob - a.prob);

  // Top-k filter
  const afterK = indexed.map((d, rank) => ({ ...d, active: rank < topK }));

  // Top-p filter (on already-k-filtered)
  let cumulative = 0;
  const afterP = afterK.map(d => {
    if (!d.active) return d;
    const wasUnder = cumulative < topP;
    cumulative += d.prob;
    return { ...d, active: wasUnder };
  });

  // Re-normalize active probs
  const activeSum = afterP.filter(d => d.active).reduce((s, d) => s + d.prob, 0);
  const finalCandidates = afterP.map(d => ({
    token: d.token,
    logit: d.logit,
    prob: d.active && activeSum > 0 ? d.prob / activeSum : d.prob,
    active: d.active,
  }));

  // Sort back to original order
  finalCandidates.sort((a, b) => {
    const ai = rawCandidates.findIndex(c => c.token === a.token);
    const bi = rawCandidates.findIndex(c => c.token === b.token);
    return ai - bi;
  });

  return { candidates: finalCandidates };
}

function sampleOne(candidates: Array<{ token: string; prob: number; active: boolean }>): string {
  const active = candidates.filter(c => c.active);
  const total = active.reduce((s, c) => s + c.prob, 0);
  let r = Math.random() * total;
  for (const c of active) {
    r -= c.prob;
    if (r <= 0) return c.token;
  }
  return active[active.length - 1]?.token ?? '';
}

// ── D3 bar chart ───────────────────────────────────────────────────────────
function BarChart({
  candidates,
  sampledToken,
}: {
  candidates: Array<{ token: string; prob: number; active: boolean }>;
  sampledToken: string | null;
}) {
  const maxProb = Math.max(...candidates.map(c => c.prob), 0.01);
  const BAR_H = 200;

  return (
    <div style={{ overflowX: 'auto' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 4,
          height: BAR_H + 50,
          padding: '0 8px',
          minWidth: candidates.length * 46,
        }}
      >
        {candidates.map(c => {
          const h = Math.round((c.prob / maxProb) * BAR_H);
          const isSampled = c.token === sampledToken;
          const color = isSampled
            ? '#F59E0B'
            : c.active
            ? `rgba(99,102,241,${0.3 + c.prob * 0.7})`
            : 'rgba(180,180,180,0.4)';
          return (
            <div key={c.token} className="flex flex-col items-center" style={{ minWidth: 42 }}>
              <span style={{ fontSize: 9, color: '#888', fontFamily: 'monospace', marginBottom: 2 }}>
                {(c.prob * 100).toFixed(1)}%
              </span>
              <motion.div
                animate={{ height: h }}
                transition={{ duration: 0.35, type: 'spring', stiffness: 200, damping: 20 }}
                style={{
                  width: 36,
                  background: color,
                  borderRadius: '4px 4px 0 0',
                  border: isSampled ? '2px solid #F59E0B' : c.active ? 'none' : '1px dashed #ccc',
                }}
              />
              <span
                style={{
                  fontSize: 10,
                  fontFamily: 'monospace',
                  color: isSampled ? '#F59E0B' : c.active ? '#4a4a5a' : '#bbb',
                  fontWeight: isSampled ? 'bold' : 'normal',
                  marginTop: 2,
                  textAlign: 'center',
                  wordBreak: 'break-all',
                  maxWidth: 42,
                }}
              >
                {c.token}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Slider ─────────────────────────────────────────────────────────────────
function Slider({
  label, value, min, max, step, onChange, hint,
}: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; hint?: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold" style={{ color: '#1a1a2e' }}>{label}</label>
        <span
          className="text-sm font-mono px-2 py-0.5 rounded"
          style={{ background: 'rgba(99,102,241,0.1)', color: '#6366F1' }}
        >
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-indigo-500"
      />
      <div className="flex justify-between text-xs" style={{ color: '#bbb' }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
      {hint && <p className="text-xs" style={{ color: '#888' }}>{hint}</p>}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────
export default function TemperatureClient() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [temperature, setTemperature] = useState(1.0);
  const [topK, setTopK] = useState(20);
  const [topP, setTopP] = useState(1.0);
  const [sampledToken, setSampledToken] = useState<string | null>(null);
  const [sampledHistory, setSampledHistory] = useState<string[]>([]);

  const preset = TEMPERATURE_PRESETS[presetIdx];

  const { candidates } = computeDistribution(
    preset.nextTokenCandidates, temperature, topK, topP
  );

  const handleSampleOne = useCallback(() => {
    const tok = sampleOne(candidates);
    setSampledToken(tok);
    setSampledHistory(prev => [tok, ...prev.slice(0, 9)]);
  }, [candidates]);

  const handleSampleTen = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < 10; i++) {
      results.push(sampleOne(candidates));
    }
    setSampledHistory(results);
    setSampledToken(results[0] ?? null);
  }, [candidates]);

  // Reset sampled token when params change
  const prevParams = useRef({ presetIdx, temperature, topK, topP });
  useEffect(() => {
    if (
      prevParams.current.presetIdx !== presetIdx ||
      prevParams.current.temperature !== temperature ||
      prevParams.current.topK !== topK ||
      prevParams.current.topP !== topP
    ) {
      setSampledToken(null);
      prevParams.current = { presetIdx, temperature, topK, topP };
    }
  }, [presetIdx, temperature, topK, topP]);

  const activeCount = candidates.filter(c => c.active).length;
  const entropy = -candidates
    .filter(c => c.active && c.prob > 0)
    .reduce((s, c) => s + c.prob * Math.log2(c.prob), 0);

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div style={{ background: '#1a1a2e' }} className="px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/lab" className="text-sm mb-3 block" style={{ color: 'rgba(255,255,255,0.5)' }}>
            ← 返回实验室
          </Link>
          <h1 className="text-2xl font-bold text-white">Temperature 采样实验</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }} className="text-sm mt-1">
            调节 Temperature、Top-p、Top-k，观察概率分布的变化
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Prompt selector */}
        <div className="flex gap-2 flex-wrap mb-6">
          {TEMPERATURE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => { setPresetIdx(i); setSampledToken(null); setSampledHistory([]); }}
              className="px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: i === presetIdx ? '#6366F1' : '#fff',
                color: i === presetIdx ? '#fff' : '#4a4a5a',
                border: `1px solid ${i === presetIdx ? '#6366F1' : '#ddd'}`,
              }}
            >
              &quot;{p.prompt}&quot;
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bar chart */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl p-6" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold" style={{ color: '#1a1a2e' }}>
                  下一 Token 概率分布
                </h2>
                <div className="flex gap-3 text-xs">
                  <span style={{ color: '#888' }}>活跃候选: <b style={{ color: '#6366F1' }}>{activeCount}</b></span>
                  <span style={{ color: '#888' }}>熵: <b style={{ color: '#6366F1' }}>{entropy.toFixed(2)} bits</b></span>
                </div>
              </div>
              <p className="text-xs mb-3" style={{ color: '#888' }}>
                灰色柱 = 被 top-k/top-p 截断；<span style={{ color: '#F59E0B' }}>橙色</span> = 当前采样结果
              </p>
              <BarChart candidates={candidates} sampledToken={sampledToken} />

              {/* Sampling buttons */}
              <div className="flex gap-3 mt-4 flex-wrap">
                <button
                  onClick={handleSampleOne}
                  className="px-4 py-2 rounded-full text-sm text-white"
                  style={{ background: '#6366F1' }}
                >
                  采样一次
                </button>
                <button
                  onClick={handleSampleTen}
                  className="px-4 py-2 rounded-full text-sm"
                  style={{ background: 'rgba(99,102,241,0.1)', color: '#6366F1' }}
                >
                  连续采样 10 次
                </button>
              </div>

              {/* Sampled history */}
              <AnimatePresence>
                {sampledHistory.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 p-3 rounded-xl flex flex-wrap gap-2"
                    style={{ background: '#F8F6F1' }}
                  >
                    <span className="text-xs w-full" style={{ color: '#888' }}>采样历史：</span>
                    {sampledHistory.map((tok, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded text-xs font-mono"
                        style={{
                          background: i === 0 ? '#F59E0B' : 'rgba(99,102,241,0.12)',
                          color: i === 0 ? '#fff' : '#6366F1',
                        }}
                      >
                        {tok}
                      </span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <div className="rounded-2xl p-5" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 className="font-semibold mb-4" style={{ color: '#1a1a2e' }}>参数控制</h3>
              <div className="space-y-5">
                <Slider
                  label="Temperature"
                  value={temperature}
                  min={0.1} max={2.0} step={0.1}
                  onChange={setTemperature}
                  hint="越高越随机，越低越确定"
                />
                <Slider
                  label="Top-k"
                  value={topK}
                  min={1} max={20} step={1}
                  onChange={setTopK}
                  hint={`只从前 ${topK} 个候选中采样`}
                />
                <Slider
                  label="Top-p (nucleus)"
                  value={topP}
                  min={0.1} max={1.0} step={0.05}
                  onChange={setTopP}
                  hint={`保留累积概率 ≥ ${topP} 的最小集合`}
                />
              </div>
            </div>

            {/* Explanation cards */}
            <div className="space-y-3">
              {[
                {
                  label: 'Temperature',
                  color: '#6366F1',
                  text: temperature < 0.5
                    ? '🔒 极低温度：几乎总是选最高概率词，输出高度可预测'
                    : temperature > 1.5
                    ? '🎲 高温度：分布趋于均匀，输出多样但可能不连贯'
                    : '⚖️ 适中温度：平衡创意与连贯性',
                },
                {
                  label: 'Top-k',
                  color: '#10B981',
                  text: `将候选限制在概率最高的 ${topK} 个词中，消除长尾低概率词的干扰`,
                },
                {
                  label: 'Top-p',
                  color: '#F59E0B',
                  text: topP >= 1.0
                    ? '未截断：考虑所有候选词'
                    : `动态截断：保留累积概率达 ${(topP * 100).toFixed(0)}% 的最小候选集（当前 ${activeCount} 个词）`,
                },
              ].map(card => (
                <div
                  key={card.label}
                  className="rounded-xl p-4"
                  style={{ background: `${card.color}10`, borderLeft: `3px solid ${card.color}` }}
                >
                  <p className="text-xs font-semibold mb-1" style={{ color: card.color }}>{card.label}</p>
                  <p className="text-xs" style={{ color: '#4a4a5a' }}>{card.text}</p>
                </div>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-col gap-2">
              <Link href="/concepts/temperature" className="text-xs" style={{ color: '#6366F1' }}>
                → 概念：Temperature
              </Link>
              <Link href="/concepts/softmax" className="text-xs" style={{ color: '#6366F1' }}>
                → 概念：Softmax 函数
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
