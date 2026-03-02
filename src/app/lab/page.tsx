'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface LabCard {
  id: string;
  href: string;
  icon: string;
  title: string;
  titleEn: string;
  description: string;
  concepts: string[];
  duration: string;
  available: boolean;
  color: string;
}

const LAB_CARDS: LabCard[] = [
  {
    id: 'word-vectors',
    href: '/lab/word-vectors',
    icon: '⬡',
    title: '词向量游乐场',
    titleEn: 'Word Vector Playground',
    description: '在 2D 空间中探索词与词的语义距离，亲手做 king - man + woman 的向量运算',
    concepts: ['向量', '嵌入', '余弦相似度'],
    duration: '~10 min',
    available: true,
    color: '#10B981',
  },
  {
    id: 'attention',
    href: '/lab/attention',
    icon: '◈',
    title: '注意力可视化器',
    titleEn: 'Attention Visualizer',
    description: '观察 Transformer 的注意力头如何"看"句子，切换不同注意力头查看它们的关注模式',
    concepts: ['自注意力', 'Q/K/V', '多头注意力'],
    duration: '~8 min',
    available: true,
    color: '#6366F1',
  },
  {
    id: 'tokenizer',
    href: '/lab/tokenizer',
    icon: '⟨⟩',
    title: 'Tokenizer 拆解器',
    titleEn: 'Tokenizer Explorer',
    description: '输入任意文本，观察 BPE 分词的逐步过程，比较中英文、代码、emoji 的 token 效率',
    concepts: ['分词', '字节对编码'],
    duration: '~6 min',
    available: true,
    color: '#3B82F6',
  },
  {
    id: 'transformer',
    href: '/lab/transformer',
    icon: '⬡',
    title: 'Transformer 模拟器',
    titleEn: 'Transformer Simulator',
    description: '动画逐步展示一句话从 Token 到预测下一词的完整数据流',
    concepts: ['Transformer 块', '位置编码', '注意力'],
    duration: '~15 min',
    available: true,
    color: '#8B5CF6',
  },
  {
    id: 'temperature',
    href: '/lab/temperature',
    icon: '≈',
    title: 'Temperature 采样',
    titleEn: 'Temperature Sampling',
    description: '拖动滑块实时观察 Temperature / Top-p 如何改变输出概率分布',
    concepts: ['温度参数', 'Top-p 采样', '下一词预测'],
    duration: '~5 min',
    available: true,
    color: '#F59E0B',
  },
  {
    id: 'gradient',
    href: '/lab/gradient',
    icon: '∇',
    title: '梯度下降可视化',
    titleEn: 'Gradient Descent Viz',
    description: '在等高线图上观察学习率和优化器如何影响收敛行为，对比 SGD / Momentum / Adam',
    concepts: ['梯度', '梯度下降', '学习率'],
    duration: '~12 min',
    available: true,
    color: '#EF4444',
  },
];

export default function LabPage() {
  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full mb-5"
            style={{ backgroundColor: '#6366F115', color: '#6366F1', border: '1px solid #6366F130' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            INTERACTIVE
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
          >
            交互实验室
          </h1>
          <p className="text-lg mb-2" style={{ color: '#6366F1', fontWeight: 500 }}>
            用手触摸抽象概念
          </p>
          <p
            className="text-sm italic"
            style={{ color: '#4a4a5a', fontFamily: 'var(--font-jetbrains-mono)' }}
          >
            "The best way to understand is to build and break things."
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LAB_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              {card.available ? (
                <Link
                  href={card.href}
                  className="block h-full rounded-2xl p-6 transition-all duration-300 group"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: `1px solid ${card.color}25`,
                    boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = `${card.color}60`;
                    el.style.boxShadow = `0 8px 30px ${card.color}15`;
                    el.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = `${card.color}25`;
                    el.style.boxShadow = '0 2px 10px rgba(0,0,0,0.04)';
                    el.style.transform = 'none';
                  }}
                >
                  <CardContent card={card} />
                </Link>
              ) : (
                <div
                  className="h-full rounded-2xl p-6 relative overflow-hidden"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E1D8',
                    opacity: 0.65,
                  }}
                >
                  <div
                    className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: '#F3F4F6', color: '#9CA3AF' }}
                  >
                    即将推出
                  </div>
                  <CardContent card={card} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-xs mt-12"
          style={{ color: '#4a4a5a' }}
        >
          所有实验在浏览器本地运算，无需联网，数据不离开你的设备
        </motion.p>
      </div>
    </div>
  );
}

function CardContent({ card }: { card: LabCard }) {
  return (
    <>
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold mb-4"
        style={{ backgroundColor: `${card.color}15`, color: card.color }}
      >
        {card.icon}
      </div>

      {/* Title */}
      <h2
        className="font-bold text-lg leading-tight mb-1"
        style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}
      >
        {card.title}
      </h2>
      <p className="text-xs mb-3" style={{ color: card.color }}>{card.titleEn}</p>

      {/* Description */}
      <p className="text-sm leading-relaxed mb-4" style={{ color: '#4a4a5a' }}>
        {card.description}
      </p>

      {/* Concept tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {card.concepts.map((c) => (
          <span
            key={c}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ backgroundColor: `${card.color}10`, color: card.color }}
          >
            {c}
          </span>
        ))}
      </div>

      {/* Duration */}
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: '#4a4a5a' }}>
          ⏱ {card.duration}
        </span>
        {card.available && (
          <span
            className="text-xs font-medium flex items-center gap-1"
            style={{ color: card.color }}
          >
            开始实验 →
          </span>
        )}
      </div>
    </>
  );
}
