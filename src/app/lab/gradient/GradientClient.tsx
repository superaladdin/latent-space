'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { LOSS_FUNCTIONS, type LossFunction } from '@/data/gradient-functions';

// ── Types ──────────────────────────────────────────────────────────────────

type OptimizerType = 'SGD' | 'Momentum' | 'Adam';

interface OptimizerState {
  x: number;
  y: number;
  // Momentum
  vx: number;
  vy: number;
  // Adam
  mx: number; my: number;
  vax: number; vay: number;
  t: number;
}

interface TrailPoint { x: number; y: number; loss: number }

interface RunnerState {
  opt: OptimizerState;
  trail: TrailPoint[];
  running: boolean;
  step: number;
  converged: boolean;
}

// ── Optimizer step ─────────────────────────────────────────────────────────

const ADAM_BETA1 = 0.9;
const ADAM_BETA2 = 0.999;
const ADAM_EPS = 1e-8;

function optimizerStep(
  state: OptimizerState,
  fn: LossFunction,
  lr: number,
  optType: OptimizerType,
  momentum: number,
): OptimizerState {
  const gx = fn.gradX(state.x, state.y);
  const gy = fn.gradY(state.x, state.y);

  if (optType === 'SGD') {
    return { ...state, x: state.x - lr * gx, y: state.y - lr * gy };
  }

  if (optType === 'Momentum') {
    const vx = momentum * state.vx + gx;
    const vy = momentum * state.vy + gy;
    return { ...state, x: state.x - lr * vx, y: state.y - lr * vy, vx, vy };
  }

  // Adam
  const t = state.t + 1;
  const mx = ADAM_BETA1 * state.mx + (1 - ADAM_BETA1) * gx;
  const my = ADAM_BETA1 * state.my + (1 - ADAM_BETA1) * gy;
  const vax = ADAM_BETA2 * state.vax + (1 - ADAM_BETA2) * gx * gx;
  const vay = ADAM_BETA2 * state.vay + (1 - ADAM_BETA2) * gy * gy;
  const mxHat = mx / (1 - ADAM_BETA1 ** t);
  const myHat = my / (1 - ADAM_BETA1 ** t);
  const vaxHat = vax / (1 - ADAM_BETA2 ** t);
  const vayHat = vay / (1 - ADAM_BETA2 ** t);
  const x = state.x - lr * mxHat / (Math.sqrt(vaxHat) + ADAM_EPS);
  const y = state.y - lr * myHat / (Math.sqrt(vayHat) + ADAM_EPS);
  return { ...state, x, y, mx, my, vax, vay, t };
}

// ── Canvas contour drawing ─────────────────────────────────────────────────

const CONTOUR_LEVELS = 20;

