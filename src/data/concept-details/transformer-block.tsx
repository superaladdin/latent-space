import IntuitionBlock from "@/components/concepts/IntuitionBlock";
import MathFormula from "@/components/concepts/MathFormula";
import CodeExample from "@/components/concepts/CodeExample";
import MisconceptionBlock from "@/components/concepts/MisconceptionBlock";
import RelatedLinks from "@/components/concepts/RelatedLinks";

export const transformerBlockDetail = {
  id: "transformer-block",
  nameZh: "Transformer 块",
  nameEn: "Transformer Block",
  layer: 3 as const,
  definition:
    "Transformer 的基本构建单元，由多头自注意力层 + 前馈网络层组成，每层都有残差连接和层归一化。多个 Transformer 块堆叠形成完整的 Transformer 模型。",
  sections: [
    {
      title: "直觉解释",
      content: (
        <div className="space-y-4">
          <IntuitionBlock
            icon="🏗️"
            analogy="Transformer 块是一个信息加工厂"
            explanation="每个 Transformer 块做两件事：① 注意力层让每个 Token 从所有 Token 那里收集信息（'我需要关注什么？'）；② 前馈网络独立处理每个 Token（'我用这些信息做什么推断？'）。GPT-3 有 96 个这样的块串联——每一层都在抽象层次更高的语义空间中重新表示输入。"
          />
          <IntuitionBlock
            icon="🔄"
            analogy="残差连接是信息的'高速公路'"
            explanation="想象一条主干道（残差连接）和一条旁路（注意力/FFN 层）。信息既可以沿主干道直接通过，也可以经旁路处理后加回来。好处：深层网络的梯度可以直接沿主干道回流，不会消失。这让 GPT-3 的 96 层堆叠成为可能。"
          />
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-sm font-semibold mb-4" style={{ color: "#1a1a2e" }}>完整数据流（以 GPT 解码器块为例）</p>
            <div className="space-y-2 text-xs" style={{ color: "#4a4a5a", fontFamily: "var(--font-jetbrains-mono)" }}>
              {[
                { step: "x", label: "输入嵌入向量", color: "#10B981" },
                { step: "x + MHA(LN(x))", label: "多头注意力 + 残差", color: "#3B82F6" },
                { step: "x + FFN(LN(x))", label: "前馈网络 + 残差", color: "#6366F1" },
                { step: "输出", label: "下一块的输入（或最终输出）", color: "#8B5CF6" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg" style={{ backgroundColor: `${item.color}10` }}>
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <code style={{ color: item.color }}>{item.step}</code>
                  <span className="ml-auto" style={{ color: "#4a4a5a", fontFamily: "var(--font-inter)" }}>→ {item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "数学表达",
      content: (
        <div className="space-y-6">
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>完整 Transformer 块（Pre-LN 变体，现代 LLM 常用）</p>
            <MathFormula
              display
              formula="\mathbf{h} = \mathbf{x} + \text{MHA}(\text{LayerNorm}(\mathbf{x}))"
            />
            <MathFormula
              display
              formula="\mathbf{y} = \mathbf{h} + \text{FFN}(\text{LayerNorm}(\mathbf{h}))"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              Pre-LN（先归一化再计算）比原论文的 Post-LN 训练更稳定，被 GPT-3、LLaMA 等大多数现代 LLM 采用。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>前馈网络（FFN）</p>
            <MathFormula
              display
              formula="\text{FFN}(\mathbf{x}) = W_2 \cdot \text{GELU}(W_1 \mathbf{x} + \mathbf{b}_1) + \mathbf{b}_2"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              FFN 先将维度从 d_model 扩展到 4·d_model（或更大），通过 GELU 激活，再压缩回 d_model。这种扩展-激活-压缩是学习复杂映射的关键，约占 Transformer 参数量的 2/3。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>Layer Normalization</p>
            <MathFormula
              display
              formula="\text{LayerNorm}(\mathbf{x}) = \frac{\mathbf{x} - \mu}{\sigma + \epsilon} \cdot \boldsymbol{\gamma} + \boldsymbol{\beta}"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              对每个样本的所有特征维度做归一化（而不是 BatchNorm 对每个特征在批次上归一化）。γ 和 β 是可学习的缩放/偏移参数，允许模型恢复归一化前的表达能力。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "代码示例",
      content: (
        <CodeExample
          title="transformer_block.py"
          language="python"
          code={`import torch
import torch.nn as nn
import math

class MultiHeadAttention(nn.Module):
    def __init__(self, d_model: int, n_heads: int):
        super().__init__()
        assert d_model % n_heads == 0
        self.d_k = d_model // n_heads
        self.n_heads = n_heads
        self.W_q = nn.Linear(d_model, d_model)
        self.W_k = nn.Linear(d_model, d_model)
        self.W_v = nn.Linear(d_model, d_model)
        self.W_o = nn.Linear(d_model, d_model)   # 输出投影

    def forward(self, x, mask=None):
        B, T, C = x.shape
        # 拆分多头
        Q = self.W_q(x).view(B, T, self.n_heads, self.d_k).transpose(1, 2)
        K = self.W_k(x).view(B, T, self.n_heads, self.d_k).transpose(1, 2)
        V = self.W_v(x).view(B, T, self.n_heads, self.d_k).transpose(1, 2)
        # (B, n_heads, T, d_k)

        attn = (Q @ K.transpose(-2, -1)) / math.sqrt(self.d_k)
        if mask is not None:
            attn = attn.masked_fill(mask == 0, float('-inf'))
        attn = torch.softmax(attn, dim=-1)
        out = attn @ V                              # (B, n_heads, T, d_k)
        out = out.transpose(1, 2).reshape(B, T, C) # 合并多头
        return self.W_o(out)

class TransformerBlock(nn.Module):
    """完整的 Transformer 块（Pre-LN 版本）"""
    def __init__(self, d_model: int, n_heads: int, ffn_ratio: int = 4):
        super().__init__()
        self.ln1 = nn.LayerNorm(d_model)
        self.attn = MultiHeadAttention(d_model, n_heads)
        self.ln2 = nn.LayerNorm(d_model)
        # 前馈网络：d_model -> 4*d_model -> d_model
        self.ffn = nn.Sequential(
            nn.Linear(d_model, ffn_ratio * d_model),
            nn.GELU(),
            nn.Linear(ffn_ratio * d_model, d_model),
        )

    def forward(self, x, mask=None):
        # 残差 + 注意力
        x = x + self.attn(self.ln1(x), mask)
        # 残差 + 前馈
        x = x + self.ffn(self.ln2(x))
        return x

# 使用示例
d_model = 768   # GPT-2 small
n_heads = 12    # 每头维度 = 768/12 = 64
block = TransformerBlock(d_model, n_heads)

x = torch.randn(2, 64, d_model)    # batch=2, seq=64
output = block(x)

print(f"参数量: {sum(p.numel() for p in block.parameters()):,}")
# 约 7M 参数（GPT-2 有 12 个这样的块 → 约 85M 参数）

# 堆叠 N 个块
N_LAYERS = 12
gpt2_small = nn.Sequential(*[TransformerBlock(d_model, n_heads) for _ in range(N_LAYERS)])`}
        />
      ),
    },
    {
      title: "常见误解",
      content: (
        <MisconceptionBlock
          items={[
            {
              myth: "更多层的 Transformer 一定更好",
              reality: "层数增加会带来：①训练不稳定（没有 Pre-LN 和残差时尤其如此），②计算成本平方增长，③收益递减。实践中需要权衡层数、宽度（d_model）、注意力头数，以及数据和计算预算。",
            },
            {
              myth: "LayerNorm 只是一个归一化技巧，可以省略",
              reality: "LayerNorm 对训练稳定性至关重要。没有 LayerNorm，深层 Transformer 的梯度容易爆炸或消失，训练无法收敛。它同时加速了训练收敛速度，是 Transformer 不可或缺的组件。",
            },
            {
              myth: "FFN 只是附加的全连接层，注意力才是核心",
              reality: "研究表明 FFN 存储了模型的'知识'（事实记忆），而注意力层负责'路由'信息。两者缺一不可：只有注意力层的模型缺乏知识存储能力，只有 FFN 的模型无法捕捉序列关系。",
            },
          ]}
        />
      ),
    },
    {
      title: "关联概念与延伸阅读",
      content: (
        <RelatedLinks
          relatedIds={["multi-head", "ffn", "residual", "layer-norm", "encoder-decoder", "pretraining"]}
          readings={[
            {
              label: "Attention Is All You Need",
              href: "https://arxiv.org/abs/1706.03762",
              note: "Section 3 详细描述了 Transformer Block 架构",
            },
            {
              label: "The Illustrated Transformer — Jay Alammar",
              href: "https://jalammar.github.io/illustrated-transformer/",
              note: "最佳图解，建议必读",
            },
            {
              label: "Transformer Circuits Thread — Anthropic",
              href: "https://transformer-circuits.pub/",
              note: "Transformer 内部机制深度研究",
            },
            {
              label: "GPT in 60 Lines of NumPy",
              href: "https://jaykmody.com/blog/gpt-from-scratch/",
              note: "从零实现 GPT，深入理解架构",
            },
          ]}
        />
      ),
    },
  ],
};
