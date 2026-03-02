'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const LINKS = [
  { href: '/',         icon: '◉', label: '概念图谱' },
  { href: '/concepts', icon: '◈', label: '概念列表' },
  { href: '/lab',      icon: '⬡', label: '实验室' },
  { href: '/timeline', icon: '◷', label: '时间线' },
];

export default function NotFound() {
  return (
    <div
      className="min-h-screen pt-16 flex items-center justify-center px-4"
      style={{ backgroundColor: '#F8F6F1' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        {/* Animated loss equation */}
        <div
          className="inline-block px-6 py-3 rounded-2xl mb-8 font-mono text-lg font-bold"
          style={{
            background: 'rgba(99,102,241,0.08)',
            color: '#6366F1',
            border: '1px solid rgba(99,102,241,0.2)',
          }}
        >
          Loss = ∞
        </div>

        <h1
          className="text-5xl font-bold mb-3"
          style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
        >
          404
        </h1>

        <p className="text-lg font-medium mb-2" style={{ color: '#4a4a5a' }}>
          这个页面的梯度消失了
        </p>

        <p className="text-sm mb-8" style={{ color: '#888' }}>
          反向传播无法找到此路径。<br />
          也许你需要调整学习率，或者直接回到出发点。
        </p>

        {/* ASCII loss curve */}
        <pre
          className="text-xs mb-8 inline-block text-left"
          style={{ color: '#ccc', fontFamily: 'monospace', lineHeight: 1.4 }}
        >
{`Loss
  |\\
  | \\
  |  \\
  |   \\    ← 你在这里（∞）
  |    \\___
  |        ‾‾‾__
  |             ‾‾→ 找不到
  +──────────────── Steps`}
        </pre>

        {/* Quick nav */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:scale-[1.02]"
              style={{
                background: '#fff',
                color: '#4a4a5a',
                boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
                border: '1px solid #eee',
              }}
            >
              <span style={{ color: '#6366F1' }}>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
          style={{ background: '#6366F1' }}
        >
          ← 返回首页
        </Link>
      </motion.div>
    </div>
  );
}
