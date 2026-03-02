// Build-a-Transformer component definitions and validation rules

export type ComponentCategory = 'input' | 'attention' | 'processing' | 'output' | 'special';

export interface BuildComponent {
  id: string;
  name: string;
  nameZh: string;
  icon: string;
  color: string;
  description: string;
  category: ComponentCategory;
}

export const COMPONENTS: BuildComponent[] = [
  {
    id: 'token-embedding',
    name: 'Token Embedding',
    nameZh: 'Token 嵌入',
    icon: '🔢',
    color: '#3B82F6',
    description: '将 Token ID 映射为稠密向量',
    category: 'input',
  },
  {
    id: 'positional-encoding',
    name: 'Positional Encoding',
    nameZh: '位置编码',
    icon: '📐',
    color: '#60A5FA',
    description: '为每个位置注入正弦/余弦位置信息',
    category: 'input',
  },
  {
    id: 'multi-head-attention',
    name: 'Multi-Head Attention',
    nameZh: '多头注意力',
    icon: '👁',
    color: '#6366F1',
    description: '并行多头自注意力，无掩码（Encoder）',
    category: 'attention',
  },
  {
    id: 'masked-attention',
    name: 'Masked Multi-Head Attention',
    nameZh: '掩码多头注意力',
    icon: '🎭',
    color: '#8B5CF6',
    description: '带因果掩码的自注意力（Decoder/GPT）',
    category: 'attention',
  },
  {
    id: 'add-layernorm',
    name: 'Add & LayerNorm',
    nameZh: '残差连接 & 层归一化',
    icon: '⊕',
    color: '#10B981',
    description: '残差相加后做层归一化，稳定训练',
    category: 'processing',
  },
  {
    id: 'feed-forward',
    name: 'Feed-Forward Network',
    nameZh: '前馈网络',
    icon: '⚡',
    color: '#059669',
    description: '两层 MLP，先扩大后压缩（×4）',
    category: 'processing',
  },
  {
    id: 'output-linear',
    name: 'Output Linear',
    nameZh: '输出线性层',
    icon: '📊',
    color: '#F59E0B',
    description: '将隐状态投影到词汇表大小的 logits',
    category: 'output',
  },
  {
    id: 'softmax',
    name: 'Softmax',
    nameZh: 'Softmax',
    icon: '📈',
    color: '#D97706',
    description: '将 logits 转换为下一词的概率分布',
    category: 'output',
  },
  {
    id: 'repeat-n',
    name: '× N Layers',
    nameZh: '重复 N 层',
    icon: '🔁',
    color: '#9CA3AF',
    description: '标记前面的块重复 N 次',
    category: 'special',
  },
];

// ── Challenge presets ──────────────────────────────────────────────────────

export interface Challenge {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  targetOrder: string[];   // component ids in correct order
  hint: string;
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'gpt',
    name: 'GPT (Decoder-only)',
    nameZh: '搭建 GPT',
    description: '自回归语言模型，每次预测下一个 Token。使用带掩码的注意力确保只能看到已生成的内容。',
    targetOrder: [
      'token-embedding',
      'positional-encoding',
      'masked-attention',
      'add-layernorm',
      'feed-forward',
      'add-layernorm',
      'repeat-n',
      'output-linear',
      'softmax',
    ],
    hint: 'GPT 是 Decoder-only 架构：嵌入→位置编码→[掩码注意力→Add&Norm→FFN→Add&Norm]×N→Linear→Softmax',
  },
  {
    id: 'bert',
    name: 'BERT (Encoder-only)',
    nameZh: '搭建 BERT',
    description: '双向编码器，可同时看到整个序列。用于分类、NER 等理解任务，不需要因果掩码。',
    targetOrder: [
      'token-embedding',
      'positional-encoding',
      'multi-head-attention',
      'add-layernorm',
      'feed-forward',
      'add-layernorm',
      'repeat-n',
      'output-linear',
    ],
    hint: 'BERT 是 Encoder-only 架构：嵌入→位置编码→[双向注意力→Add&Norm→FFN→Add&Norm]×N→分类头（Linear）',
  },
];

