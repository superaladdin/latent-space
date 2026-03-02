import IntuitionBlock from "@/components/concepts/IntuitionBlock";
import MathFormula from "@/components/concepts/MathFormula";
import CodeExample from "@/components/concepts/CodeExample";
import MisconceptionBlock from "@/components/concepts/MisconceptionBlock";
import RelatedLinks from "@/components/concepts/RelatedLinks";

export const embeddingDetail = {
  id: "embedding",
  nameZh: "嵌入",
  nameEn: "Embedding",
  layer: 2 as const,
  definition:
    "将离散的符号（词、Token、图像块）映射为连续稠密向量的技术。嵌入是连接离散世界（文字、类别）与连续向量空间（数学运算）的桥梁。",
  sections: [
    {
      title: "直觉解释",
      content: (
        <div className="space-y-4">
          <IntuitionBlock
            icon="🌍"
            analogy="嵌入是一张'语义地图'"
            explanation="想象把所有英语单词投影到一张地图上：语义相似的词聚集在一起。'dog'和'cat'相邻，'king'和'queen'相邻，'Paris'和'France'距离，等于'Tokyo'和'Japan'的距离。嵌入就是这张高维语义地图的坐标系统。"
          />
          <IntuitionBlock
            icon="🎨"
            analogy="词嵌入是给文字上色"
            explanation="原始词汇表是离散的：'apple' = ID 1523，'orange' = ID 1524。这些 ID 没有内在关系，ID 1523 和 1524 不比 ID 1523 和 9000 更'相似'。嵌入给每个 ID 分配了一个有意义的坐标，使得语义相似的词在空间中也相近。"
          />
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-sm leading-relaxed" style={{ color: "#4a4a5a" }}>
              <strong style={{ color: "#1a1a2e" }}>为什么不用 one-hot 编码？</strong>
              One-hot 向量（[0,0,...,1,...,0]）有两个致命缺陷：① 维度等于词汇表大小（GPT-4 词表约 10 万），极其稀疏；② 任意两个词的距离相同，完全丢失了语义信息。嵌入用 512~4096 维的稠密向量解决了这两个问题。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "数学表达",
      content: (
        <div className="space-y-6">
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>嵌入层（查表操作）</p>
            <MathFormula
              display
              formula="\mathbf{e} = \mathbf{E}[i] \in \mathbb{R}^d, \quad \mathbf{E} \in \mathbb{R}^{|V| \times d}"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              E 是嵌入矩阵（词表大小 × 嵌入维度），给定 Token ID i，直接取出第 i 行。这是一个查表操作，等价于 one-hot 向量与 E 的矩阵乘法。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>Word2Vec Skip-gram 目标函数</p>
            <MathFormula
              display
              formula="\mathcal{L} = \sum_{(w, c) \in D} \log \sigma(\mathbf{v}_w \cdot \mathbf{v}_c) + \sum_{(w, c') \in D'} \log \sigma(-\mathbf{v}_w \cdot \mathbf{v}_{c'})"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              让真实上下文对的点积大（相似），负采样对的点积小（不相似）。训练完成后，语义相似的词自然在空间中聚集。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>Transformer 中的嵌入缩放</p>
            <MathFormula
              display
              formula="\mathbf{x} = \mathbf{E}[i] \cdot \sqrt{d_{\text{model}}} + \text{PE}(pos)"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              原始 Transformer 将嵌入向量乘以 √d_model（防止向量太小），再加上位置编码 PE，得到最终的输入表示。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "代码示例",
      content: (
        <CodeExample
          title="embedding.py"
          language="python"
          code={`import torch
import torch.nn as nn

# 嵌入层定义
vocab_size = 50000       # 词表大小
embed_dim = 512          # 嵌入维度（GPT-2: 768, GPT-3: 12288）

embedding = nn.Embedding(vocab_size, embed_dim)
# 内部存储: weight 矩阵 shape = (50000, 512)

# 前向传播（本质是查表）
token_ids = torch.tensor([42, 1523, 9000])   # 3个token的ID
embeds = embedding(token_ids)
# shape: (3, 512) — 每个ID对应一行512维向量

print(f"嵌入矩阵大小: {embedding.weight.shape}")
print(f"输出形状: {embeds.shape}")

# 等价写法（矩阵乘法视角）
one_hot = torch.zeros(3, vocab_size)
one_hot[0, 42] = 1.0
one_hot[1, 1523] = 1.0
one_hot[2, 9000] = 1.0

embeds_manual = one_hot @ embedding.weight  # 与 embedding(token_ids) 等价

# 检查语义关系（使用预训练嵌入）
# king - man + woman ≈ queen
from gensim.models import KeyedVectors

model = KeyedVectors.load_word2vec_format('word2vec.bin', binary=True)
king  = model['king']
man   = model['man']
woman = model['woman']

result = king - man + woman

# 寻找最近邻（余弦相似度）
similar = model.similar_by_vector(result, topn=3)
# 通常返回: [('queen', 0.76), ('monarch', 0.71), ('princess', 0.68)]

# Transformer 中的位置嵌入叠加
d_model = 512
token_embed = embedding(token_ids)
pos_embed = positional_encoding(seq_len=3, d_model=d_model)
x = token_embed * (d_model ** 0.5) + pos_embed  # 缩放 + 位置编码`}
        />
      ),
    },
    {
      title: "常见误解",
      content: (
        <MisconceptionBlock
          items={[
            {
              myth: "嵌入是一个固定的字典，训练完就不变了",
              reality: "大多数现代 LLM 中，嵌入矩阵是可训练参数，会在预训练过程中持续更新。而且 Transformer 的上下文嵌入（每个 token 的最终表示）每次推理都不同——同一个词在不同句子中有不同的向量。",
            },
            {
              myth: "嵌入只用于词语，不能用于其他类型的数据",
              reality: "嵌入思想极为通用：图像 patch（ViT）、音频帧、分子图（GNN）、用户 ID（推荐系统）、代码 token——万物皆可嵌入，只要能定义一个有意义的空间结构。",
            },
            {
              myth: "嵌入向量每个维度代表一个可解释的语义属性",
              reality: "大多数情况下，单个维度没有直接含义。但研究发现，某些维度确实对应可解释特征（如性别、地名等），这是 可解释性研究的热点领域。",
            },
          ]}
        />
      ),
    },
    {
      title: "关联概念与延伸阅读",
      content: (
        <RelatedLinks
          relatedIds={["vector", "vector-space", "tokenization", "positional-encoding", "rag", "vector-db"]}
          readings={[
            {
              label: "Word2Vec 原论文",
              href: "https://arxiv.org/abs/1301.3781",
              note: "Mikolov et al., 2013",
            },
            {
              label: "The Illustrated Word2Vec — Jay Alammar",
              href: "https://jalammar.github.io/illustrated-word2vec/",
              note: "最佳可视化教程",
            },
            {
              label: "Understanding Embeddings — Simon Willison",
              href: "https://simonwillison.net/2023/Oct/23/embeddings/",
              note: "实用视角的深入讲解",
            },
          ]}
        />
      ),
    },
  ],
};
