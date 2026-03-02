// Transformer step-by-step simulation data for "The cat sat"
// All values are pre-computed educational approximations

export interface TransformerStep {
  id: string;
  stepNumber: number;
  title: string;
  titleZh: string;
  description: string;
  inputData: unknown;
  outputData: unknown;
  formula?: string;
  conceptLink: string;
}

// ── Step 1: Tokenization ───────────────────────────────────────────────────
export interface TokenizationInput { text: string }
export interface TokenizationOutput {
  tokens: Array<{ text: string; id: number }>
}

// ── Step 2: Token Embedding ────────────────────────────────────────────────
export interface EmbeddingInput { tokens: Array<{ text: string; id: number }> }
export interface EmbeddingOutput {
  matrix: number[][];   // 3×8 matrix
  labels: string[];     // token labels
  dimLabels: string[];  // dimension labels
}

// ── Step 3: Positional Encoding ────────────────────────────────────────────
export interface PosEncInput { matrix: number[][]; labels: string[] }
export interface PosEncOutput {
  embedding: number[][];
  positional: number[][];
  combined: number[][];
  labels: string[];
}

// ── Step 4: Multi-Head Attention ───────────────────────────────────────────
export interface AttentionInput { matrix: number[][]; labels: string[] }
export interface AttentionOutput {
  Q: number[][];
  K: number[][];
  V: number[][];
  scores: number[][];   // 3×3 attention scores
  weights: number[][];  // after softmax
  output: number[][];
  labels: string[];
}

// ── Step 5: Add & LayerNorm ────────────────────────────────────────────────
export interface AddNormInput {
  residual: number[][];
  attnOutput: number[][];
  labels: string[];
}
export interface AddNormOutput {
  added: number[][];
  normalized: number[][];
  labels: string[];
}

// ── Step 6: Feed-Forward Network ───────────────────────────────────────────
export interface FFNInput { matrix: number[][]; labels: string[] }
export interface FFNOutput {
  input: number[];    // one token's vector (dim=4)
  hidden: number[];   // expanded (dim=16)
  output: number[];   // compressed back (dim=4)
  labels: string[];
}

// ── Step 7: Stacked Layers ─────────────────────────────────────────────────
export interface StackedInput { numLayers: number; currentLayer: number }
export interface StackedOutput { numLayers: number; currentLayer: number }

// ── Step 8: Output Probabilities ───────────────────────────────────────────
export interface OutputInput { hiddenState: number[] }
export interface OutputOutput {
  logits: Array<{ token: string; logit: number }>
  probs: Array<{ token: string; prob: number }>
  predicted: string
}

// ── Data ───────────────────────────────────────────────────────────────────

const TOKENS = ['The', 'cat', 'sat'];

// 3×8 token embedding matrix (simplified)
const TOKEN_EMBEDDINGS: number[][] = [
  [ 0.52,  0.31, -0.18,  0.67,  0.12, -0.44,  0.89, -0.25],  // The
  [ 0.73, -0.62,  0.44,  0.19,  0.81, -0.07,  0.36,  0.55],  // cat
  [-0.14,  0.88,  0.25, -0.39,  0.61,  0.42, -0.73,  0.18],  // sat
];

// positional encoding for positions 0,1,2 (dim=8)
function sinPE(pos: number, dim: number): number[] {
  return Array.from({ length: dim }, (_, i) =>
    i % 2 === 0
      ? Math.sin(pos / Math.pow(10000, i / dim))
      : Math.cos(pos / Math.pow(10000, (i - 1) / dim))
  ).map(v => Math.round(v * 100) / 100);
}

const POS_ENCODINGS = [0, 1, 2].map(p => sinPE(p, 8));
const COMBINED = TOKEN_EMBEDDINGS.map((row, i) =>
  row.map((v, j) => Math.round((v + POS_ENCODINGS[i][j]) * 100) / 100)
);

// Q/K/V projections (3 tokens, project to dim=4)
function project(mat: number[][], W: number[][]): number[][] {
  return mat.map(row =>
    W.map(wRow => wRow.reduce((s, w, i) => s + w * row[i % row.length], 0))
      .map(v => Math.round(v * 100) / 100)
  );
}

