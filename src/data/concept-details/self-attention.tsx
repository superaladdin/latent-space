import IntuitionBlock from "@/components/concepts/IntuitionBlock";
import MathFormula from "@/components/concepts/MathFormula";
import CodeExample from "@/components/concepts/CodeExample";
import MisconceptionBlock from "@/components/concepts/MisconceptionBlock";
import RelatedLinks from "@/components/concepts/RelatedLinks";

export const selfAttentionDetail = {
  id: "self-attention",
  nameZh: "自注意力",
  nameEn: "Self-Attention",
  layer: 3 as const,
  definition:
    '让序列中每个位置都能动态地"关注"其他所有位置，并根据关注权重聚合信息的机制。自注意力是 Transformer 的核心，解决了 RNN 无法并行且长距依赖衰减的问题。',
  sections: [
    {
      title: "直觉解释",
      content: (
        <div className="space-y-4">
          <IntuitionBlock
            icon="🔍"
            analogy="自注意力是词语的'上下文侦探'"
            explanation="处理句子'The animal didn't cross the street because it was too tired'时，'it'指代什么？是'animal'还是'street'？自注意力机制让模型在处理'it'时，动态计算它与句子中每个词的相关性得分，然后'加权阅读'所有词的信息——相关性高的词贡献更多，最终正确推断'it'指'animal'。"
          />
          <IntuitionBlock
            icon="🎭"
            analogy="像多人投票决定词义"
            explanation="每个 Token 问：'我现在的含义应该受哪些词影响？'然后对所有 Token 进行加权投票——'bank'在'river bank'中向'river'投更多票，在'bank account'中向'money'投更多票。这就是上下文敏感的词义消歧。"
          />
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-sm font-semibold mb-3" style={{ color: "#1a1a2e" }}>与 RNN 的根本区别</p>
            <div className="grid grid-cols-2 gap-4 text-xs" style={{ color: "#4a4a5a" }}>
              <div className="rounded-lg p-3" style={{ backgroundColor: "#FEF3C720", border: "1px solid #F59E0B30" }}>
                <p className="font-semibold mb-1" style={{ color: "#92400E" }}>RNN（顺序处理）</p>
                <p>Token 1 → 2 → 3 → 4，远距离信号需要穿越中间 Token，容易衰减。无法并行，训练慢。</p>
              </div>
              <div className="rounded-lg p-3" style={{ backgroundColor: "#ECFDF520", border: "1px solid #10B98130" }}>
                <p className="font-semibold mb-1" style={{ color: "#065F46" }}>Self-Attention（全局并行）</p>
                <p>每个 Token 同时看到所有其他 Token，路径长度恒为 O(1)。完全可并行，训练快。</p>
              </div>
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
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>Scaled Dot-Product Attention 核心公式</p>
            <div className="text-center">
              <MathFormula
                display
                formula="\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V"
              />
            </div>
            <div className="mt-4 space-y-2 text-xs" style={{ color: "#4a4a5a" }}>
              <p><strong style={{ color: "#6366F1" }}>Q（Query）：</strong>当前 Token 想要查找什么信息</p>
              <p><strong style={{ color: "#6366F1" }}>K（Key）：</strong>每个 Token 提供什么索引信息</p>
              <p><strong style={{ color: "#6366F1" }}>V（Value）：</strong>每个 Token 实际携带的内容</p>
              <p><strong style={{ color: "#6366F1" }}>√d_k 缩放：</strong>防止点积过大导致 softmax 梯度消失</p>
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>Q/K/V 的投影</p>
            <MathFormula
              display
              formula="Q = XW^Q, \quad K = XW^K, \quad V = XW^V"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              输入 X 通过三个独立的线性投影得到 Q、K、V。这三个权重矩阵 W^Q、W^K、W^V 是可训练参数，学习"如何查询"和"如何被查询"。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>注意力权重的含义</p>
            <MathFormula
              display
              formula="\alpha_{ij} = \frac{\exp(q_i \cdot k_j / \sqrt{d_k})}{\sum_{l=1}^{n} \exp(q_i \cdot k_l / \sqrt{d_k})}"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              α_ij 是 Token i 对 Token j 的注意力权重（0~1，所有 j 求和为 1）。权重越大，Token j 对 Token i 的输出贡献越多。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "代码示例",
      content: (
        <CodeExample
          title="self_attention.py"
          language="python"
          code={`import torch
import torch.nn as nn
import math

class SelfAttention(nn.Module):
    def __init__(self, d_model: int, d_k: int):
        super().__init__()
        self.d_k = d_k
        self.W_q = nn.Linear(d_model, d_k, bias=False)  # Query 投影
        self.W_k = nn.Linear(d_model, d_k, bias=False)  # Key 投影
        self.W_v = nn.Linear(d_model, d_k, bias=False)  # Value 投影

    def forward(self, x, mask=None):
        # x: (batch, seq_len, d_model)
        Q = self.W_q(x)   # (batch, seq_len, d_k)
        K = self.W_k(x)   # (batch, seq_len, d_k)
        V = self.W_v(x)   # (batch, seq_len, d_k)

        # 计算注意力得分
        scores = Q @ K.transpose(-2, -1)          # (batch, seq, seq)
        scores = scores / math.sqrt(self.d_k)     # 缩放，防止梯度消失

        # 可选：掩码（decoder 中防止看到未来）
        if mask is not None:
            scores = scores.masked_fill(mask == 0, float('-inf'))

        # Softmax 转为概率分布
        attn_weights = torch.softmax(scores, dim=-1)  # 每行和为1

        # 加权聚合 Value
        out = attn_weights @ V   # (batch, seq_len, d_k)
        return out, attn_weights

# 使用示例
d_model, d_k = 512, 64
attn = SelfAttention(d_model, d_k)

batch_size, seq_len = 2, 10
x = torch.randn(batch_size, seq_len, d_model)

output, weights = attn(x)
print(f"输入形状:  {x.shape}")         # (2, 10, 512)
print(f"输出形状:  {output.shape}")    # (2, 10, 64)
print(f"注意力权重: {weights.shape}") # (2, 10, 10) — 每个token对其他token的注意力

# 可视化哪些token在互相关注
import matplotlib.pyplot as plt
plt.imshow(weights[0].detach().numpy(), cmap='Blues')
plt.title("Self-Attention Weights")
plt.xlabel("Key Tokens")
plt.ylabel("Query Tokens")`}
        />
      ),
    },
    {
      title: "常见误解",
      content: (
        <MisconceptionBlock
          items={[
            {
              myth: "注意力权重直接等于词语的重要性",
              reality: "注意力权重反映的是'Token i 从 Token j 获取多少信息'，不等于 Token j 的重要性。一个 Token 可能对许多 Token 都有一点点注意力（分散），而不是集中于最重要的词。",
            },
            {
              myth: "每个注意力头关注同样的模式",
              reality: "多头注意力的不同头会学习捕捉不同类型的关系——有的头关注句法依赖（主谓宾），有的头关注共指（'it'指什么），有的头关注位置邻近性。这是多头设计的核心价值。",
            },
            {
              myth: "Self-Attention 计算复杂度是 O(n)，跟 RNN 一样",
              reality: "Self-Attention 的计算复杂度是 O(n²·d)，因为每个 Token 都要和其他所有 Token 计算相似度。这是 Transformer 处理长序列的瓶颈，促生了 FlashAttention、线性注意力等优化。",
            },
          ]}
        />
      ),
    },
    {
      title: "关联概念与延伸阅读",
      content: (
        <RelatedLinks
          relatedIds={["dot-product", "softmax", "matrix-multiply", "qkv", "multi-head", "masked-attention"]}
          readings={[
            {
              label: "Attention Is All You Need（原论文）",
              href: "https://arxiv.org/abs/1706.03762",
              note: "Vaswani et al., 2017",
            },
            {
              label: "The Illustrated Transformer — Jay Alammar",
              href: "https://jalammar.github.io/illustrated-transformer/",
              note: "最佳图解教程",
            },
            {
              label: "3Blue1Brown: Attention in Transformers",
              href: "https://www.3blue1brown.com/lessons/attention",
              note: "优秀的视频讲解",
            },
            {
              label: "FlashAttention 论文",
              href: "https://arxiv.org/abs/2205.14135",
              note: "IO 感知的高效注意力实现",
            },
          ]}
        />
      ),
    },
  ],
};