// ── Validation rules ───────────────────────────────────────────────────────

export interface ValidationError {
  message: string;
  detail: string;
}

export function validateOrder(ids: string[]): ValidationError | null {
  if (ids.length === 0) return null;

  const embIdx = ids.indexOf('token-embedding');
  const posIdx = ids.indexOf('positional-encoding');
  const ffnIdx = ids.indexOf('feed-forward');
  const attnIdx = Math.max(ids.indexOf('multi-head-attention'), ids.indexOf('masked-attention'));
  const normIndices = ids.map((id, i) => id === 'add-layernorm' ? i : -1).filter(i => i >= 0);
  const linearIdx = ids.indexOf('output-linear');
  const softmaxIdx = ids.indexOf('softmax');

  // Must start with embedding
  if (ids.length > 0 && ids[0] !== 'token-embedding') {
    return {
      message: 'Token Embedding 必须是第一个组件',
      detail: '模型的输入是离散的 Token ID，必须先通过嵌入层转换为向量，才能进行任何计算。',
    };
  }

  // Positional encoding before attention
  if (posIdx !== -1 && attnIdx !== -1 && posIdx > attnIdx) {
    return {
      message: '位置编码需在注意力层之前',
      detail: '位置编码需要在注意力计算之前叠加，否则 Transformer 无法区分 "The cat sat" 和 "sat cat The"。',
    };
  }

  // Embedding before positional
  if (embIdx !== -1 && posIdx !== -1 && embIdx > posIdx) {
    return {
      message: 'Token Embedding 需在位置编码之前',
      detail: '位置编码叠加在词嵌入向量上，所以嵌入层必须在前。',
    };
  }

  // Attention before FFN
  if (attnIdx !== -1 && ffnIdx !== -1 && attnIdx > ffnIdx) {
    return {
      message: '注意力层需在前馈网络之前',
      detail: '前馈网络需要先接收注意力层的输出——注意力帮助每个位置"看到"其他位置，FFN 才能处理这些融合了上下文的信息。',
    };
  }

  // LayerNorm should follow attention or FFN
  if (normIndices.length > 0 && attnIdx !== -1) {
    const firstNorm = normIndices[0];
    if (firstNorm < attnIdx) {
      return {
        message: 'Add & LayerNorm 需在注意力层之后',
        detail: '残差连接的作用是将"当前层的输入"与"当前层的输出"相加，因此必须在有计算层（注意力或 FFN）之后使用。',
      };
    }
  }

  // Softmax must follow output linear
  if (softmaxIdx !== -1 && linearIdx !== -1 && softmaxIdx < linearIdx) {
    return {
      message: 'Softmax 需在 Output Linear 之后',
      detail: 'Softmax 将 logits 转换为概率，必须在线性层生成 logits 之后才能应用。',
    };
  }

  // Output linear must be near end
  if (linearIdx !== -1 && linearIdx < ids.length - 3 && softmaxIdx === -1) {
    // Only warn if there are non-output components after linear
    const afterLinear = ids.slice(linearIdx + 1).filter(id => !['softmax', 'repeat-n'].includes(id));
    if (afterLinear.length > 1) {
      return {
        message: 'Output Linear 通常是最后的处理层',
        detail: 'Output Linear 将隐状态投影到词汇表，通常紧接 Softmax 作为输出，不应该有更多处理层在其后。',
      };
    }
  }

  return null;
}

export function scoreAgainstChallenge(userIds: string[], challenge: Challenge): number {
  const target = challenge.targetOrder;
  if (userIds.length === 0) return 0;
  let matches = 0;
  const used = new Set<number>();
  for (const id of userIds) {
    const ti = target.findIndex((tid, i) => tid === id && !used.has(i));
    if (ti !== -1) { matches++; used.add(ti); }
  }
  return Math.round((matches / target.length) * 100);
}
