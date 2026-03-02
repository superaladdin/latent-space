import IntuitionBlock from "@/components/concepts/IntuitionBlock";
import MathFormula from "@/components/concepts/MathFormula";
import CodeExample from "@/components/concepts/CodeExample";
import MisconceptionBlock from "@/components/concepts/MisconceptionBlock";
import RelatedLinks from "@/components/concepts/RelatedLinks";

export const vectorDetail = {
  id: "vector",
  nameZh: "向量",
  nameEn: "Vector",
  layer: 1 as const,
  definition:
    "在多维空间中有大小和方向的量，是表示数据的基本单位。机器学习中几乎所有数据——词语、图像、用户偏好——最终都被表示为向量。",
  sections: [
    {
      title: "直觉解释",
      content: (
        <div className="space-y-4">
          <IntuitionBlock
            icon="🗺️"
            analogy="向量就是 GPS 坐标"
            explanation="在北京，你的位置可以用 (116.4°E, 39.9°N) 两个数字精确描述。同理，机器学习中'猫'这个词的含义可以用一个 768 维的向量描述——每个维度捕捉不同的语义属性，如'有生命的程度'、'可爱程度'、'常见度'等。"
          />
          <IntuitionBlock
            icon="🎵"
            analogy="向量是意义的坐标"
            explanation="想象一个音乐推荐系统：每首歌是一个向量，维度是'节奏感'、'悲伤程度'、'电子程度'……两首歌的向量越接近，它们就越相似。这就是为什么 Spotify 能推荐你喜欢的歌——它计算你历史歌曲向量的质心，寻找最近邻。"
          />
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-sm leading-relaxed" style={{ color: "#4a4a5a" }}>
              <strong style={{ color: "#1a1a2e" }}>为什么向量如此重要？</strong>
              计算机不理解文字或图像，但它能做数学运算。将任何数据映射为向量，就可以用数学运算（加减乘除、距离计算）来表达语义关系。这是整个深度学习的基础哲学：<em>万物皆可嵌入</em>。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "数学表达",
      content: (
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm leading-relaxed" style={{ color: "#4a4a5a" }}>
              一个 <em>n</em> 维向量是 n 个实数的有序列表：
            </p>
            <div className="rounded-xl p-5 text-center overflow-x-auto" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
              <MathFormula
                display
                formula="\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix} \in \mathbb{R}^n"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl p-4" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
              <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>向量加法（语义叠加）</p>
              <div className="text-center">
                <MathFormula display formula="\mathbf{king} - \mathbf{man} + \mathbf{woman} \approx \mathbf{queen}" />
              </div>
              <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>Word2Vec 中最著名的例子，说明语义关系在向量空间中是线性的。</p>
            </div>
            <div className="rounded-xl p-4" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
              <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>L2 范数（向量长度）</p>
              <div className="text-center">
                <MathFormula display formula="\|\mathbf{v}\|_2 = \sqrt{\sum_{i=1}^{n} v_i^2}" />
              </div>
              <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>衡量向量的"大小"，归一化后可消除幅度差异，只关注方向。</p>
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>点积（相似度核心）</p>
            <div className="text-center">
              <MathFormula display formula="\mathbf{u} \cdot \mathbf{v} = \sum_{i=1}^{n} u_i v_i = \|\mathbf{u}\| \|\mathbf{v}\| \cos\theta" />
            </div>
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              点积同时编码了两个信息：①向量的长度乘积，②它们之间夹角的余弦值。Transformer 中的注意力机制就是大量的点积运算。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "代码示例",
      content: (
        <CodeExample
          title="vector_basics.py"
          language="python"
          code={`import numpy as np
import torch

# 创建向量
v = np.array([1.0, 2.0, 3.0])           # 3D 向量
word_vec = np.random.randn(768)           # 768维词向量（BERT维度）

# 向量运算
u = np.array([4.0, 5.0, 6.0])
add = u + v              # 向量加法
scale = 2.0 * v          # 标量乘法

# L2 范数（向量长度）
norm = np.linalg.norm(v)                  # sqrt(1² + 2² + 3²) = 3.742

# 单位向量（归一化）
unit_v = v / norm                         # 长度为1，只保留方向

# 点积（相似度）
dot = np.dot(u, v)                        # = 1*4 + 2*5 + 3*6 = 32
cos_sim = dot / (np.linalg.norm(u) * norm)  # 余弦相似度

print(f"点积: {dot}")
print(f"余弦相似度: {cos_sim:.4f}")

# PyTorch 版本（GPU 加速）
v_tensor = torch.tensor([1.0, 2.0, 3.0])
u_tensor = torch.tensor([4.0, 5.0, 6.0])

dot_torch = torch.dot(v_tensor, u_tensor)  # = 32.0

# 模拟 king - man + woman ≈ queen（简化版）
king   = np.array([0.8, 0.1, 0.9, 0.2])   # [权力,女性,皇室,普通]
man    = np.array([0.1, 0.1, 0.1, 0.8])
woman  = np.array([0.1, 0.9, 0.1, 0.8])

queen = king - man + woman
print(f"queen ≈ {queen}")  # [0.8, 0.9, 0.9, 0.2] — 高权力+女性+皇室`}
        />
      ),
    },
    {
      title: "常见误解",
      content: (
        <MisconceptionBlock
          items={[
            {
              myth: "向量只是一组数字，没什么特别的",
              reality: "向量的关键是它定义了一个空间中的位置，这个空间具有特定的几何结构（距离、方向、角度）。正是这种几何结构让'king - man + woman ≈ queen'成为可能。",
            },
            {
              myth: "维度越高越好",
              reality: "高维向量有更强的表达能力，但也带来'维度诅咒'——高维空间中所有点都近似等距，余弦相似度失效。实践中 128~4096 维是常见选择，需要权衡。",
            },
            {
              myth: "向量的每个维度有明确的语义含义",
              reality: "学习出的词向量维度通常没有直接可解释的含义，是多个特征的混合编码。PCA/t-SNE 降维后才能看到一些聚类模式。",
            },
          ]}
        />
      ),
    },
    {
      title: "关联概念与延伸阅读",
      content: (
        <RelatedLinks
          relatedIds={["vector-space", "dot-product", "cosine-similarity", "embedding", "matrix"]}
          readings={[
            {
              label: "Word2Vec 原论文（Mikolov et al., 2013）",
              href: "https://arxiv.org/abs/1301.3781",
              note: "词向量的开山之作",
            },
            {
              label: "The Illustrated Word2Vec — Jay Alammar",
              href: "https://jalammar.github.io/illustrated-word2vec/",
              note: "极佳的可视化解释",
            },
            {
              label: "3Blue1Brown: Vectors",
              href: "https://www.3blue1brown.com/topics/linear-algebra",
              note: "线性代数的几何直觉",
            },
          ]}
        />
      ),
    },
  ],
};
