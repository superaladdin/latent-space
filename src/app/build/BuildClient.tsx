'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  COMPONENTS,
  CHALLENGES,
  validateOrder,
  scoreAgainstChallenge,
  type BuildComponent,
} from '@/data/transformer-components';

// ── Component card (palette) ───────────────────────────────────────────────
function PaletteCard({
  component,
  onAdd,
}: {
  component: BuildComponent;
  onAdd: (c: BuildComponent) => void;
}) {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('componentId', component.id);
  };
  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onAdd(component)}
      className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-grab active:cursor-grabbing select-none transition-transform hover:scale-[1.02] active:scale-[0.97]"
      style={{
        background: `${component.color}18`,
        border: `1px solid ${component.color}40`,
      }}
    >
      <span className="text-lg" style={{ minWidth: 28 }}>{component.icon}</span>
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-tight" style={{ color: component.color }}>
          {component.nameZh}
        </p>
        <p className="text-xs leading-tight truncate" style={{ color: '#888' }}>
          {component.description}
        </p>
      </div>
    </div>
  );
}

// ── Canvas component block ─────────────────────────────────────────────────
interface CanvasBlock extends BuildComponent {
  uid: string;
}

function CanvasBlockCard({
  block,
  index,
  onRemove,
  animated,
}: {
  block: CanvasBlock;
  index: number;
  onRemove: () => void;
  animated: boolean;
}) {
  const pulseStyle = animated
    ? { boxShadow: `0 0 0 3px ${block.color}60`, animation: 'pulse 1s infinite alternate' }
    : {};
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, scale: 0.8 }}
      className="flex items-center gap-3 px-4 py-3 rounded-xl"
      style={{
        background: `${block.color}15`,
        border: `2px solid ${block.color}`,
        ...pulseStyle,
      }}
    >
      <span className="text-base font-mono w-5 text-center" style={{ color: '#999' }}>
        {index + 1}
      </span>
      <span className="text-xl">{block.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold" style={{ color: block.color }}>{block.nameZh}</p>
        <p className="text-xs" style={{ color: '#888' }}>{block.name}</p>
      </div>
      {animated && (
        <motion.div
          className="w-5 h-5 rounded-full"
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          style={{ background: block.color, opacity: 0.7 }}
        />
      )}
      <button
        onClick={onRemove}
        className="w-6 h-6 rounded-full flex items-center justify-center text-xs hover:opacity-80"
        style={{ background: '#eee', color: '#888' }}
      >
        ×
      </button>
    </motion.div>
  );
}

// ── Category labels ────────────────────────────────────────────────────────
const CATEGORY_LABELS: Record<string, string> = {
  input: '输入层',
  attention: '注意力层',
  processing: '处理层',
  output: '输出层',
  special: '特殊标记',
};

