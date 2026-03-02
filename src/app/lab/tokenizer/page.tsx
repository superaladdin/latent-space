'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { tokenize, getSteps, PRESET_EXPERIMENTS, type Token, type BPEStep } from '@/lib/tokenizer';

// ── Main component ────────────────────────────────────────────────────────────
export default function TokenizerPage() {
  const [text, setText] = useState('Hello, world! The quick brown fox jumps over the lazy dog.');
  const [tokens, setTokens] = useState<Token[]>([]);
  const [steps, setSteps] = useState<BPEStep[]>([]);
  const [animMode, setAnimMode] = useState(false);
  const [animStep, setAnimStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [compareTexts, setCompareTexts] = useState<string[] | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Tokenize on text change
  useEffect(() => {
    const toks = tokenize(text);
    setTokens(toks);
    const bpeSteps = getSteps(text);
    setSteps(bpeSteps);
    setAnimStep(0);
    setPlaying(false);
  }, [text]);

  // Animation playback
  useEffect(() => {
    if (playing && animMode) {
      intervalRef.current = setInterval(() => {
        setAnimStep(prev => {
          if (prev >= steps.length - 1) {
            setPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 600);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing, animMode, steps.length]);

  const loadPreset = useCallback((id: string) => {
    const exp = PRESET_EXPERIMENTS.find(e => e.id === id);
    if (!exp) return;
    setActivePreset(id);
    setText(exp.texts[0]);
    setAnimMode(false);
    setCompareTexts(exp.texts.length > 1 ? exp.texts : null);
  }, []);

  // Current BPE step tokens for animation
  const animTokens: string[] = useMemo(() => {
    if (!animMode || steps.length === 0) return [];
    if (animStep === 0) return [...text]; // char-level start
    return steps[animStep - 1]?.currentTokens ?? [];
  }, [animMode, animStep, steps, text]);

  const compareTokens = useMemo(() => {
    if (!compareTexts || compareTexts.length < 2) return null;
    return compareTexts.map(t => tokenize(t));
  }, [compareTexts]);

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <Link href="/lab" className="text-xs hover:opacity-70" style={{ color: '#4a4a5a' }}>← 实验室</Link>
          <span style={{ color: '#E5E1D8' }}>/</span>
          <span className="text-xs" style={{ color: '#3B82F6' }}>Tokenizer 拆解器</span>
        </div>
        <h1 className="text-3xl font-bold mb-1" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
          Tokenizer 拆解器
        </h1>
        <p className="text-sm mb-6" style={{ color: '#4a4a5a' }}>
          前端 BPE 算法实现 · 实时分词 · 逐步动画 · 6 组对比实验
        </p>

        {/* Preset experiments */}
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2" style={{ color: '#4a4a5a' }}>预设对比实验</p>
          <div className="flex flex-wrap gap-2">
            {PRESET_EXPERIMENTS.map(exp => (
              <button
                key={exp.id}
                onClick={() => loadPreset(exp.id)}
                className="text-xs px-3 py-1.5 rounded-full transition-all"
                style={{
                  backgroundColor: activePreset === exp.id ? '#3B82F6' : '#fff',
                  color: activePreset === exp.id ? '#fff' : '#4a4a5a',
                  border: `1px solid ${activePreset === exp.id ? '#3B82F6' : '#E5E1D8'}`,
                }}
              >
                {exp.label}
              </button>
            ))}
          </div>
          {/* Preset explanation */}
          <AnimatePresence>
            {activePreset && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 p-3 rounded-xl text-xs"
                style={{ backgroundColor: '#3B82F610', border: '1px solid #3B82F620', color: '#4a4a5a' }}
              >
                {PRESET_EXPERIMENTS.find(e => e.id === activePreset)?.description}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Text input */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold" style={{ color: '#4a4a5a' }}>输入文本</p>
            <button
              onClick={() => { setText(''); setActivePreset(null); setCompareTexts(null); }}
              className="text-xs hover:opacity-70"
              style={{ color: '#4a4a5a' }}
            >
              清空
            </button>
          </div>
          <textarea
            value={text}
            onChange={e => { setText(e.target.value); setActivePreset(null); setCompareTexts(null); }}
            rows={3}
            className="w-full px-4 py-3 rounded-2xl text-sm outline-none resize-none"
            style={{
              backgroundColor: '#fff',
              border: '1px solid #E5E1D8',
              color: '#1a1a2e',
              fontFamily: 'var(--font-jetbrains-mono)',
            }}
            placeholder="在此输入任意文本…"
          />
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Token 数量', value: tokens.length, color: '#3B82F6' },
            { label: '字符数', value: text.length, color: '#6366F1' },
            {
              label: 'Token/字符',
              value: text.length > 0 ? (tokens.length / text.length).toFixed(2) : '—',
              color: '#10B981',
            },
          ].map(stat => (
            <div key={stat.label} className="rounded-2xl p-4 text-center" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
              <p className="text-2xl font-bold" style={{ color: stat.color, fontFamily: 'var(--font-jetbrains-mono)' }}>
                {stat.value}
              </p>
              <p className="text-xs mt-1" style={{ color: '#4a4a5a' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Comparison view (for presets with 2 texts) */}
        {compareTexts && compareTokens && (
          <div className="mb-5 grid grid-cols-2 gap-4">
            {compareTexts.map((ct, ci) => (
              <div key={ci} className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}>
                <p
                  className="text-sm font-mono mb-3 font-bold"
                  style={{ color: '#1a1a2e', fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  "{ct}"
                </p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {compareTokens[ci].map((tok, ti) => (
                    <span
                      key={ti}
                      className="px-2 py-0.5 rounded text-xs font-mono"
                      style={{
                        backgroundColor: `${tok.color}20`,
                        color: tok.color,
                        border: `1px solid ${tok.color}40`,
                        fontFamily: 'var(--font-jetbrains-mono)',
                      }}
                    >
                      {tok.text === ' ' ? '·' : tok.text}
                    </span>
                  ))}
                </div>
                <p className="text-xs" style={{ color: '#4a4a5a' }}>
                  {compareTokens[ci].length} tokens
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tokenization result */}
        {!animMode && tokens.length > 0 && (
          <motion.div
            className="mb-5 rounded-2xl p-5"
            style={{ backgroundColor: '#fff', border: '1px solid #E5E1D8' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold" style={{ color: '#1a1a2e' }}>分词结果</p>
              <button
                onClick={() => { setAnimMode(true); setAnimStep(0); setPlaying(false); }}
                className="text-xs px-3 py-1 rounded-full transition-all"
                style={{ backgroundColor: '#3B82F615', color: '#3B82F6', border: '1px solid #3B82F630' }}
              >
                ▶ 显示 BPE 过程
              </button>
            </div>

            {/* Highlighted text display */}
            <div
              className="flex flex-wrap gap-1 mb-4 p-3 rounded-xl"
              style={{ backgroundColor: '#F8F6F1', fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              {tokens.map((tok, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="px-1.5 py-0.5 rounded text-sm"
                  style={{
                    backgroundColor: `${tok.color}20`,
                    color: tok.color,
                    border: `1px solid ${tok.color}40`,
                  }}
                  title={`ID: ${tok.id}`}
                >
                  {tok.text === ' ' ? '·' : tok.text === '\n' ? '↵' : tok.text}
                </motion.span>
              ))}
            </div>

            {/* Token table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ borderBottom: '1px solid #E5E1D8' }}>
                    {['#', 'Token', 'ID', '字符数'].map(h => (
                      <th key={h} className="text-left pb-2 pr-4" style={{ color: '#4a4a5a' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokens.map((tok, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #F8F6F1' }}>
                      <td className="py-1 pr-4" style={{ color: '#9CA3AF' }}>{i}</td>
                      <td className="py-1 pr-4">
                        <span
                          className="px-2 py-0.5 rounded font-mono"
                          style={{ backgroundColor: `${tok.color}15`, color: tok.color }}
                        >
                          {tok.text === ' ' ? '·' : tok.text === '\n' ? '↵' : tok.text}
                        </span>
                      </td>
                      <td className="py-1 pr-4 font-mono" style={{ color: '#4a4a5a' }}>{tok.id}</td>
                      <td className="py-1" style={{ color: '#4a4a5a' }}>{[...tok.text].length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Animation mode */}
        {animMode && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 rounded-2xl p-5"
            style={{ backgroundColor: '#fff', border: '1px solid #3B82F630' }}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-semibold" style={{ color: '#1a1a2e' }}>
                BPE 合并过程 — 步骤 {animStep} / {steps.length}
              </p>
              <button
                onClick={() => { setAnimMode(false); setPlaying(false); }}
                className="text-xs px-3 py-1 rounded-full"
                style={{ backgroundColor: '#F3F4F6', color: '#4a4a5a' }}
              >
                退出动画
              </button>
            </div>

            {/* Current merge info */}
            {animStep > 0 && steps[animStep - 1] && (
              <div className="mb-3 p-3 rounded-xl text-xs" style={{ backgroundColor: '#3B82F610', border: '1px solid #3B82F620' }}>
                <span style={{ color: '#4a4a5a' }}>合并 </span>
                <code style={{ color: '#EF4444' }}>"{steps[animStep - 1].merged[0]}"</code>
                <span style={{ color: '#4a4a5a' }}> + </span>
                <code style={{ color: '#10B981' }}>"{steps[animStep - 1].merged[1]}"</code>
                <span style={{ color: '#4a4a5a' }}> → </span>
                <code style={{ color: '#3B82F6', fontWeight: 700 }}>"{steps[animStep - 1].result}"</code>
              </div>
            )}

            {/* Current tokens */}
            <div
              className="flex flex-wrap gap-1 mb-4 p-3 rounded-xl min-h-16"
              style={{ backgroundColor: '#F8F6F1', fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              <AnimatePresence mode="popLayout">
                {(animStep === 0 ? [...text] : animTokens).map((tok, i) => (
                  <motion.span
                    key={`${tok}-${i}`}
                    layout
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="px-1.5 py-0.5 rounded text-sm"
                    style={{
                      backgroundColor: `${TOKEN_COLORS[i % TOKEN_COLORS.length]}20`,
                      color: TOKEN_COLORS[i % TOKEN_COLORS.length],
                      border: `1px solid ${TOKEN_COLORS[i % TOKEN_COLORS.length]}40`,
                    }}
                  >
                    {tok === ' ' ? '·' : tok}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            {/* Token count */}
            <p className="text-xs mb-4" style={{ color: '#4a4a5a' }}>
              当前 {animStep === 0 ? [...text].length : animTokens.length} 个 token
              {animStep === 0 && <span style={{ color: '#9CA3AF' }}>（字符级初始状态）</span>}
            </p>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setAnimStep(0)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium"
                style={{ backgroundColor: '#F3F4F6', color: '#4a4a5a' }}
                disabled={animStep === 0}
              >
                ⏮ 重置
              </button>
              <button
                onClick={() => setAnimStep(s => Math.max(0, s - 1))}
                className="px-3 py-1.5 rounded-xl text-xs font-medium"
                style={{ backgroundColor: '#F3F4F6', color: '#4a4a5a' }}
                disabled={animStep === 0}
              >
                ← 上一步
              </button>
              <button
                onClick={() => setPlaying(p => !p)}
                className="flex-1 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all"
                style={{ backgroundColor: '#3B82F6', color: '#fff' }}
                disabled={animStep >= steps.length}
              >
                {playing ? '⏸ 暂停' : '▶ 播放'}
              </button>
              <button
                onClick={() => setAnimStep(s => Math.min(steps.length, s + 1))}
                className="px-3 py-1.5 rounded-xl text-xs font-medium"
                style={{ backgroundColor: '#F3F4F6', color: '#4a4a5a' }}
                disabled={animStep >= steps.length}
              >
                下一步 →
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-1.5 rounded-full" style={{ backgroundColor: '#E5E1D8' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${steps.length > 0 ? (animStep / steps.length) * 100 : 0}%`, backgroundColor: '#3B82F6' }}
              />
            </div>
          </motion.div>
        )}

        {/* Bottom explanation */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: '为什么不按词分词？',
              body: '词表会无限大（专有名词、新词、拼写错误），且无法处理训练数据中未见过的词（OOV 问题）。',
            },
            {
              title: '为什么不按字符分词？',
              body: '序列变得极长，注意力计算成本是序列长度的平方，且模型很难从单字符学习词义。',
            },
            {
              title: '子词（SubWord）的优势',
              body: 'BPE 在字符和词之间取得平衡：常见词是完整 token，罕见词被拆成已知子词，词表大小可控（3-5 万）。',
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
            { href: '/concepts/tokenization', label: '→ 分词概念详解' },
            { href: '/concepts/bpe', label: '→ 字节对编码详解' },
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

// Reuse token colors from tokenizer lib
const TOKEN_COLORS = [
  '#6366F1', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6',
  '#EC4899', '#14B8A6', '#F97316', '#84CC16', '#06B6D4', '#A855F7',
  '#F43F5E', '#22C55E', '#FB923C', '#38BDF8',
];