// Small weight matrices for 8→4 projection
const WQ: number[][] = [
  [ 0.3, -0.2,  0.5, -0.1],
  [-0.4,  0.6,  0.2,  0.3],
  [ 0.1, -0.3, -0.4,  0.7],
  [ 0.5,  0.2, -0.1, -0.3],
  [-0.2,  0.4,  0.3,  0.1],
  [ 0.3, -0.5,  0.2,  0.4],
  [-0.1,  0.3, -0.6,  0.2],
  [ 0.4, -0.2,  0.1, -0.5],
];
const WK = WQ.map(r => r.map(v => v * 0.9));
const WV = WQ.map(r => r.map(v => v * 1.1));

const Q_mat = project(COMBINED, WQ.map(r => r));
const K_mat = project(COMBINED, WK.map(r => r));
const V_mat = project(COMBINED, WV.map(r => r));

function matMul(A: number[][], B: number[][]): number[][] {
  const BT = B[0].map((_, j) => B.map(r => r[j]));
  return A.map(row => BT.map(col =>
    Math.round(row.reduce((s, v, i) => s + v * col[i], 0) * 100) / 100
  ));
}

function softmaxRows(mat: number[][]): number[][] {
  return mat.map(row => {
    const max = Math.max(...row);
    const exp = row.map(v => Math.exp(v - max));
    const sum = exp.reduce((a, b) => a + b, 0);
    return exp.map(v => Math.round(v / sum * 100) / 100);
  });
}

const rawScores = matMul(Q_mat, K_mat.map(r => [...r])).map(row =>
  row.map(v => Math.round(v / Math.sqrt(4) * 100) / 100)
);
const attnWeights = softmaxRows(rawScores);
const attnOutput = matMul(attnWeights, V_mat);

// Residual + LayerNorm
function layerNorm(matrix: number[][]): number[][] {
  return matrix.map(row => {
    const mean = row.reduce((a, b) => a + b, 0) / row.length;
    const variance = row.reduce((a, b) => a + (b - mean) ** 2, 0) / row.length;
    const std = Math.sqrt(variance + 1e-5);
    return row.map(v => Math.round((v - mean) / std * 100) / 100);
  });
}

const residual = COMBINED.slice(0, 3).map(r => r.slice(0, 4));
const added = residual.map((row, i) => row.map((v, j) => Math.round((v + attnOutput[i][j]) * 100) / 100));
const normalized = layerNorm(added);

// FFN: 4→16→4 for first token
const ffnInput = normalized[0];
function relu(x: number): number { return Math.max(0, x); }
const ffnHidden = Array.from({ length: 16 }, (_, i) =>
  Math.round(relu(ffnInput.reduce((s, v, j) => s + v * Math.sin(i * 0.7 + j * 1.3), 0)) * 100) / 100
);
const ffnOutput = Array.from({ length: 4 }, (_, i) =>
  Math.round(ffnHidden.reduce((s, v, j) => s + v * Math.cos(i * 1.1 + j * 0.8), 0) * 100) / 100
);

// Output logits (top candidates for next token after "The cat sat")
const OUTPUT_LOGITS = [
  { token: 'on',      logit: 4.82 },
  { token: 'down',    logit: 3.61 },
  { token: 'still',   logit: 2.94 },
  { token: 'there',   logit: 2.73 },
  { token: 'back',    logit: 2.18 },
  { token: 'up',      logit: 1.95 },
  { token: 'alone',   logit: 1.42 },
  { token: 'quietly', logit: 1.21 },
];

function softmax1d(arr: number[]): number[] {
  const max = Math.max(...arr);
  const exp = arr.map(v => Math.exp(v - max));
  const sum = exp.reduce((a, b) => a + b, 0);
  return exp.map(v => Math.round(v / sum * 1000) / 1000);
}

const probs = softmax1d(OUTPUT_LOGITS.map(d => d.logit));