// ── Main component ─────────────────────────────────────────────────────────
export default function BuildClient() {
  const [canvas, setCanvas] = useState<CanvasBlock[]>([]);
  const [challengeIdx, setChallengeIdx] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [animStep, setAnimStep] = useState(-1);
  const [completed, setCompleted] = useState(false);
  const uidRef = useRef(0);

  const makeBlock = useCallback((c: BuildComponent): CanvasBlock => ({
    ...c,
    uid: `${c.id}-${uidRef.current++}`,
  }), []);

  const addToCanvas = useCallback((c: BuildComponent) => {
    setCanvas(prev => [...prev, makeBlock(c)]);
    setCompleted(false);
    setRunning(false);
    setAnimStep(-1);
  }, [makeBlock]);

  const removeFromCanvas = useCallback((uid: string) => {
    setCanvas(prev => prev.filter(b => b.uid !== uid));
    setCompleted(false);
    setRunning(false);
    setAnimStep(-1);
  }, []);

  const clearCanvas = () => {
    setCanvas([]);
    setRunning(false);
    setAnimStep(-1);
    setCompleted(false);
  };

  // Load challenge preset
  const loadChallenge = (idx: number) => {
    setChallengeIdx(idx);
    const ch = CHALLENGES[idx];
    const blocks = ch.targetOrder.map(id => {
      const comp = COMPONENTS.find(c => c.id === id)!;
      return makeBlock(comp);
    });
    setCanvas(blocks);
    setRunning(false);
    setAnimStep(-1);
    setCompleted(false);
  };

  // Drag and drop
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('componentId');
    const comp = COMPONENTS.find(c => c.id === id);
    if (comp) addToCanvas(comp);
  }, [addToCanvas]);

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  // Reorder via drag within canvas (simplified: move to end on drag)
  const handleCanvasDragStart = (e: React.DragEvent, uid: string) => {
    e.dataTransfer.setData('canvasUid', uid);
  };

  const handleCanvasDrop = (e: React.DragEvent, targetUid: string) => {
    const srcUid = e.dataTransfer.getData('canvasUid');
    if (!srcUid || srcUid === targetUid) return;
    setCanvas(prev => {
      const srcIdx = prev.findIndex(b => b.uid === srcUid);
      const tgtIdx = prev.findIndex(b => b.uid === targetUid);
      if (srcIdx === -1 || tgtIdx === -1) return prev;
      const next = [...prev];
      const [removed] = next.splice(srcIdx, 1);
      next.splice(tgtIdx, 0, removed);
      return next;
    });
  };

  // Validation
  const canvasIds = canvas.map(b => b.id);
  const validationError = validateOrder(canvasIds);

  // Score against current challenge
  const score = challengeIdx !== null
    ? scoreAgainstChallenge(canvasIds, CHALLENGES[challengeIdx])
    : null;

  // Run animation
  const handleRun = () => {
    if (validationError || canvas.length === 0) return;
    setRunning(true);
    setAnimStep(0);
    setCompleted(false);
  };

  useEffect(() => {
    if (!running || animStep === -1) return;
    if (animStep >= canvas.length) {
      setRunning(false);
      setCompleted(true);
      setAnimStep(-1);
      return;
    }
    const t = setTimeout(() => setAnimStep(s => s + 1), 600);
    return () => clearTimeout(t);
  }, [running, animStep, canvas.length]);

  // Group components by category for palette
  const categories = ['input', 'attention', 'processing', 'output', 'special'] as const;

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div style={{ background: '#1a1a2e' }} className="px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="text-sm mb-3 block" style={{ color: 'rgba(255,255,255,0.5)' }}>
            ← 返回首页
          </Link>
          <h1 className="text-2xl font-bold text-white">Build-a-Transformer</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }} className="text-sm mt-1">
            拖拽组件，拼出属于你的 Transformer 架构
          </p>
          {/* Challenge buttons */}
          <div className="flex gap-3 mt-4 flex-wrap">
            {CHALLENGES.map((ch, i) => (
              <button
                key={ch.id}
                onClick={() => loadChallenge(i)}
                className="px-4 py-2 rounded-full text-sm transition-all"
                style={{
                  background: challengeIdx === i ? '#6366F1' : 'rgba(255,255,255,0.1)',
                  color: challengeIdx === i ? '#fff' : 'rgba(255,255,255,0.7)',
                  border: `1px solid ${challengeIdx === i ? '#6366F1' : 'rgba(255,255,255,0.2)'}`,
                }}
              >
                挑战：{ch.nameZh}
              </button>
            ))}
            <button
              onClick={clearCanvas}
              className="px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: 'transparent',
                color: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              自由搭建
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Palette */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl p-4 sticky top-20" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h2 className="font-bold mb-3" style={{ color: '#1a1a2e' }}>组件面板</h2>
              <p className="text-xs mb-4" style={{ color: '#888' }}>点击或拖拽添加到画布</p>
              <div className="space-y-4">
                {categories.map(cat => {
                  const catComponents = COMPONENTS.filter(c => c.category === cat);
                  if (catComponents.length === 0) return null;
                  return (
                    <div key={cat}>
                      <p className="text-xs font-semibold mb-2" style={{ color: '#999' }}>
                        {CATEGORY_LABELS[cat]}
                      </p>
                      <div className="space-y-2">
                        {catComponents.map(comp => (
                          <PaletteCard key={comp.id} component={comp} onAdd={addToCanvas} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="lg:col-span-6">
            <div
              className="rounded-2xl p-4 min-h-96"
              style={{
                background: '#fff',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '2px dashed #e5e7eb',
              }}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold" style={{ color: '#1a1a2e' }}>拼装画布</h2>
                <div className="flex gap-2">
                  {canvas.length > 0 && !running && (
                    <button
                      onClick={handleRun}
                      disabled={!!validationError}
                      className="px-4 py-1.5 rounded-full text-sm text-white disabled:opacity-40"
                      style={{ background: '#10B981' }}
                    >
                      ▶ 运行
                    </button>
                  )}
                  {canvas.length > 0 && (
                    <button
                      onClick={clearCanvas}
                      className="px-3 py-1.5 rounded-full text-sm"
                      style={{ background: '#f3f4f6', color: '#888' }}
                    >
                      清空
                    </button>
                  )}
                </div>
              </div>

              {canvas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <p className="text-4xl mb-3">🧩</p>
                  <p style={{ color: '#bbb' }}>从左侧面板拖入或点击组件开始搭建</p>
                  <p className="text-xs mt-2" style={{ color: '#ddd' }}>或选择上方的挑战模式</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {/* Top connector */}
                  <div className="flex justify-center">
                    <div className="w-1 h-6 rounded" style={{ background: '#e5e7eb' }} />
                  </div>
                  {/* Input node */}
                  <div className="flex justify-center">
                    <div
                      className="px-4 py-1 rounded-full text-xs font-medium"
                      style={{ background: '#F8F6F1', color: '#888', border: '1px solid #ddd' }}
                    >
                      输入 Token 序列
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-1 h-4 rounded" style={{ background: '#e5e7eb' }} />
                  </div>

                  <AnimatePresence>
                    {canvas.map((block, i) => (
                      <React.Fragment key={block.uid}>
                        <div
                          draggable
                          onDragStart={e => handleCanvasDragStart(e, block.uid)}
                          onDrop={e => { e.stopPropagation(); handleCanvasDrop(e, block.uid); }}
                          onDragOver={e => e.preventDefault()}
                        >
                          <CanvasBlockCard
                            block={block}
                            index={i}
                            onRemove={() => removeFromCanvas(block.uid)}
                            animated={running && animStep === i}
                          />
                        </div>
                        {/* Connector */}
                        {i < canvas.length - 1 && (
                          <div className="flex justify-center">
                            <div
                              className="w-1 h-4 rounded transition-colors"
                              style={{ background: validationError ? '#EF4444' : '#e5e7eb' }}
                            />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </AnimatePresence>

                  {/* Bottom */}
                  <div className="flex justify-center">
                    <div className="w-1 h-4 rounded" style={{ background: '#e5e7eb' }} />
                  </div>
                  <div className="flex justify-center">
                    <div
                      className="px-4 py-1 rounded-full text-xs font-medium"
                      style={{ background: '#F8F6F1', color: '#888', border: '1px solid #ddd' }}
                    >
                      输出
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Info panel */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl p-4 space-y-4" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h2 className="font-bold" style={{ color: '#1a1a2e' }}>信息面板</h2>

              {/* Validation */}
              <AnimatePresence mode="wait">
                {validationError ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-xl"
                    style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}
                  >
                    <p className="text-sm font-semibold" style={{ color: '#EF4444' }}>
                      ⚠ {validationError.message}
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#888' }}>
                      {validationError.detail}
                    </p>
                  </motion.div>
                ) : canvas.length > 0 ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-xl"
                    style={{ background: '#F0FDF4', border: '1px solid #BBF7D0' }}
                  >
                    <p className="text-sm font-semibold" style={{ color: '#10B981' }}>
                      ✓ 结构合法
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#888' }}>
                      点击"运行"查看数据流动画
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {/* Score */}
              {challengeIdx !== null && score !== null && canvas.length > 0 && (
                <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#6366F1' }}>
                    挑战完成度
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full" style={{ background: '#e5e7eb' }}>
                      <motion.div
                        animate={{ width: `${score}%` }}
                        className="h-full rounded-full"
                        style={{ background: score === 100 ? '#10B981' : '#6366F1' }}
                      />
                    </div>
                    <span className="text-sm font-bold" style={{ color: score === 100 ? '#10B981' : '#6366F1' }}>
                      {score}%
                    </span>
                  </div>
                  {score === 100 && (
                    <p className="text-xs mt-1" style={{ color: '#10B981' }}>
                      🎉 完美！架构与标准 {CHALLENGES[challengeIdx].nameZh} 完全一致！
                    </p>
                  )}
                  <p className="text-xs mt-2" style={{ color: '#888' }}>
                    <b>提示：</b>{CHALLENGES[challengeIdx].hint}
                  </p>
                </div>
              )}

              {/* Completed animation message */}
              <AnimatePresence>
                {completed && !validationError && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-xl text-center"
                    style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid #10B981' }}
                  >
                    <p className="text-2xl mb-1">🎊</p>
                    <p className="text-sm font-bold" style={{ color: '#10B981' }}>
                      数据流动画完成！
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#888' }}>
                      数据已成功流经所有组件
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Current architecture description */}
              {canvas.length > 0 && (
                <div>
                  <p className="text-xs font-semibold mb-2" style={{ color: '#888' }}>当前架构（{canvas.length} 层）</p>
                  <div className="space-y-1">
                    {canvas.map((b, i) => (
                      <div key={b.uid} className="flex items-center gap-2 text-xs">
                        <span style={{ color: '#bbb', fontFamily: 'monospace' }}>{i + 1}.</span>
                        <span style={{ color: b.color }}>{b.icon}</span>
                        <span style={{ color: '#4a4a5a' }}>{b.nameZh}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Component count */}
              {canvas.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-3xl mb-2">🏗</p>
                  <p className="text-sm" style={{ color: '#bbb' }}>画布为空</p>
                </div>
              )}
            </div>

            {/* Links */}
            <div className="mt-4 space-y-2">
              <Link href="/lab/transformer" className="text-xs block" style={{ color: '#6366F1' }}>
                → 实验：Transformer 逐步模拟器
              </Link>
              <Link href="/concepts/transformer-block" className="text-xs block" style={{ color: '#6366F1' }}>
                → 概念：Transformer Block
              </Link>
              <Link href="/papers/transformer" className="text-xs block" style={{ color: '#6366F1' }}>
                → 论文：Attention Is All You Need
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