function drawContour(
  ctx: CanvasRenderingContext2D,
  fn: LossFunction,
  width: number,
  height: number,
) {
  const { xMin, xMax, yMin, yMax } = fn.range;
  const imgData = ctx.createImageData(width, height);

  // Compute function values
  const values: number[] = [];
  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      const x = xMin + (px / width) * (xMax - xMin);
      const y = yMax - (py / height) * (yMax - yMin);
      values.push(fn.fn(x, y));
    }
  }

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = maxVal - minVal || 1;

  for (let i = 0; i < values.length; i++) {
    const t = (values[i] - minVal) / range;
    // Color: low = deep blue, mid = cyan/green, high = red
    const r = Math.round(Math.min(255, t * 2 * 255));
    const g = Math.round(Math.min(255, (1 - Math.abs(t - 0.5) * 2) * 200 + 30));
    const b = Math.round(Math.min(255, (1 - t) * 2 * 220));
    imgData.data[i * 4] = r;
    imgData.data[i * 4 + 1] = g;
    imgData.data[i * 4 + 2] = b;
    imgData.data[i * 4 + 3] = 220;
  }

  ctx.putImageData(imgData, 0, 0);

  // Draw contour lines
  ctx.save();
  for (let level = 0; level <= CONTOUR_LEVELS; level++) {
    const t = level / CONTOUR_LEVELS;
    const v = minVal + t * range;
    ctx.beginPath();
    ctx.strokeStyle = `rgba(255,255,255,0.15)`;
    ctx.lineWidth = 0.5;
    // Simple horizontal scan contour approximation
    for (let py = 1; py < height; py++) {
      for (let px = 1; px < width; px++) {
        const i00 = (py - 1) * width + (px - 1);
        const i01 = (py - 1) * width + px;
        const i10 = py * width + (px - 1);
        const i11 = py * width + px;
        const crosses = [
          [values[i00], values[i01]],
          [values[i00], values[i10]],
        ].some(([a, b]) => (a <= v && v < b) || (b <= v && v < a));
        if (crosses) {
          ctx.moveTo(px - 0.5, py - 0.5);
          ctx.lineTo(px + 0.5, py + 0.5);
        }
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}

function worldToCanvas(
  x: number, y: number,
  fn: LossFunction,
  width: number, height: number,
): [number, number] {
  const { xMin, xMax, yMin, yMax } = fn.range;
  const cx = ((x - xMin) / (xMax - xMin)) * width;
  const cy = height - ((y - yMin) / (yMax - yMin)) * height;
  return [cx, cy];
}

function canvasToWorld(
  cx: number, cy: number,
  fn: LossFunction,
  width: number, height: number,
): [number, number] {
  const { xMin, xMax, yMin, yMax } = fn.range;
  const x = xMin + (cx / width) * (xMax - xMin);
  const y = yMax - (cy / height) * (yMax - yMin);
  return [x, y];
}

function drawTrail(
  ctx: CanvasRenderingContext2D,
  trail: TrailPoint[],
  fn: LossFunction,
  width: number, height: number,
  color: string,
) {
  if (trail.length < 2) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  const [cx0, cy0] = worldToCanvas(trail[0].x, trail[0].y, fn, width, height);
  ctx.moveTo(cx0, cy0);
  for (let i = 1; i < trail.length; i++) {
    const [cx, cy] = worldToCanvas(trail[i].x, trail[i].y, fn, width, height);
    ctx.lineTo(cx, cy);
  }
  ctx.stroke();

  // Draw ball at current position
  const last = trail[trail.length - 1];
  const [lx, ly] = worldToCanvas(last.x, last.y, fn, width, height);
  ctx.beginPath();
  ctx.arc(lx, ly, 7, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

// ── Main component ─────────────────────────────────────────────────────────

export default function GradientClient() {
  const [fnIdx, setFnIdx] = useState(0);
  const [lr, setLr] = useState(0.1);
  const [optType, setOptType] = useState<OptimizerType>('SGD');
  const [optType2, setOptType2] = useState<OptimizerType>('Adam');
  const [momentum, setMomentum] = useState(0.9);
  const [compareMode, setCompareMode] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const fn = LOSS_FUNCTIONS[fnIdx];

  const makeInitState = useCallback((lf: LossFunction): OptimizerState => ({
    x: lf.suggestedStart[0],
    y: lf.suggestedStart[1],
    vx: 0, vy: 0, mx: 0, my: 0, vax: 0, vay: 0, t: 0,
  }), []);

  const [runner1, setRunner1] = useState<RunnerState>(() => ({
    opt: makeInitState(fn),
    trail: [{ x: fn.suggestedStart[0], y: fn.suggestedStart[1], loss: fn.fn(...fn.suggestedStart) }],
    running: false,
    step: 0,
    converged: false,
  }));

  const [runner2, setRunner2] = useState<RunnerState>(() => ({
    opt: makeInitState(fn),
    trail: [{ x: fn.suggestedStart[0], y: fn.suggestedStart[1], loss: fn.fn(...fn.suggestedStart) }],
    running: false,
    step: 0,
    converged: false,
  }));

  const resetRunners = useCallback((lf: LossFunction) => {
    const initOpt = makeInitState(lf);
    const initTrail = [{ x: lf.suggestedStart[0], y: lf.suggestedStart[1], loss: lf.fn(...lf.suggestedStart) }];
    setRunner1({ opt: initOpt, trail: initTrail, running: false, step: 0, converged: false });
    setRunner2({ opt: { ...initOpt }, trail: [...initTrail], running: false, step: 0, converged: false });
  }, [makeInitState]);

  // Reset when function changes
  useEffect(() => {
    resetRunners(fn);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fnIdx]);

  // Animation loop
  useEffect(() => {
    const STEPS_PER_FRAME = 1;
    const MAX_STEPS = 500;

    function tick() {
      setRunner1(prev => {
        if (!prev.running || prev.converged || prev.step >= MAX_STEPS) return prev;
        let opt = prev.opt;
        const trail = [...prev.trail];
        for (let i = 0; i < STEPS_PER_FRAME; i++) {
          opt = optimizerStep(opt, fn, lr, optType, momentum);
          trail.push({ x: opt.x, y: opt.y, loss: fn.fn(opt.x, opt.y) });
        }
        const loss = fn.fn(opt.x, opt.y);
        const converged = loss < 0.001 || (trail.length > 5 && Math.abs(loss - trail[trail.length - 5].loss) < 1e-6);
        return { opt, trail, running: !converged, step: prev.step + STEPS_PER_FRAME, converged };
      });

      if (compareMode) {
        setRunner2(prev => {
          if (!prev.running || prev.converged || prev.step >= MAX_STEPS) return prev;
          let opt = prev.opt;
          const trail = [...prev.trail];
          for (let i = 0; i < STEPS_PER_FRAME; i++) {
            opt = optimizerStep(opt, fn, lr, optType2, momentum);
            trail.push({ x: opt.x, y: opt.y, loss: fn.fn(opt.x, opt.y) });
          }
          const loss = fn.fn(opt.x, opt.y);
          const converged = loss < 0.001 || (trail.length > 5 && Math.abs(loss - trail[trail.length - 5].loss) < 1e-6);
          return { opt, trail, running: !converged, step: prev.step + STEPS_PER_FRAME, converged };
        });
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    const anyRunning = runner1.running || (compareMode && runner2.running);
    if (anyRunning) {
      rafRef.current = requestAnimationFrame(tick);
    }
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runner1.running, runner2.running, fn, lr, optType, optType2, momentum, compareMode]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    drawContour(ctx, fn, width, height);

    // Mark global minimum
    const [mx, my] = worldToCanvas(fn.globalMin[0], fn.globalMin[1], fn, width, height);
    ctx.beginPath();
    ctx.arc(mx, my, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawTrail(ctx, runner1.trail, fn, width, height, '#6366F1');
    if (compareMode) {
      drawTrail(ctx, runner2.trail, fn, width, height, '#F59E0B');
    }
  }, [runner1.trail, runner2.trail, fn, compareMode]);

  // Click to set start position
  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const cy = (e.clientY - rect.top) * (canvas.height / rect.height);
    const [x, y] = canvasToWorld(cx, cy, fn, canvas.width, canvas.height);
    const initOpt: OptimizerState = { x, y, vx: 0, vy: 0, mx: 0, my: 0, vax: 0, vay: 0, t: 0 };
    const initTrail = [{ x, y, loss: fn.fn(x, y) }];
    setRunner1({ opt: initOpt, trail: initTrail, running: false, step: 0, converged: false });
    setRunner2({ opt: { ...initOpt }, trail: [...initTrail], running: false, step: 0, converged: false });
  }, [fn]);

  const toggleRun = () => {
    setRunner1(prev => ({ ...prev, running: !prev.running, converged: false }));
    if (compareMode) {
      setRunner2(prev => ({ ...prev, running: !prev.running, converged: false }));
    }
  };

  const singleStep = () => {
    setRunner1(prev => {
      const opt = optimizerStep(prev.opt, fn, lr, optType, momentum);
      const trail = [...prev.trail, { x: opt.x, y: opt.y, loss: fn.fn(opt.x, opt.y) }];
      return { ...prev, opt, trail, step: prev.step + 1 };
    });
    if (compareMode) {
      setRunner2(prev => {
        const opt = optimizerStep(prev.opt, fn, lr, optType2, momentum);
        const trail = [...prev.trail, { x: opt.x, y: opt.y, loss: fn.fn(opt.x, opt.y) }];
        return { ...prev, opt, trail, step: prev.step + 1 };
      });
    }
  };

  const curLoss1 = fn.fn(runner1.opt.x, runner1.opt.y);
  const curLoss2 = fn.fn(runner2.opt.x, runner2.opt.y);
  const gradX1 = fn.gradX(runner1.opt.x, runner1.opt.y);
  const gradY1 = fn.gradY(runner1.opt.x, runner1.opt.y);

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div style={{ background: '#1a1a2e' }} className="px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/lab" className="text-sm mb-3 block" style={{ color: 'rgba(255,255,255,0.5)' }}>
            ← 返回实验室
          </Link>
          <h1 className="text-2xl font-bold text-white">梯度下降可视化</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }} className="text-sm mt-1">
            在等高线图上观察优化器如何找到损失函数的最低点
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Canvas */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden" style={{ background: '#1a1a2e', boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }}>
              <canvas
                ref={canvasRef}
                width={500}
                height={500}
                style={{ display: 'block', width: '100%', cursor: 'crosshair' }}
                onClick={handleCanvasClick}
              />
              <div className="px-4 py-2 flex items-center justify-between flex-wrap gap-2">
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  点击等高线图选择起始位置
                </p>
                <div className="flex gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <span>⭐ = 全局最小值</span>
                  <span style={{ color: '#6366F1' }}>● {optType}</span>
                  {compareMode && <span style={{ color: '#F59E0B' }}>● {optType2}</span>}
                </div>
              </div>
            </div>

            {/* Run controls */}
            <div className="flex gap-3 mt-4 flex-wrap">
              <button
                onClick={toggleRun}
                className="px-5 py-2 rounded-full text-sm text-white"
                style={{ background: runner1.running ? '#EF4444' : '#10B981' }}
              >
                {runner1.running ? '⏸ 暂停' : '▶ 开始'}
              </button>
              <button
                onClick={singleStep}
                disabled={runner1.running}
                className="px-4 py-2 rounded-full text-sm border disabled:opacity-40"
                style={{ borderColor: '#6366F1', color: '#6366F1' }}
              >
                单步
              </button>
              <button
                onClick={() => resetRunners(fn)}
                className="px-4 py-2 rounded-full text-sm border"
                style={{ borderColor: '#ddd', color: '#888' }}
              >
                重置
              </button>
              <button
                onClick={() => setCompareMode(v => !v)}
                className="px-4 py-2 rounded-full text-sm"
                style={{
                  background: compareMode ? 'rgba(245,158,11,0.1)' : 'rgba(0,0,0,0.05)',
                  color: compareMode ? '#F59E0B' : '#888',
                  border: `1px solid ${compareMode ? '#F59E0B' : '#ddd'}`,
                }}
              >
                {compareMode ? '✓ 对比模式' : '对比模式'}
              </button>
            </div>
          </div>

          {/* Controls + info */}
          <div className="space-y-4">
            {/* Function selector */}
            <div className="rounded-2xl p-4" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 className="font-semibold mb-3" style={{ color: '#1a1a2e' }}>损失函数</h3>
              <div className="space-y-2">
                {LOSS_FUNCTIONS.map((lf, i) => (
                  <button
                    key={lf.id}
                    onClick={() => setFnIdx(i)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all"
                    style={{
                      background: i === fnIdx ? 'rgba(99,102,241,0.1)' : 'transparent',
                      color: i === fnIdx ? '#6366F1' : '#4a4a5a',
                      border: `1px solid ${i === fnIdx ? '#6366F1' : '#eee'}`,
                    }}
                  >
                    <div className="font-medium">{lf.nameZh}</div>
                    <div className="text-xs opacity-70">{lf.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Optimizer settings */}
            <div className="rounded-2xl p-4 space-y-4" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 className="font-semibold" style={{ color: '#1a1a2e' }}>
                {compareMode ? '优化器 1（紫色）' : '优化器'}
              </h3>
              <div className="flex gap-2 flex-wrap">
                {(['SGD', 'Momentum', 'Adam'] as OptimizerType[]).map(o => (
                  <button
                    key={o}
                    onClick={() => setOptType(o)}
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                      background: optType === o ? '#6366F1' : 'rgba(99,102,241,0.08)',
                      color: optType === o ? '#fff' : '#6366F1',
                    }}
                  >{o}</button>
                ))}
              </div>

              {compareMode && (
                <>
                  <h3 className="font-semibold" style={{ color: '#F59E0B' }}>优化器 2（橙色）</h3>
                  <div className="flex gap-2 flex-wrap">
                    {(['SGD', 'Momentum', 'Adam'] as OptimizerType[]).map(o => (
                      <button
                        key={o}
                        onClick={() => setOptType2(o)}
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          background: optType2 === o ? '#F59E0B' : 'rgba(245,158,11,0.08)',
                          color: optType2 === o ? '#fff' : '#F59E0B',
                        }}
                      >{o}</button>
                    ))}
                  </div>
                </>
              )}

              {/* Learning rate */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium" style={{ color: '#1a1a2e' }}>学习率</label>
                  <span className="text-sm font-mono" style={{ color: '#6366F1' }}>{lr}</span>
                </div>
                <input
                  type="range" min={0.001} max={1.0} step={0.001}
                  value={lr}
                  onChange={e => setLr(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
                <div className="flex justify-between text-xs" style={{ color: '#bbb' }}>
                  <span>0.001</span><span>1.0</span>
                </div>
              </div>

              {/* Momentum coefficient */}
              {(optType === 'Momentum' || (compareMode && optType2 === 'Momentum')) && (
                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-sm font-medium" style={{ color: '#1a1a2e' }}>动量系数 μ</label>
                    <span className="text-sm font-mono" style={{ color: '#6366F1' }}>{momentum}</span>
                  </div>
                  <input
                    type="range" min={0.0} max={0.99} step={0.01}
                    value={momentum}
                    onChange={e => setMomentum(Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>
              )}
            </div>

            {/* Stats panel */}
            <div className="rounded-2xl p-4 space-y-2" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 className="font-semibold mb-2" style={{ color: '#1a1a2e' }}>状态信息</h3>
              {[
                { label: '当前步数', value: runner1.step },
                { label: '位置 (x, y)', value: `(${runner1.opt.x.toFixed(3)}, ${runner1.opt.y.toFixed(3)})` },
                { label: '损失值', value: curLoss1.toFixed(5) },
                { label: '梯度 (∂x, ∂y)', value: `(${gradX1.toFixed(3)}, ${gradY1.toFixed(3)})` },
                { label: '梯度大小', value: Math.sqrt(gradX1 ** 2 + gradY1 ** 2).toFixed(4) },
                { label: '状态', value: runner1.converged ? '✓ 已收敛' : runner1.running ? '⟳ 运行中' : '⏸ 暂停' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-xs">
                  <span style={{ color: '#888' }}>{item.label}</span>
                  <span style={{ color: '#1a1a2e', fontFamily: 'monospace' }}>{item.value}</span>
                </div>
              ))}
              {compareMode && (
                <div className="pt-2 border-t" style={{ borderColor: '#eee' }}>
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#F59E0B' }}>优化器2 损失</span>
                    <span style={{ color: '#1a1a2e', fontFamily: 'monospace' }}>{curLoss2.toFixed(5)}</span>
                  </div>
                </div>
              )}
            </div>

            <Link href="/concepts/gradient-descent" className="text-xs block" style={{ color: '#6366F1' }}>
              → 概念：梯度下降
            </Link>
            <Link href="/concepts/learning-rate" className="text-xs block" style={{ color: '#6366F1' }}>
              → 概念：学习率
            </Link>
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-6 rounded-2xl p-5" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <h3 className="font-semibold mb-2" style={{ color: '#1a1a2e' }}>关于这个实验</h3>
          <p className="text-sm leading-relaxed" style={{ color: '#4a4a5a' }}>
            {fn.description}
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {[
              { color: '#EF4444', title: '学习率太大', text: '步长过大，可能在谷底来回震荡，甚至发散' },
              { color: '#F59E0B', title: '学习率太小', text: '每步前进极少，需要更多步才能收敛' },
              { color: '#10B981', title: 'Adam 的优势', text: '自适应学习率，在不同维度用不同步长，通常更快' },
            ].map(tip => (
              <div key={tip.title} className="p-3 rounded-xl" style={{ background: `${tip.color}10`, borderLeft: `3px solid ${tip.color}` }}>
                <p className="font-semibold mb-1" style={{ color: tip.color }}>{tip.title}</p>
                <p style={{ color: '#4a4a5a' }}>{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