// ── Steps array ────────────────────────────────────────────────────────────
export const TRANSFORMER_STEPS: TransformerStep[] = [
  {
    id: 'tokenization',
    stepNumber: 1,
    title: 'Tokenization',
    titleZh: '分词',
    description: 'Tokenizer 将输入文本拆分为模型可处理的最小单元——Token。BPE（字节对编码）算法会反复合并高频字符对，最终形成子词级别的词汇表。"The"、"cat"、"sat" 都是常见整词，各自对应一个 Token。每个 Token 被映射到词汇表中的唯一整数 ID，这就是模型真正接收的输入。GPT-2 词汇表有 50,257 个 token，不同的 tokenizer 对同一词的编码结果可能不同。',
    inputData: { text: 'The cat sat' } as TokenizationInput,
    outputData: {
      tokens: [
        { text: 'The', id: 464 },
        { text: 'cat', id: 3797 },
        { text: 'sat', id: 3332 },
      ],
    } as TokenizationOutput,
    conceptLink: 'tokenization',
  },
  {
    id: 'token-embedding',
    stepNumber: 2,
    title: 'Token Embedding',
    titleZh: 'Token 嵌入',
    description: '嵌入层是一张查找表：将离散的 Token ID 映射为连续的稠密向量。这里简化展示 8 维向量（真实 GPT-2 是 768 维）。每个维度捕捉词语的不同语义特征——有的维度对应"是否为动词"，有的对应"情感正负"等。这些向量在预训练中通过反向传播不断调整，最终使语义相近的词在向量空间中靠近。矩阵的每一行就是一个 Token 的"身份证"。',
    inputData: {
      tokens: [
        { text: 'The', id: 464 },
        { text: 'cat', id: 3797 },
        { text: 'sat', id: 3332 },
      ],
    } as EmbeddingInput,
    outputData: {
      matrix: TOKEN_EMBEDDINGS,
      labels: TOKENS,
      dimLabels: ['d₀','d₁','d₂','d₃','d₄','d₅','d₆','d₇'],
    } as EmbeddingOutput,
    formula: 'E = \\text{Embedding}(\\text{id}) \\in \\mathbb{R}^{d_{model}}',
    conceptLink: 'embedding',
  },
  {
    id: 'positional-encoding',
    stepNumber: 3,
    title: 'Positional Encoding',
    titleZh: '位置编码',
    description: 'Transformer 没有内置顺序感——它同时处理所有 Token，不像 RNN 按序处理。位置编码通过将正弦/余弦波叠加到嵌入向量上，为每个位置注入独特的位置信息。公式中 pos 是 Token 的位置，i 是维度索引。偶数维用 sin，奇数维用 cos。不同频率的波形组合让模型能区分位置 0、1、2……且不同位置间的相对关系保持一致。最终每个 Token 的向量 = 词义信息 + 位置信息。',
    inputData: {
      matrix: TOKEN_EMBEDDINGS,
      labels: TOKENS,
    } as PosEncInput,
    outputData: {
      embedding: TOKEN_EMBEDDINGS,
      positional: POS_ENCODINGS,
      combined: COMBINED,
      labels: TOKENS,
    } as PosEncOutput,
    formula: 'PE_{(pos,2i)} = \\sin\\!\\left(\\frac{pos}{10000^{2i/d}}\\right), \\quad PE_{(pos,2i+1)} = \\cos\\!\\left(\\frac{pos}{10000^{2i/d}}\\right)',
    conceptLink: 'positional-encoding',
  },
  {
    id: 'attention',
    stepNumber: 4,
    title: 'Multi-Head Attention',
    titleZh: '多头注意力',
    description: '注意力机制让每个 Token 都能"关注"序列中的其他 Token。输入向量经过三个不同的线性变换，生成查询 Q、键 K、值 V 矩阵。Q 与 K 的点积除以 √d 后做 softmax，得到注意力权重——这决定了每个 Token 应该从其他 Token 中提取多少信息。最后用权重对 V 加权求和，得到融合了上下文信息的新表示。多头设计让不同的头专注不同的语言关系（语法、语义、指代等）。',
    inputData: {
      matrix: COMBINED.map(r => r.slice(0, 4)),
      labels: TOKENS,
    } as AttentionInput,
    outputData: {
      Q: Q_mat,
      K: K_mat,
      V: V_mat,
      scores: rawScores,
      weights: attnWeights,
      output: attnOutput,
      labels: TOKENS,
    } as AttentionOutput,
    formula: '\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V',
    conceptLink: 'self-attention',
  },
  {
    id: 'add-norm',
    stepNumber: 5,
    title: 'Add & LayerNorm',
    titleZh: '残差连接 & 层归一化',
    description: '残差连接（Residual Connection）将注意力层的输入直接加到输出上：新向量 = 原始输入 + 注意力输出。这条"高速公路"解决了深层网络中梯度消失的问题，使梯度能直接回流到早期层。随后层归一化（Layer Normalization）对每个 Token 的向量做标准化：减去均值、除以标准差，再通过可学习的缩放和偏移参数恢复表达能力。归一化让训练更稳定，对学习率不那么敏感，是 Transformer 稳健训练的关键之一。',
    inputData: {
      residual,
      attnOutput,
      labels: TOKENS,
    } as AddNormInput,
    outputData: {
      added,
      normalized,
      labels: TOKENS,
    } as AddNormOutput,
    formula: '\\text{LayerNorm}(x + \\text{Sublayer}(x))',
    conceptLink: 'layer-norm',
  },
  {
    id: 'ffn',
    stepNumber: 6,
    title: 'Feed-Forward Network',
    titleZh: '前馈网络',
    description: '每个 Transformer 层都包含一个逐位置的前馈网络（FFN），对每个 Token 独立处理（不跨 Token 交互）。FFN 由两个线性变换和一个激活函数组成：先将维度从 d 扩大到 4d（图中从 4→16），通过 ReLU/GELU 引入非线性，再压缩回 d（16→4）。这个"先扩大再压缩"的结构相当于一个记忆库——研究表明 FFN 存储了模型学到的大量事实性知识。GPT-3 的 FFN 中间层有 16,384 个神经元。',
    inputData: {
      matrix: normalized,
      labels: TOKENS,
    } as FFNInput,
    outputData: {
      input: ffnInput,
      hidden: ffnHidden,
      output: ffnOutput,
      labels: TOKENS,
    } as FFNOutput,
    formula: '\\text{FFN}(x) = \\max(0,\\, xW_1 + b_1)\\,W_2 + b_2',
    conceptLink: 'feed-forward',
  },
  {
    id: 'stacked',
    stepNumber: 7,
    title: 'Stacked Layers',
    titleZh: '堆叠层',
    description: '一个 Transformer 不止有一层注意力和 FFN——GPT-2 Small 有 12 层，GPT-3 有 96 层。每一层都重复相同的结构：多头注意力 → 残差连接 → 层归一化 → FFN → 残差连接 → 层归一化。底层倾向于学习局部语法关系（相邻词的修饰关系），中层学习语义组合（短语含义），高层则捕捉全局语境和长程依赖（指代、语篇结构）。层数越多，模型表达能力越强，但计算成本也线性增长。',
    inputData: { numLayers: 12, currentLayer: 1 } as StackedInput,
    outputData: { numLayers: 12, currentLayer: 12 } as StackedOutput,
    conceptLink: 'transformer-block',
  },
  {
    id: 'output',
    stepNumber: 8,
    title: 'Output: Next Token Prediction',
    titleZh: '输出：预测下一个 Token',
    description: '最后一层的隐状态经过线性层（Unembedding Layer）投影到词汇表大小（50,257）的 logits 向量。Softmax 将 logits 转化为概率分布——每个词都有一个被预测为下一词的概率。在推理时，从这个分布中采样（或取最大值）得到预测词。这里的 "on" 概率最高，因为 "The cat sat on" 是训练数据中的高频搭配。语言模型的本质就是这一步：不断预测下一个 Token，自回归地生成文本。',
    inputData: { hiddenState: ffnOutput } as OutputInput,
    outputData: {
      logits: OUTPUT_LOGITS,
      probs: OUTPUT_LOGITS.map((d, i) => ({ token: d.token, prob: probs[i] })),
      predicted: 'on',
    } as OutputOutput,
    formula: 'P(w_t \\mid w_{<t}) = \\text{softmax}(h_t W_E^\\top)',
    conceptLink: 'language-model',
  },
];
