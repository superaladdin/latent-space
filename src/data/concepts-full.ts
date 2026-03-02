export interface ConceptDetailData {
  id: string;
  nameZh: string;
  nameEn: string;
  layer: 1 | 2 | 3 | 4 | 5;
  oneLiner: string;
  prerequisites: string[];
  intuition: {
    analogy: string;
    explanation: string;
  };
  math?: {
    formulas: { latex: string; description: string }[];
  };
  code?: {
    language: string;
    snippet: string;
    explanation: string;
  };
  misconceptions: {
    myth: string;
    reality: string;
  }[];
  relatedConcepts: string[];
  furtherReading: {
    title: string;
    url: string;
    type: string;
  }[];
}

export const conceptsFull: ConceptDetailData[] = [
  // ─── Layer 1: 数学地基 ───────────────────────────────────────────────────────
  {
    id: 'vector',
    nameZh: '向量',
    nameEn: 'Vector',
    layer: 1,
    oneLiner: '带方向的数字列表，是所有数据表示的起点',
    prerequisites: [],
    intuition: {
      analogy: '把向量想象成从原点出发的箭头',
      explanation: '就像 GPS 用经纬度精确定位地球上任意一点，向量用一组数字精确定位"概念空间"中的任意含义。两个词义相近的词，它们的向量箭头方向也相近。',
    },
    math: {
      formulas: [
        {
          latex: '\\mathbf{v} = [v_1, v_2, \\ldots, v_n]^\\top \\in \\mathbb{R}^n',
          description: 'n 维向量：n 个实数按列排列，每个维度对应一个特征',
        },
        {
          latex: '|\\mathbf{v}| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}',
          description: '向量的 L2 范数（长度）：各分量平方和的平方根',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np

# 创建词向量（示意：4维简化表示）
word_king  = np.array([0.9, 0.1, 0.8, 0.05])
word_queen = np.array([0.85, 0.9, 0.75, 0.05])
word_man   = np.array([0.9, 0.05, 0.2, 0.05])

# 基本属性
print("维度:", word_king.shape)           # (4,)
print("L2范数:", np.linalg.norm(word_king))

# 向量运算：语义类比 king - man + woman ≈ queen
word_woman = np.array([0.85, 0.95, 0.2, 0.05])
analogy = word_king - word_man + word_woman
print("类比结果:", analogy)
print("与queen的距离:", np.linalg.norm(analogy - word_queen))`,
      explanation: '展示向量的基本操作：创建、范数计算和经典的词语类比运算',
    },
    misconceptions: [
      {
        myth: '向量只是数学工具，与现实无关',
        reality: 'AI 中词、图像、音频都被表示为向量，所有神经网络运算都建立在向量代数之上',
      },
      {
        myth: '维度越多越好',
        reality: '过高维度会导致维度灾难，需要指数级更多数据，距离度量也会失效',
      },
    ],
    relatedConcepts: ['embedding', 'cosine-similarity', 'high-dim'],
    furtherReading: [
      {
        title: '3Blue1Brown: Vectors — What even are they?',
        url: 'https://www.youtube.com/watch?v=fNk_zzaMoSs',
        type: 'Video',
      },
      {
        title: 'Word2Vec Explained (Illustrated)',
        url: 'https://jalammar.github.io/illustrated-word2vec/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'vector-space',
    nameZh: '向量空间',
    nameEn: 'Vector Space',
    layer: 1,
    oneLiner: '向量生活的数学宇宙，定义了合法的运算规则',
    prerequisites: ['vector'],
    intuition: {
      analogy: '把向量空间想象成一张无限延伸的坐标纸',
      explanation: '向量空间就像一个严格遵守规则的宇宙：任意两个向量相加还在这个空间内，任意向量乘以一个数还在空间内。词嵌入空间让"国王-男人+女人=女王"这样的语义运算成为可能。',
    },
    math: {
      formulas: [
        {
          latex: '\\mathbf{u} + \\mathbf{v} \\in V, \\quad \\forall \\mathbf{u}, \\mathbf{v} \\in V',
          description: '加法封闭性：空间内任意两个向量之和仍在空间内',
        },
        {
          latex: 'c \\cdot \\mathbf{v} \\in V, \\quad \\forall c \\in \\mathbb{R}, \\mathbf{v} \\in V',
          description: '标量乘法封闭性：向量乘以任意实数仍在空间内',
        },
        {
          latex: '\\text{span}(\\mathbf{v}_1, \\ldots, \\mathbf{v}_k) = \\left\\{ \\sum_{i=1}^k c_i \\mathbf{v}_i \\mid c_i \\in \\mathbb{R} \\right\\}',
          description: '张成空间：一组向量所有线性组合构成的子空间',
        },
      ],
    },
    misconceptions: [
      {
        myth: '向量空间必须是三维的',
        reality: 'GPT 使用的嵌入空间常达 12288 维，向量空间可以是任意有限甚至无限维',
      },
      {
        myth: '所有向量空间都长一样',
        reality: '不同的基（坐标系）描述同一空间，PCA 等降维方法本质上是换一组更好的基',
      },
    ],
    relatedConcepts: ['embedding', 'high-dim', 'dimensionality-reduction'],
    furtherReading: [
      {
        title: '3Blue1Brown: Linear Algebra Series',
        url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
        type: 'Video',
      },
      {
        title: 'Immersive Linear Algebra',
        url: 'http://immersivemath.com/ila/index.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'matrix',
    nameZh: '矩阵',
    nameEn: 'Matrix',
    layer: 1,
    oneLiner: '向量的变换机器，神经网络权重的核心载体',
    prerequisites: ['vector'],
    intuition: {
      analogy: '把矩阵想象成一台坐标变换机器',
      explanation: '矩阵就像一个函数，把输入向量"扭曲"、"旋转"、"缩放"到新的位置。神经网络的每一层本质上就是一个矩阵乘法：把输入特征线性变换到新的特征表示。',
    },
    math: {
      formulas: [
        {
          latex: 'A \\in \\mathbb{R}^{m \\times n} = \\begin{bmatrix} a_{11} & \\cdots & a_{1n} \\\\ \\vdots & \\ddots & \\vdots \\\\ a_{m1} & \\cdots & a_{mn} \\end{bmatrix}',
          description: 'm×n 矩阵：m 行 n 列的数字阵列',
        },
        {
          latex: 'A^\\top_{ij} = A_{ji}',
          description: '转置矩阵：行列互换，(i,j) 位置的元素变为 (j,i)',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np

# 创建矩阵
W = np.array([[1, 2, 3],
              [4, 5, 6]])   # 2×3 权重矩阵
x = np.array([1, 0, -1])   # 3维输入向量

# 矩阵-向量乘法（线性变换）
y = W @ x
print("输入:", x, "形状:", x.shape)
print("输出:", y, "形状:", y.shape)  # (2,)

# 矩阵转置
print("转置形状:", W.T.shape)   # (3, 2)

# 矩阵乘矩阵
A = np.random.randn(4, 3)
B = np.random.randn(3, 5)
C = A @ B
print("A@B 形状:", C.shape)  # (4, 5)`,
      explanation: '演示矩阵作为线性变换的核心操作：乘法、转置和形状变化',
    },
    misconceptions: [
      {
        myth: '矩阵只是一张数字表格',
        reality: '矩阵代表线性变换，神经网络的"学习"本质是调整这些变换矩阵的参数',
      },
      {
        myth: '矩阵乘法可以随意交换顺序',
        reality: 'AB ≠ BA（一般情况），且要求左矩阵列数等于右矩阵行数，否则无法相乘',
      },
    ],
    relatedConcepts: ['matrix-multiply', 'self-attention', 'qkv'],
    furtherReading: [
      {
        title: '3Blue1Brown: Matrices as Linear Transformations',
        url: 'https://www.youtube.com/watch?v=kYB8IZa5AuE',
        type: 'Video',
      },
      {
        title: 'NumPy Linear Algebra Guide',
        url: 'https://numpy.org/doc/stable/reference/routines.linalg.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'matrix-multiply',
    nameZh: '矩阵乘法',
    nameEn: 'Matrix Multiplication',
    layer: 1,
    oneLiner: '神经网络前向传播的核心运算，线性变换的组合',
    prerequisites: ['matrix'],
    intuition: {
      analogy: '把矩阵乘法想象成流水线上连续的多道工序',
      explanation: '第一个矩阵的每一行与第二个矩阵的每一列做点积，就像每道工序"询问"原材料在各个特征维度上的情况，再综合输出新特征。Transformer 中 Q·K^T 这个关键操作就是矩阵乘法。',
    },
    math: {
      formulas: [
        {
          latex: '(AB)_{ij} = \\sum_{k=1}^{n} A_{ik} B_{kj}',
          description: '矩阵乘法定义：结果的 (i,j) 元素是 A 第 i 行与 B 第 j 列的点积',
        },
        {
          latex: 'A \\in \\mathbb{R}^{m \\times n},\\ B \\in \\mathbb{R}^{n \\times p} \\Rightarrow AB \\in \\mathbb{R}^{m \\times p}',
          description: '形状规则：(m×n) · (n×p) = (m×p)，内维度必须匹配',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np
import torch

# Transformer 中的注意力分数计算
seq_len, d_k = 4, 8

Q = torch.randn(seq_len, d_k)   # Query 矩阵
K = torch.randn(seq_len, d_k)   # Key 矩阵

# 注意力分数：矩阵乘法的核心应用
scores = Q @ K.T                # (4,8) @ (8,4) = (4,4)
print("注意力分数形状:", scores.shape)

# 缩放（防止梯度消失）
scores_scaled = scores / (d_k ** 0.5)

# numpy 中的批量矩阵乘法
batch = np.random.randn(32, 4, 8)   # batch_size=32
result = batch @ batch.transpose(0, 2, 1)  # (32,4,4)
print("批量注意力形状:", result.shape)`,
      explanation: '展示矩阵乘法在 Transformer 注意力机制中的核心应用',
    },
    misconceptions: [
      {
        myth: '矩阵乘法只是把数字相乘再相加，没什么特别',
        reality: '矩阵乘法是线性变换的组合，GPU 并行加速矩阵乘法是现代 AI 的算力基础',
      },
      {
        myth: '矩阵乘法满足交换律',
        reality: 'AB ≠ BA，顺序颠倒结果完全不同，这在 Transformer 中至关重要',
      },
    ],
    relatedConcepts: ['self-attention', 'neuron', 'qkv'],
    furtherReading: [
      {
        title: '3Blue1Brown: Matrix Multiplication as Composition',
        url: 'https://www.youtube.com/watch?v=XkY2DOUCWMU',
        type: 'Video',
      },
      {
        title: 'PyTorch matmul Documentation',
        url: 'https://pytorch.org/docs/stable/generated/torch.matmul.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'dot-product',
    nameZh: '点积',
    nameEn: 'Dot Product',
    layer: 1,
    oneLiner: '衡量两个向量有多"志同道合"的运算',
    prerequisites: ['vector'],
    intuition: {
      analogy: '把点积想象成两个人的"兴趣契合度"测量仪',
      explanation: '点积越大，两个向量越"朝着同一方向"——就像两个人的兴趣爱好高度重叠时契合度分数越高。自注意力机制用点积衡量每个词对其他词的"关注程度"。',
    },
    math: {
      formulas: [
        {
          latex: '\\mathbf{a} \\cdot \\mathbf{b} = \\sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \\cdots + a_n b_n',
          description: '点积定义：对应元素相乘后求和',
        },
        {
          latex: '\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}| |\\mathbf{b}| \\cos\\theta',
          description: '几何意义：两向量长度之积乘以夹角余弦，反映方向相似度',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np

# 词向量点积示例
cat  = np.array([0.8, 0.1, 0.9, 0.2])   # "猫"
dog  = np.array([0.7, 0.2, 0.85, 0.3])  # "狗"
car  = np.array([0.1, 0.9, 0.05, 0.8])  # "汽车"

# 计算点积
sim_cat_dog = np.dot(cat, dog)
sim_cat_car = np.dot(cat, car)
print(f"猫·狗 = {sim_cat_dog:.3f}")   # 较大（语义相近）
print(f"猫·车 = {sim_cat_car:.3f}")   # 较小（语义无关）

# 自注意力中的应用
query = np.array([1.0, 0.5, -0.3, 0.8])
keys  = np.random.randn(5, 4)   # 5个token的key
scores = keys @ query            # 每个key与query的点积
print("注意力分数:", scores)`,
      explanation: '演示点积衡量向量相似度，以及在自注意力中计算注意力分数的用法',
    },
    misconceptions: [
      {
        myth: '点积就是两个向量的乘法',
        reality: '点积结果是一个标量，而非向量；叉积才产生新向量，两者是完全不同的操作',
      },
      {
        myth: '点积大一定表示两个向量相似',
        reality: '点积受向量长度影响，长向量的点积天然偏大；余弦相似度才是纯方向相似度',
      },
    ],
    relatedConcepts: ['cosine-similarity', 'self-attention', 'matrix-multiply'],
    furtherReading: [
      {
        title: '3Blue1Brown: Dot Products and Duality',
        url: 'https://www.youtube.com/watch?v=LyGKycYT2v0',
        type: 'Video',
      },
      {
        title: 'Illustrated Self-Attention',
        url: 'https://towardsdatascience.com/illustrated-self-attention-2d627e33b20a',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'cosine-similarity',
    nameZh: '余弦相似度',
    nameEn: 'Cosine Similarity',
    layer: 1,
    oneLiner: '只看方向不看长度，纯粹衡量语义相似度',
    prerequisites: ['dot-product'],
    intuition: {
      analogy: '把余弦相似度想象成只关心指南针方向而忽略步伐大小',
      explanation: '两个人走路方向相同就是相似，不管步子迈多大。"跑步"和"运动"的向量可能长度不同，但方向相近，余弦相似度接近1；"猫"和"飞机"方向相差近90°，余弦相似度接近0。',
    },
    math: {
      formulas: [
        {
          latex: '\\cos(\\theta) = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}| |\\mathbf{b}|} = \\frac{\\sum_i a_i b_i}{\\sqrt{\\sum_i a_i^2} \\cdot \\sqrt{\\sum_i b_i^2}}',
          description: '余弦相似度：点积除以两向量长度之积，结果范围 [-1, 1]',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# 词向量（高维简化示意）
embeddings = {
    '猫':  np.array([0.8, 0.1, 0.9, 0.2, 0.7]),
    '狗':  np.array([0.75, 0.15, 0.85, 0.25, 0.65]),
    '汽车': np.array([0.1, 0.9, 0.05, 0.8, 0.1]),
}

def cos_sim(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

print("猫-狗:", f"{cos_sim(embeddings['猫'], embeddings['狗']):.4f}")
print("猫-车:", f"{cos_sim(embeddings['猫'], embeddings['汽车']):.4f}")

# 向量检索：找最相似的词
query = np.array([0.78, 0.12, 0.88, 0.22, 0.68])
sims = {k: cos_sim(query, v) for k, v in embeddings.items()}
best = max(sims, key=sims.get)
print(f"最相似: {best} ({sims[best]:.4f})")`,
      explanation: '计算词向量间余弦相似度，并实现简单的语义最近邻检索',
    },
    misconceptions: [
      {
        myth: '余弦相似度和欧式距离结果一样',
        reality: '欧式距离受向量长度影响，余弦相似度不受；对 TF-IDF 等长度差异大的场景影响显著',
      },
      {
        myth: '余弦相似度为负说明语义相反',
        reality: '负值仅表示向量夹角大于90°，具体语义关系取决于向量空间的训练方式',
      },
    ],
    relatedConcepts: ['dot-product', 'embedding', 'vector-db'],
    furtherReading: [
      {
        title: 'Understanding Cosine Similarity',
        url: 'https://www.machinelearningplus.com/nlp/cosine-similarity/',
        type: 'Blog',
      },
      {
        title: 'Sentence Transformers: Semantic Search',
        url: 'https://www.sbert.net/docs/usage/semantic_textual_similarity.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'softmax',
    nameZh: 'Softmax 函数',
    nameEn: 'Softmax',
    layer: 1,
    oneLiner: '把任意数字转成合法概率分布的"归一化神器"',
    prerequisites: ['vector'],
    intuition: {
      analogy: '把 Softmax 想象成把考试原始分数换算成班级排名百分比',
      explanation: '原始分数可以是负数或很大的数，但 Softmax 后每个值在 (0,1) 之间且总和为1，变成真正的概率。LLM 用 Softmax 把词汇表上的原始分数转成"下一个词是X的概率"。',
    },
    math: {
      formulas: [
        {
          latex: '\\text{softmax}(z_i) = \\frac{e^{z_i}}{\\sum_{j=1}^{K} e^{z_j}}',
          description: 'Softmax：对每个元素取指数，再除以所有元素指数之和',
        },
        {
          latex: '\\sum_{i=1}^{K} \\text{softmax}(z_i) = 1, \\quad \\text{softmax}(z_i) \\in (0, 1)',
          description: '输出满足概率公理：所有值为正且总和为1',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np
import torch
import torch.nn.functional as F

# 原始 logits（模型输出的原始分数）
logits = np.array([2.0, 1.0, 0.1, -1.0, 3.5])

# 手动实现 Softmax（数值稳定版本）
def softmax(z):
    z_shifted = z - np.max(z)   # 减去最大值防止溢出
    exp_z = np.exp(z_shifted)
    return exp_z / exp_z.sum()

probs = softmax(logits)
print("原始 logits:", logits)
print("Softmax 概率:", np.round(probs, 4))
print("概率总和:", probs.sum())   # 应为 1.0

# PyTorch 版本
t_logits = torch.tensor([2.0, 1.0, 0.1, -1.0, 3.5])
t_probs = F.softmax(t_logits, dim=0)
print("\\nPyTorch Softmax:", t_probs)`,
      explanation: '实现数值稳定的 Softmax，展示 logits 到概率分布的转换过程',
    },
    misconceptions: [
      {
        myth: 'Softmax 输出的最大值就是模型的"置信度"',
        reality: 'Softmax 概率会受温度参数影响，过于自信的模型往往在分布外数据上失败',
      },
      {
        myth: 'Softmax 可以随意用在任何激活函数位置',
        reality: 'Softmax 只适合最后输出层或注意力权重，中间层应用会导致梯度消失',
      },
    ],
    relatedConcepts: ['cross-entropy', 'temperature', 'self-attention'],
    furtherReading: [
      {
        title: 'CS231n: Softmax Classifier',
        url: 'https://cs231n.github.io/linear-classify/#softmax-classifier',
        type: 'Tutorial',
      },
      {
        title: 'PyTorch Softmax Documentation',
        url: 'https://pytorch.org/docs/stable/generated/torch.nn.Softmax.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'cross-entropy',
    nameZh: '交叉熵',
    nameEn: 'Cross-Entropy',
    layer: 1,
    oneLiner: '衡量预测概率分布与真实分布差距的损失函数',
    prerequisites: ['softmax'],
    intuition: {
      analogy: '把交叉熵想象成天气预报员的罚分系统',
      explanation: '如果预报员预测明天下雨概率99%，结果大晴天，罚分很高；若预测50%，结果下雨，罚分居中。LLM 训练时，正确词的预测概率越高，交叉熵损失越低，模型越好。',
    },
    math: {
      formulas: [
        {
          latex: 'H(p, q) = -\\sum_{i} p(i) \\log q(i)',
          description: '交叉熵：用预测分布 q 编码真实分布 p 所需的平均比特数',
        },
        {
          latex: '\\mathcal{L} = -\\log q(y_{\\text{true}}) = -\\log \\hat{p}_{y_{\\text{true}}}',
          description: '分类任务的交叉熵损失：仅与正确类别的预测概率有关',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np
import torch
import torch.nn as nn

# 场景：预测下一个词，词表大小为5
vocab_size = 5
true_token = 2   # 正确的下一个词是 token_id=2

# 模型输出的 logits
logits = torch.tensor([[1.5, 0.3, 2.8, -0.5, 0.1]])  # (1, 5)
target = torch.tensor([true_token])                     # (1,)

# PyTorch 交叉熵损失（内置 Softmax）
criterion = nn.CrossEntropyLoss()
loss = criterion(logits, target)
print(f"交叉熵损失: {loss.item():.4f}")

# 手动计算验证
probs = torch.softmax(logits[0], dim=0)
manual_loss = -torch.log(probs[true_token])
print(f"手动计算: {manual_loss.item():.4f}")
print(f"正确词概率: {probs[true_token].item():.4f}")`,
      explanation: '展示交叉熵损失的计算过程，理解为何最大化正确词概率等价于最小化交叉熵',
    },
    misconceptions: [
      {
        myth: '交叉熵和均方误差可以互换用于分类任务',
        reality: '交叉熵对错误预测有更强的惩罚梯度，分类任务用交叉熵收敛更快且效果更好',
      },
      {
        myth: '交叉熵损失为0说明模型完美',
        reality: '损失为0意味着模型对正确答案给出了概率1，这通常意味着过拟合',
      },
    ],
    relatedConcepts: ['softmax', 'loss-function', 'next-token'],
    furtherReading: [
      {
        title: 'Visual Information Theory: Cross-Entropy',
        url: 'https://colah.github.io/posts/2015-09-Visual-Information/',
        type: 'Blog',
      },
      {
        title: 'PyTorch CrossEntropyLoss',
        url: 'https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'high-dim',
    nameZh: '高维空间直觉',
    nameEn: 'High-Dimensional Space',
    layer: 1,
    oneLiner: '高维空间违反直觉，是 AI 研究的独特战场',
    prerequisites: ['vector-space'],
    intuition: {
      analogy: '想象从二维正方形到三维立方体，再到一万维超立方体',
      explanation: '随着维度增加，空间体积主要集中在"外壳"而非中心，随机采样的点相互之间距离趋于相等——这是"维度灾难"。GPT 在上万维空间中表示语义，这些维度共同编码词语的各种语言特征。',
    },
    math: {
      formulas: [
        {
          latex: 'V_n(r) = \\frac{\\pi^{n/2}}{\\Gamma(n/2 + 1)} r^n',
          description: 'n 维超球体积：随维度指数增长，但相对于外接超立方体趋近于0',
        },
        {
          latex: '\\lim_{n \\to \\infty} \\frac{\\|\\mathbf{x} - \\mathbf{y}\\|}{\\sqrt{n}} \\approx \\text{const}, \\quad \\mathbf{x}, \\mathbf{y} \\sim \\mathcal{U}([0,1]^n)',
          description: '维度灾难：高维随机点之间距离趋于集中，近邻搜索失效',
        },
      ],
    },
    misconceptions: [
      {
        myth: '高维空间只是低维空间的简单推广',
        reality: '高维空间有许多反直觉性质：大量体积在表面、随机向量近似正交、球体几乎没有内部',
      },
      {
        myth: '维度越多，机器学习模型越准确',
        reality: '高维稀疏数据需要指数级样本，过多特征会导致过拟合，需要降维或正则化',
      },
    ],
    relatedConcepts: ['dimensionality-reduction', 'embedding', 'vector-space'],
    furtherReading: [
      {
        title: 'The Curse of Dimensionality Explained',
        url: 'https://www.youtube.com/watch?v=QZ0DtNB4ifs',
        type: 'Video',
      },
      {
        title: 'Distill: Feature Visualization in High Dimensions',
        url: 'https://distill.pub/2017/feature-visualization/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'dimensionality-reduction',
    nameZh: '降维',
    nameEn: 'Dimensionality Reduction',
    layer: 1,
    oneLiner: '把高维数据压缩到低维，同时保留核心结构',
    prerequisites: ['high-dim'],
    intuition: {
      analogy: '把降维想象成把三维世界拍成一张二维照片',
      explanation: '照片丢失了深度信息，但保留了关键的视觉结构。PCA 找到数据变化最大的方向，t-SNE/UMAP 保留邻近关系。词嵌入可视化时，我们把 768 维压缩到2维，仍能看到语义聚类。',
    },
    math: {
      formulas: [
        {
          latex: 'X \\approx U_k \\Sigma_k V_k^\\top, \\quad U_k \\in \\mathbb{R}^{m \\times k}',
          description: 'SVD 截断分解：保留最大的 k 个奇异值，最优低秩近似',
        },
        {
          latex: '\\mathbf{z} = W^\\top \\mathbf{x}, \\quad W \\in \\mathbb{R}^{d \\times k}, \\quad k \\ll d',
          description: 'PCA 投影：把 d 维数据投影到 k 维主成分空间',
        },
      ],
    },
    misconceptions: [
      {
        myth: '降维一定会损失重要信息',
        reality: '如果数据本身存在低维结构（流形假设），降维反而能去除噪声，提升模型性能',
      },
      {
        myth: 'PCA 和 t-SNE 可以互换使用',
        reality: 'PCA 是线性全局结构保留，t-SNE 是非线性局部结构保留，可视化时前者不如后者',
      },
    ],
    relatedConcepts: ['high-dim', 'embedding', 'vector-space'],
    furtherReading: [
      {
        title: 'StatQuest: PCA Explained',
        url: 'https://www.youtube.com/watch?v=FgakZw6K1QQ',
        type: 'Video',
      },
      {
        title: 'Understanding UMAP',
        url: 'https://pair-code.github.io/understanding-umap/',
        type: 'Tutorial',
      },
    ],
  },
  // ─── Layer 2: 神经网络基础 ────────────────────────────────────────────────────
  {
    id: 'neuron',
    nameZh: '神经元/感知机',
    nameEn: 'Neuron/Perceptron',
    layer: 2,
    oneLiner: '神经网络的最小计算单元，线性变换加非线性激活',
    prerequisites: ['matrix-multiply'],
    intuition: {
      analogy: '把神经元想象成一个投票加权决策的裁判',
      explanation: '裁判对不同评委的意见给予不同权重（w），加总后与偏见（b）相加，再判断结果是否超过阈值（激活函数）。数百亿个这样的裁判串联并联，构成了 GPT 的全部"智慧"。',
    },
    math: {
      formulas: [
        {
          latex: 'y = f\\left(\\sum_{i=1}^{n} w_i x_i + b\\right) = f(\\mathbf{w}^\\top \\mathbf{x} + b)',
          description: '单个神经元：输入加权求和加偏置，再经激活函数 f 输出',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import numpy as np
import torch
import torch.nn as nn

# 手动实现单个神经元
def neuron(x, w, b, activation='relu'):
    z = np.dot(w, x) + b
    if activation == 'relu':
        return max(0, z)
    elif activation == 'sigmoid':
        return 1 / (1 + np.exp(-z))
    return z

x = np.array([0.5, -1.2, 0.8])
w = np.array([0.3, -0.5, 0.2])
b = 0.1
output = neuron(x, w, b)
print(f"神经元输出: {output:.4f}")

# PyTorch 中的 Linear 层（一层神经元）
layer = nn.Linear(3, 5)   # 3个输入 → 5个输出神经元
x_t = torch.tensor([[0.5, -1.2, 0.8]])
y_t = torch.relu(layer(x_t))
print("层输出形状:", y_t.shape)  # (1, 5)`,
      explanation: '从手动实现单神经元到 PyTorch Linear 层，理解权重、偏置和激活函数的作用',
    },
    misconceptions: [
      {
        myth: '人工神经元和生物神经元工作原理相同',
        reality: '人工神经元是极度简化的数学抽象，生物神经元的工作机制复杂得多且目前仍未完全理解',
      },
      {
        myth: '神经元越多模型越聪明',
        reality: '单层神经元无论多少都只能拟合线性关系，深度（层数）才是非线性表达能力的关键',
      },
    ],
    relatedConcepts: ['activation', 'mlp', 'backprop'],
    furtherReading: [
      {
        title: 'But what is a neural network? — 3Blue1Brown',
        url: 'https://www.youtube.com/watch?v=aircAruvnKk',
        type: 'Video',
      },
      {
        title: 'Neural Networks and Deep Learning (Nielsen)',
        url: 'http://neuralnetworksanddeeplearning.com/chap1.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'activation',
    nameZh: '激活函数',
    nameEn: 'Activation Function',
    layer: 2,
    oneLiner: '赋予神经网络非线性能力的关键开关',
    prerequisites: ['neuron'],
    intuition: {
      analogy: '把激活函数想象成神经元的"兴奋阈值"',
      explanation: '没有激活函数，无论多少层神经网络叠加都等价于一个线性变换，无法学习复杂模式。ReLU 就像一个单向阀：正信号放行，负信号截断，简单却高效地引入了非线性。',
    },
    math: {
      formulas: [
        {
          latex: '\\text{ReLU}(x) = \\max(0, x)',
          description: 'ReLU：最常用的激活函数，正数保留，负数置零',
        },
        {
          latex: '\\text{GELU}(x) = x \\cdot \\Phi(x) \\approx 0.5x\\left(1 + \\tanh\\left[\\sqrt{\\frac{2}{\\pi}}(x + 0.044715x^3)\\right]\\right)',
          description: 'GELU：GPT/BERT 使用的平滑激活函数，允许负值小幅通过',
        },
        {
          latex: '\\sigma(x) = \\frac{1}{1 + e^{-x}}',
          description: 'Sigmoid：将任意实数压缩到 (0,1)，常用于二分类输出层',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn.functional as F
import numpy as np

x = torch.linspace(-3, 3, 7)
print("输入:", x.numpy().round(2))

# 常见激活函数对比
print("ReLU:   ", F.relu(x).numpy().round(3))
print("GELU:   ", F.gelu(x).numpy().round(3))
print("Sigmoid:", torch.sigmoid(x).numpy().round(3))
print("Tanh:   ", torch.tanh(x).numpy().round(3))

# Transformer 中的 FFN 使用 GELU
class FFNLayer(torch.nn.Module):
    def __init__(self, d_model, d_ff):
        super().__init__()
        self.fc1 = torch.nn.Linear(d_model, d_ff)
        self.fc2 = torch.nn.Linear(d_ff, d_model)

    def forward(self, x):
        return self.fc2(F.gelu(self.fc1(x)))

ffn = FFNLayer(512, 2048)
out = ffn(torch.randn(2, 10, 512))
print("FFN 输出形状:", out.shape)`,
      explanation: '对比 ReLU、GELU 等激活函数的输出，并展示 Transformer FFN 中 GELU 的实际使用',
    },
    misconceptions: [
      {
        myth: 'Sigmoid 是最好的激活函数',
        reality: 'Sigmoid 在深层网络中会导致梯度消失，现代网络普遍使用 ReLU/GELU 系列',
      },
      {
        myth: '激活函数只是可选的额外步骤',
        reality: '去掉激活函数后整个深层网络退化为单层线性模型，完全失去学习复杂函数的能力',
      },
    ],
    relatedConcepts: ['neuron', 'ffn', 'mlp'],
    furtherReading: [
      {
        title: 'Activation Functions Explained',
        url: 'https://ml-cheatsheet.readthedocs.io/en/latest/activation_functions.html',
        type: 'Tutorial',
      },
      {
        title: 'GELU Paper: Gaussian Error Linear Units',
        url: 'https://arxiv.org/abs/1606.08415',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'loss-function',
    nameZh: '损失函数',
    nameEn: 'Loss Function',
    layer: 2,
    oneLiner: '量化模型预测有多差的评分标准',
    prerequisites: ['cross-entropy'],
    intuition: {
      analogy: '把损失函数想象成高尔夫球的"偏差计分板"',
      explanation: '球打得离洞越远分数越高（越差）。神经网络训练的目标就是让这个分数降到最低。不同任务用不同"洞"：分类用交叉熵，回归用均方误差，语言模型用下一个词的负对数似然。',
    },
    math: {
      formulas: [
        {
          latex: '\\mathcal{L}_{\\text{MSE}} = \\frac{1}{N} \\sum_{i=1}^{N} (y_i - \\hat{y}_i)^2',
          description: '均方误差（回归任务）：预测值与真实值差的平方均值',
        },
        {
          latex: '\\mathcal{L}_{\\text{CE}} = -\\frac{1}{N} \\sum_{i=1}^{N} \\sum_{c=1}^{C} y_{ic} \\log \\hat{p}_{ic}',
          description: '交叉熵损失（分类/语言模型）：真实标签与预测概率的对数差',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 回归任务：均方误差
mse = nn.MSELoss()
pred_reg = torch.tensor([2.5, 3.1, 4.8])
true_reg = torch.tensor([3.0, 3.0, 5.0])
print(f"MSE 损失: {mse(pred_reg, true_reg):.4f}")

# 分类任务：交叉熵
ce = nn.CrossEntropyLoss()
logits = torch.tensor([[2.0, 0.5, -1.0],  # 样本1
                        [0.3, 1.8,  0.2]]) # 样本2
labels = torch.tensor([0, 1])  # 正确类别
print(f"交叉熵损失: {ce(logits, labels):.4f}")

# 语言模型损失：预测下一个 token
lm_logits = torch.randn(8, 50257)   # 8个位置，GPT-2词表
targets = torch.randint(0, 50257, (8,))
lm_loss = ce(lm_logits, targets)
print(f"LM 损失: {lm_loss:.4f}")
print(f"困惑度: {torch.exp(lm_loss):.2f}")`,
      explanation: '对比 MSE 和交叉熵损失，展示语言模型训练损失与困惑度的计算方式',
    },
    misconceptions: [
      {
        myth: '损失越低模型越好',
        reality: '训练损失可以无限降低（过拟合），真正有意义的是验证集损失和实际任务指标',
      },
      {
        myth: '所有任务都应该用同一种损失函数',
        reality: '损失函数的选择对训练成败至关重要，错误的损失函数会导致模型朝错误方向优化',
      },
    ],
    relatedConcepts: ['cross-entropy', 'gradient', 'backprop'],
    furtherReading: [
      {
        title: 'Loss Functions in Deep Learning',
        url: 'https://ml-cheatsheet.readthedocs.io/en/latest/loss_functions.html',
        type: 'Tutorial',
      },
      {
        title: 'PyTorch Loss Functions',
        url: 'https://pytorch.org/docs/stable/nn.html#loss-functions',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'gradient',
    nameZh: '梯度',
    nameEn: 'Gradient',
    layer: 2,
    oneLiner: '损失函数的"下山方向指针"，指导参数更新',
    prerequisites: ['matrix', 'loss-function'],
    intuition: {
      analogy: '把梯度想象成山坡上每个方向的坡度指示牌',
      explanation: '梯度告诉你"向哪个参数方向走，损失函数会上升最快"。训练时我们反向走（梯度下降），沿着最陡的下坡方向更新参数。梯度向量的每一维对应一个可学习参数的偏导数。',
    },
    math: {
      formulas: [
        {
          latex: '\\nabla_{\\mathbf{w}} \\mathcal{L} = \\left[\\frac{\\partial \\mathcal{L}}{\\partial w_1}, \\frac{\\partial \\mathcal{L}}{\\partial w_2}, \\ldots, \\frac{\\partial \\mathcal{L}}{\\partial w_n}\\right]^\\top',
          description: '梯度向量：损失函数对每个参数的偏导数组成的向量',
        },
        {
          latex: '\\frac{\\partial \\mathcal{L}}{\\partial w} = \\lim_{\\epsilon \\to 0} \\frac{\\mathcal{L}(w + \\epsilon) - \\mathcal{L}(w)}{\\epsilon}',
          description: '偏导数定义：某参数微小变化引起的损失变化率',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch

# 创建可学习参数（requires_grad=True 开启自动微分）
w = torch.tensor([2.0, -1.0, 0.5], requires_grad=True)
b = torch.tensor(0.3, requires_grad=True)

# 前向计算
x = torch.tensor([1.0, 2.0, 3.0])
y_true = torch.tensor(5.0)
y_pred = torch.dot(w, x) + b

# 损失函数
loss = (y_pred - y_true) ** 2
print(f"预测: {y_pred.item():.4f}, 损失: {loss.item():.4f}")

# 反向传播计算梯度
loss.backward()

print("w 的梯度:", w.grad)   # ∂L/∂w
print("b 的梯度:", b.grad.item())   # ∂L/∂b`,
      explanation: 'PyTorch 自动微分：通过 .backward() 计算损失对每个参数的梯度',
    },
    misconceptions: [
      {
        myth: '梯度就是导数',
        reality: '导数是标量函数的标量，梯度是多变量函数的向量，指向最快上升方向',
      },
      {
        myth: '梯度越大参数更新越好',
        reality: '梯度爆炸会导致训练不稳定，需要梯度裁剪；梯度消失则需要残差连接等技巧解决',
      },
    ],
    relatedConcepts: ['backprop', 'gradient-descent', 'residual'],
    furtherReading: [
      {
        title: '3Blue1Brown: What is backpropagation really doing?',
        url: 'https://www.youtube.com/watch?v=Ilg3gGewQ5U',
        type: 'Video',
      },
      {
        title: 'Calculus on Computational Graphs: Backpropagation',
        url: 'https://colah.github.io/posts/2015-08-Backprop/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'backprop',
    nameZh: '反向传播',
    nameEn: 'Backpropagation',
    layer: 2,
    oneLiner: '从输出到输入高效计算所有梯度的链式法则应用',
    prerequisites: ['gradient', 'neuron'],
    intuition: {
      analogy: '把反向传播想象成追责系统：错误从结果层层追溯到每个"责任人"',
      explanation: '模型做出错误预测后，反向传播用链式法则从输出层向输入层"追溯责任"，计算每个权重对错误的贡献比例（梯度），再按比例扣分（更新权重）。这就是神经网络"学习"的本质。',
    },
    math: {
      formulas: [
        {
          latex: '\\frac{\\partial \\mathcal{L}}{\\partial w_i^{(l)}} = \\frac{\\partial \\mathcal{L}}{\\partial a^{(l)}} \\cdot \\frac{\\partial a^{(l)}}{\\partial z^{(l)}} \\cdot \\frac{\\partial z^{(l)}}{\\partial w_i^{(l)}}',
          description: '链式法则：损失对第 l 层权重的梯度分解为三项乘积',
        },
        {
          latex: '\\delta^{(l)} = \\left(W^{(l+1)\\top} \\delta^{(l+1)}\\right) \\odot f\'(z^{(l)})',
          description: '误差反向传播：第 l 层的误差信号由上一层误差和激活函数导数决定',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 简单两层网络，手动观察反向传播
model = nn.Sequential(
    nn.Linear(4, 8),
    nn.ReLU(),
    nn.Linear(8, 2),
)

x = torch.randn(3, 4)   # 3个样本
y = torch.tensor([0, 1, 0])

criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.01)

# 前向传播
output = model(x)
loss = criterion(output, y)
print(f"Loss: {loss.item():.4f}")

# 反向传播
optimizer.zero_grad()   # 清空上次梯度
loss.backward()         # 计算所有梯度

# 查看第一层权重梯度
print("第一层梯度形状:", model[0].weight.grad.shape)
print("梯度范数:", model[0].weight.grad.norm().item())`,
      explanation: '展示反向传播的完整流程：前向计算损失、backward()计算梯度、查看参数梯度',
    },
    misconceptions: [
      {
        myth: '反向传播是神经网络独有的算法',
        reality: '反向传播是链式法则的高效实现，适用于任何可微计算图，TensorFlow/PyTorch 都通用',
      },
      {
        myth: '反向传播从零开始重新计算所有中间值',
        reality: '反向传播复用前向传播的中间激活值，只需额外存储这些值，无需重新计算',
      },
    ],
    relatedConcepts: ['gradient', 'residual', 'loss-function'],
    furtherReading: [
      {
        title: 'Calculus on Computational Graphs',
        url: 'https://colah.github.io/posts/2015-08-Backprop/',
        type: 'Blog',
      },
      {
        title: 'Yes, you should understand backprop (Karpathy)',
        url: 'https://karpathy.medium.com/yes-you-should-understand-backprop-e2f06eab496b',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'gradient-descent',
    nameZh: '梯度下降',
    nameEn: 'Gradient Descent',
    layer: 2,
    oneLiner: '沿梯度反方向迭代更新参数的优化核心算法',
    prerequisites: ['gradient'],
    intuition: {
      analogy: '把梯度下降想象成蒙眼在山地里寻找最低点',
      explanation: '每次感受脚下的坡度（梯度），向最陡的下坡方向迈一步（学习率控制步长），反复迭代直到到达谷底（损失最小）。SGD 每次只用一个样本，Adam 自适应调整每个参数的步长。',
    },
    math: {
      formulas: [
        {
          latex: '\\mathbf{w}_{t+1} = \\mathbf{w}_t - \\eta \\nabla_{\\mathbf{w}} \\mathcal{L}(\\mathbf{w}_t)',
          description: '梯度下降更新规则：参数沿梯度反方向移动，步长为学习率 η',
        },
        {
          latex: 'm_t = \\beta_1 m_{t-1} + (1-\\beta_1) g_t, \\quad v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2',
          description: 'Adam 优化器：维护梯度的一阶矩（动量）和二阶矩（自适应步长）',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.optim as optim

# 简单二次函数优化：最小化 f(w) = (w-3)^2
w = torch.tensor([0.0], requires_grad=True)

# SGD 优化器
optimizer = optim.SGD([w], lr=0.1)

print("优化过程:")
for step in range(10):
    optimizer.zero_grad()
    loss = (w - 3.0) ** 2       # 真实最小值在 w=3
    loss.backward()
    optimizer.step()
    if step % 2 == 0:
        print(f"  步骤{step:2d}: w={w.item():.4f}, loss={loss.item():.4f}")

# Adam 优化器（LLM 训练常用）
w2 = torch.tensor([0.0], requires_grad=True)
adam = optim.Adam([w2], lr=0.1, betas=(0.9, 0.999))
for _ in range(30):
    adam.zero_grad()
    loss2 = (w2 - 3.0) ** 2
    loss2.backward()
    adam.step()
print(f"Adam 结果: w={w2.item():.4f}")`,
      explanation: '对比 SGD 和 Adam 优化器在简单函数上的优化过程和收敛速度',
    },
    misconceptions: [
      {
        myth: '梯度下降一定能找到全局最优解',
        reality: '梯度下降只保证找到局部最优，但实践中深度网络的损失面局部最优通常已经足够好',
      },
      {
        myth: '批量梯度下降比随机梯度下降更好',
        reality: 'SGD 的随机性有正则化效果，且内存允许范围内小 batch 往往比全批量泛化更好',
      },
    ],
    relatedConcepts: ['learning-rate', 'backprop', 'gradient'],
    furtherReading: [
      {
        title: 'An Overview of Gradient Descent Optimization Algorithms',
        url: 'https://arxiv.org/abs/1609.04747',
        type: 'Paper',
      },
      {
        title: '3Blue1Brown: Gradient Descent, How Neural Networks Learn',
        url: 'https://www.youtube.com/watch?v=IHZwWFHWa-w',
        type: 'Video',
      },
    ],
  },
  {
    id: 'learning-rate',
    nameZh: '学习率',
    nameEn: 'Learning Rate',
    layer: 2,
    oneLiner: '控制每次参数更新步伐大小的最重要超参数',
    prerequisites: ['gradient-descent'],
    intuition: {
      analogy: '把学习率想象成下山时的步伐大小',
      explanation: '步子太大（学习率过高）可能跨过最低点甚至爬上另一座山；步子太小（学习率过低）则走到天荒地老。LLM 训练通常用 Warmup + Cosine Decay 策略：先慢慢加速，再逐渐减速。',
    },
    math: {
      formulas: [
        {
          latex: '\\eta_t = \\eta_{\\max} \\cdot \\min\\left(\\frac{t}{t_{\\text{warmup}}}, \\frac{1}{2}\\left(1 + \\cos\\frac{\\pi t}{T}\\right)\\right)',
          description: 'Warmup + Cosine Decay 学习率调度：先线性增大再余弦衰减',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.optim as optim
from torch.optim.lr_scheduler import CosineAnnealingLR, LinearLR, SequentialLR

model = torch.nn.Linear(10, 1)
optimizer = optim.AdamW(model.parameters(), lr=1e-3)

# Warmup + Cosine Decay（LLM 训练标准策略）
warmup_steps = 100
total_steps = 1000

warmup_scheduler = LinearLR(
    optimizer, start_factor=0.01, end_factor=1.0,
    total_iters=warmup_steps
)
cosine_scheduler = CosineAnnealingLR(
    optimizer, T_max=total_steps - warmup_steps, eta_min=1e-5
)
scheduler = SequentialLR(
    optimizer,
    schedulers=[warmup_scheduler, cosine_scheduler],
    milestones=[warmup_steps]
)

# 模拟训练
lrs = []
for step in range(total_steps):
    optimizer.zero_grad()
    scheduler.step()
    lrs.append(optimizer.param_groups[0]['lr'])

print(f"Warmup 后峰值 LR: {max(lrs):.6f}")
print(f"最终 LR: {lrs[-1]:.6f}")`,
      explanation: '实现 LLM 训练标准的 Warmup + Cosine Decay 学习率调度策略',
    },
    misconceptions: [
      {
        myth: '学习率越小训练越稳定，应该用尽量小的值',
        reality: '过小的学习率会陷入局部最优或训练极慢，需要根据模型规模和 batch size 仔细调整',
      },
      {
        myth: '找到一个好学习率后整个训练保持不变就行',
        reality: '现代 LLM 都使用学习率调度策略，固定学习率通常导致训练后期震荡或收敛慢',
      },
    ],
    relatedConcepts: ['gradient-descent', 'pretraining', 'backprop'],
    furtherReading: [
      {
        title: 'The Learning Rate: A Hyperparameter Deep Dive',
        url: 'https://towardsdatascience.com/understanding-learning-rates-and-how-it-improves-performance-in-deep-learning-d0d4059c1c10',
        type: 'Blog',
      },
      {
        title: 'Cyclical Learning Rates for Training Neural Networks',
        url: 'https://arxiv.org/abs/1506.01186',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'embedding',
    nameZh: '嵌入',
    nameEn: 'Embedding',
    layer: 2,
    oneLiner: '把离散符号映射到连续向量空间的可学习查找表',
    prerequisites: ['vector-space', 'neuron'],
    intuition: {
      analogy: '把嵌入想象成把每个单词分配一个独特的 GPS 坐标',
      explanation: '词表中每个词对应一行向量，意义相似的词坐标相近。这些向量不是手工设计的，而是通过训练自动学习的。GPT-4 的嵌入维度达到 12288，每个词用 12288 个数字精确定位其"语义位置"。',
    },
    math: {
      formulas: [
        {
          latex: 'E \\in \\mathbb{R}^{|V| \\times d}, \\quad \\mathbf{e}_i = E[i] \\in \\mathbb{R}^d',
          description: '嵌入矩阵：词表大小 |V| 行，每行是一个 d 维词向量',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 创建词嵌入层
vocab_size = 50257   # GPT-2 词表大小
d_model = 768        # GPT-2 Small 的嵌入维度

embedding = nn.Embedding(vocab_size, d_model)
print(f"嵌入矩阵参数量: {embedding.weight.numel():,}")  # ~38.6M

# 将 token ID 转为嵌入向量
token_ids = torch.tensor([15496, 11, 995])   # "Hello, world"
emb_vectors = embedding(token_ids)
print(f"Token IDs 形状: {token_ids.shape}")
print(f"嵌入向量形状: {emb_vectors.shape}")  # (3, 768)

# 嵌入相似度
cos_sim = torch.nn.CosineSimilarity(dim=0)
# 相近 ID 的词向量（初始时随机，训练后有意义）
sim = cos_sim(emb_vectors[0], emb_vectors[1])
print(f"前两个词的余弦相似度: {sim.item():.4f}")`,
      explanation: '创建词嵌入层，理解嵌入矩阵的规模和 token ID 到向量的映射过程',
    },
    misconceptions: [
      {
        myth: 'Word2Vec 嵌入和 Transformer 嵌入是同一回事',
        reality: 'Word2Vec 是静态嵌入（同一词永远同一向量），Transformer 的上下文嵌入根据语境动态变化',
      },
      {
        myth: '嵌入维度越大越好',
        reality: '嵌入维度需要与模型整体规模匹配；过大的嵌入导致参数浪费，过小则表达能力不足',
      },
    ],
    relatedConcepts: ['positional-encoding', 'vector-db', 'tokenization'],
    furtherReading: [
      {
        title: 'The Illustrated Word2Vec',
        url: 'https://jalammar.github.io/illustrated-word2vec/',
        type: 'Blog',
      },
      {
        title: 'OpenAI Embeddings Guide',
        url: 'https://platform.openai.com/docs/guides/embeddings',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'mlp',
    nameZh: '多层感知机',
    nameEn: 'Multi-Layer Perceptron',
    layer: 2,
    oneLiner: '多层线性变换与激活函数交替堆叠的通用函数逼近器',
    prerequisites: ['neuron', 'activation', 'backprop'],
    intuition: {
      analogy: '把 MLP 想象成一条装配流水线，每层工人对零件做特定加工',
      explanation: '第一层提取低级特征（边缘、颜色），中间层组合成中级特征（形状），最后层识别高级语义（物体）。深度给予网络分层抽象能力，宽度给予每层足够的表达容量。',
    },
    math: {
      formulas: [
        {
          latex: 'h^{(l)} = f\\left(W^{(l)} h^{(l-1)} + b^{(l)}\\right), \\quad l = 1, \\ldots, L',
          description: '多层感知机的逐层计算：每层对上层输出做线性变换后接激活函数',
        },
        {
          latex: '\\text{MLP}(\\mathbf{x}) = W^{(L)} f\\left(W^{(L-1)} \\cdots f(W^{(1)} \\mathbf{x} + b^{(1)}) \\cdots + b^{(L-1)}\\right) + b^{(L)}',
          description: '整个 MLP 的前向传播公式：L 层线性变换和激活函数的嵌套复合',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 搭建一个简单 MLP
class MLP(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.GELU(),
            nn.Linear(hidden_dim, hidden_dim),
            nn.GELU(),
            nn.Linear(hidden_dim, output_dim),
        )

    def forward(self, x):
        return self.net(x)

# 实例化：784 -> 256 -> 10 （手写数字分类）
model = MLP(784, 256, 10)
x = torch.randn(32, 784)   # 32个样本
logits = model(x)
print("输出形状:", logits.shape)   # (32, 10)

# 参数量统计
params = sum(p.numel() for p in model.parameters())
print(f"总参数量: {params:,}")`,
      explanation: '用 PyTorch 搭建 MLP，理解层间数据流动和参数规模',
    },
    misconceptions: [
      {
        myth: 'MLP 已经过时，被 Transformer 完全取代',
        reality: 'Transformer 的 FFN 子层本质就是 MLP，MLP 是 Transformer 的核心组成部分之一',
      },
      {
        myth: '增加网络宽度比增加深度更有效',
        reality: '深度能提供指数级的表达能力增长，宽度只提供多项式级，深度学习深在此',
      },
    ],
    relatedConcepts: ['ffn', 'activation', 'transformer-block'],
    furtherReading: [
      {
        title: 'Neural Networks: Zero to Hero (Karpathy)',
        url: 'https://karpathy.ai/zero-to-hero.html',
        type: 'Tutorial',
      },
      {
        title: 'Universal Approximation Theorem Explained',
        url: 'https://towardsdatascience.com/the-universal-approximation-theorem-in-depth-2c7a8d8c2b40',
        type: 'Blog',
      },
    ],
  },
  // ─── Layer 3: Transformer 架构 ────────────────────────────────────────────────
  {
    id: 'tokenization',
    nameZh: '分词',
    nameEn: 'Tokenization',
    layer: 3,
    oneLiner: '把原始文本切分成模型可处理的离散符号序列',
    prerequisites: [],
    intuition: {
      analogy: '把分词想象成把连续的音乐旋律切成一个个音符',
      explanation: '模型无法直接处理连续文字，需要先切成离散的"词元"（token）。不同于按空格分词，现代 LLM 使用子词分词（BPE/WordPiece），"unbelievable"可能被切成["un","believ","able"]。',
    },
    misconceptions: [
      {
        myth: '分词就是按空格把句子切成词',
        reality: '现代 LLM 使用子词算法，一个汉字可能是一个 token，一个英文词可能被切成多个 token',
      },
      {
        myth: '分词方式对模型性能影响不大',
        reality: '词表大小和分词策略直接影响序列长度、内存使用和模型对罕见词的处理能力',
      },
    ],
    relatedConcepts: ['bpe', 'embedding', 'context-window'],
    furtherReading: [
      {
        title: 'Hugging Face Tokenizers Documentation',
        url: 'https://huggingface.co/docs/tokenizers/index',
        type: 'Tutorial',
      },
      {
        title: 'Tiktokenizer: Interactive Token Visualization',
        url: 'https://tiktokenizer.vercel.app/',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'bpe',
    nameZh: '字节对编码',
    nameEn: 'Byte Pair Encoding',
    layer: 3,
    oneLiner: '通过反复合并高频字符对构建词表的子词分词算法',
    prerequisites: ['tokenization'],
    intuition: {
      analogy: '把 BPE 想象成一个贪心的缩写发明家',
      explanation: '从单个字符开始，反复找出现频率最高的字符对并合并为新符号，直到词表达到目标大小。"low"和"lower"共享"low"这个子词单元，既节省词表空间，又能处理新词。',
    },
    misconceptions: [
      {
        myth: 'BPE 词表中都是完整的英文单词',
        reality: 'BPE 词表混合了完整词、子词片段（如"##ing"）和单字符，中文通常每个字一个 token',
      },
      {
        myth: '更大的词表意味着更好的分词',
        reality: '词表过大会增加嵌入层参数量和输出层计算量，GPT-4 使用约 10万 token 的词表已足够',
      },
    ],
    relatedConcepts: ['tokenization', 'embedding', 'next-token'],
    furtherReading: [
      {
        title: 'Neural Machine Translation of Rare Words with Subword Units',
        url: 'https://arxiv.org/abs/1508.07909',
        type: 'Paper',
      },
      {
        title: 'Andrej Karpathy: Let\'s Build the GPT Tokenizer',
        url: 'https://www.youtube.com/watch?v=zduSFxRajkE',
        type: 'Video',
      },
    ],
  },
  {
    id: 'positional-encoding',
    nameZh: '位置编码',
    nameEn: 'Positional Encoding',
    layer: 3,
    oneLiner: '向序列中注入位置信息，让模型感知词序',
    prerequisites: ['embedding'],
    intuition: {
      analogy: '把位置编码想象成给每个座位贴上不同图案的座位号标签',
      explanation: '自注意力机制本身是"全局无序"的——不管词的顺序如何打乱结果相同。位置编码给每个位置附加一个独特的向量，让模型知道"这是第5个词"。Transformer 原始用正弦/余弦，现代 LLM 多用 RoPE。',
    },
    math: {
      formulas: [
        {
          latex: 'PE_{(pos, 2i)} = \\sin\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)',
          description: '原始 Transformer 位置编码（偶数维）：不同频率的正弦函数',
        },
        {
          latex: 'PE_{(pos, 2i+1)} = \\cos\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)',
          description: '原始 Transformer 位置编码（奇数维）：与正弦配对的余弦函数',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import numpy as np
import matplotlib

# 实现正弦余弦位置编码
def positional_encoding(seq_len, d_model):
    PE = torch.zeros(seq_len, d_model)
    pos = torch.arange(seq_len).unsqueeze(1).float()
    div = torch.exp(
        torch.arange(0, d_model, 2).float()
        * (-np.log(10000.0) / d_model)
    )
    PE[:, 0::2] = torch.sin(pos * div)   # 偶数维
    PE[:, 1::2] = torch.cos(pos * div)   # 奇数维
    return PE

pe = positional_encoding(seq_len=20, d_model=64)
print("位置编码形状:", pe.shape)   # (20, 64)

# 验证：相邻位置的余弦相似度较高
cos_sim = torch.nn.CosineSimilarity(dim=0)
sim_adj = cos_sim(pe[0], pe[1])
sim_far = cos_sim(pe[0], pe[19])
print(f"相邻位置相似度: {sim_adj.item():.4f}")
print(f"远端位置相似度: {sim_far.item():.4f}")`,
      explanation: '实现正弦余弦位置编码，验证相邻位置编码比远端位置更相似',
    },
    misconceptions: [
      {
        myth: '位置编码只是给每个位置分配一个唯一的随机向量',
        reality: '正弦位置编码设计精妙：不同频率使模型能学习相对位置关系，且可泛化到训练时未见的长度',
      },
      {
        myth: '只要有位置编码，模型就能处理任意长度的序列',
        reality: '绝对位置编码泛化性差；RoPE 等相对位置编码泛化性更好，但仍受训练长度限制',
      },
    ],
    relatedConcepts: ['rope', 'self-attention', 'context-window'],
    furtherReading: [
      {
        title: 'Attention Is All You Need (Original Transformer)',
        url: 'https://arxiv.org/abs/1706.03762',
        type: 'Paper',
      },
      {
        title: 'The Illustrated Transformer',
        url: 'https://jalammar.github.io/illustrated-transformer/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'self-attention',
    nameZh: '自注意力',
    nameEn: 'Self-Attention',
    layer: 3,
    oneLiner: '让序列中每个位置动态关注其他所有位置的核心机制',
    prerequisites: ['dot-product', 'softmax', 'matrix-multiply'],
    intuition: {
      analogy: '把自注意力想象成一个圆桌会议，每个人都能直接聆听所有其他人的发言',
      explanation: '处理"银行收取费用"时，"银行"需要关注"收取"来判断是金融机构而非河岸。自注意力让每个词动态查询所有其他词的相关度，根据相关度加权聚合信息，实现上下文感知。',
    },
    math: {
      formulas: [
        {
          latex: '\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right) V',
          description: '缩放点积注意力：Q与K的点积除以√d_k后经Softmax得到权重，再对V加权求和',
        },
        {
          latex: '\\sqrt{d_k} \\text{ 缩放防止点积过大导致 Softmax 梯度消失}',
          description: '缩放因子：d_k越大，点积方差越大，除以√d_k使方差归一',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn.functional as F

def scaled_dot_product_attention(Q, K, V, mask=None):
    d_k = Q.shape[-1]
    # 计算注意力分数
    scores = Q @ K.transpose(-2, -1) / (d_k ** 0.5)  # (..., seq, seq)
    # 可选掩码（如因果掩码）
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float('-inf'))
    # Softmax 归一化
    weights = F.softmax(scores, dim=-1)
    # 加权聚合 Value
    return weights @ V, weights

# 示例：4个词，每个词8维表示
seq_len, d_k = 4, 8
Q = torch.randn(seq_len, d_k)
K = torch.randn(seq_len, d_k)
V = torch.randn(seq_len, d_k)

output, attn_weights = scaled_dot_product_attention(Q, K, V)
print("注意力输出形状:", output.shape)      # (4, 8)
print("注意力权重形状:", attn_weights.shape) # (4, 4)
print("权重行和:", attn_weights.sum(dim=-1)) # 均为 1.0`,
      explanation: '实现缩放点积注意力机制，展示 Q/K/V 三矩阵如何计算注意力输出',
    },
    misconceptions: [
      {
        myth: '自注意力和 RNN 都是处理序列，没有本质区别',
        reality: '自注意力是全局并行的O(n²)操作，RNN是序列O(n)操作；前者直接建模任意距离依赖',
      },
      {
        myth: '注意力权重越高表示该词越重要',
        reality: '注意力权重反映的是信息聚合比例，高权重不等于该词在任务中语义更重要',
      },
    ],
    relatedConcepts: ['qkv', 'multi-head', 'masked-attention'],
    furtherReading: [
      {
        title: 'Attention Is All You Need',
        url: 'https://arxiv.org/abs/1706.03762',
        type: 'Paper',
      },
      {
        title: 'The Illustrated Transformer',
        url: 'https://jalammar.github.io/illustrated-transformer/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'qkv',
    nameZh: 'Q/K/V 矩阵',
    nameEn: 'Query/Key/Value',
    layer: 3,
    oneLiner: '自注意力的三角色：查询者、被查者、信息携带者',
    prerequisites: ['self-attention', 'matrix-multiply'],
    intuition: {
      analogy: '把 Q/K/V 想象成图书馆的查询系统',
      explanation: 'Query 是你的查询请求，Key 是书架上每本书的索引标签，Value 是书的实际内容。查询和各索引匹配后，按匹配度加权取出对应内容。每个词同时扮演三种角色，这三个投影矩阵是从同一输入线性变换得到的。',
    },
    math: {
      formulas: [
        {
          latex: 'Q = XW^Q, \\quad K = XW^K, \\quad V = XW^V',
          description: 'Q/K/V 由输入 X 通过三个独立的线性投影矩阵得到',
        },
        {
          latex: 'W^Q, W^K, W^V \\in \\mathbb{R}^{d_{\\text{model}} \\times d_k}',
          description: '投影矩阵的形状：将 d_model 维输入投影到 d_k 维查询/键/值空间',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

class QKVProjection(nn.Module):
    def __init__(self, d_model, d_k):
        super().__init__()
        # 三个独立的线性投影（不共享权重）
        self.W_Q = nn.Linear(d_model, d_k, bias=False)
        self.W_K = nn.Linear(d_model, d_k, bias=False)
        self.W_V = nn.Linear(d_model, d_k, bias=False)

    def forward(self, x):
        Q = self.W_Q(x)   # (batch, seq, d_k)
        K = self.W_K(x)   # (batch, seq, d_k)
        V = self.W_V(x)   # (batch, seq, d_k)
        return Q, K, V

# 示例：GPT-2 Small 的参数
d_model, d_k = 768, 64
proj = QKVProjection(d_model, d_k)

x = torch.randn(2, 10, d_model)   # (batch=2, seq=10, d_model=768)
Q, K, V = proj(x)
print(f"Q形状: {Q.shape}")   # (2, 10, 64)
print(f"K形状: {K.shape}")   # (2, 10, 64)
print(f"V形状: {V.shape}")   # (2, 10, 64)`,
      explanation: '实现 Q/K/V 投影层，理解三个独立线性变换如何从同一输入派生出不同角色',
    },
    misconceptions: [
      {
        myth: 'Q、K、V 是三个不同的输入序列',
        reality: '自注意力中 Q/K/V 来自同一输入 X 的三种线性投影；交叉注意力中 Q 和 K/V 才来自不同序列',
      },
      {
        myth: 'Q/K 维度必须等于 V 维度',
        reality: 'Q 和 K 维度必须相同（用于点积），但 V 维度可以不同；实践中通常设为相同',
      },
    ],
    relatedConcepts: ['self-attention', 'multi-head', 'kv-cache'],
    furtherReading: [
      {
        title: 'Attention Is All You Need',
        url: 'https://arxiv.org/abs/1706.03762',
        type: 'Paper',
      },
      {
        title: 'Annotated Transformer',
        url: 'https://nlp.seas.harvard.edu/annotated-transformer/',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'multi-head',
    nameZh: '多头注意力',
    nameEn: 'Multi-Head Attention',
    layer: 3,
    oneLiner: '并行多个注意力头，从不同子空间捕获多种关系',
    prerequisites: ['self-attention', 'qkv'],
    intuition: {
      analogy: '把多头注意力想象成由多名专家同时审阅同一份文件',
      explanation: '语法专家关注主谓关系，语义专家关注同义词，指代专家关注代词指向。多头注意力让模型同时用多个"视角"分析序列，每个头学习不同类型的依赖关系，最后合并所有头的见解。',
    },
    math: {
      formulas: [
        {
          latex: '\\text{MultiHead}(Q, K, V) = \\text{Concat}(\\text{head}_1, \\ldots, \\text{head}_h) W^O',
          description: '多头注意力：h 个注意力头的输出拼接后经线性投影',
        },
        {
          latex: '\\text{head}_i = \\text{Attention}(QW_i^Q, KW_i^K, VW_i^V)',
          description: '每个头独立计算注意力，使用各自的投影矩阵',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn
import torch.nn.functional as F

class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        assert d_model % num_heads == 0
        self.d_k = d_model // num_heads
        self.num_heads = num_heads
        self.W_Q = nn.Linear(d_model, d_model)
        self.W_K = nn.Linear(d_model, d_model)
        self.W_V = nn.Linear(d_model, d_model)
        self.W_O = nn.Linear(d_model, d_model)

    def forward(self, x):
        B, S, D = x.shape
        h = self.num_heads
        # 投影并分头 (B, S, D) -> (B, h, S, d_k)
        Q = self.W_Q(x).view(B, S, h, self.d_k).transpose(1, 2)
        K = self.W_K(x).view(B, S, h, self.d_k).transpose(1, 2)
        V = self.W_V(x).view(B, S, h, self.d_k).transpose(1, 2)
        # 注意力
        scores = (Q @ K.transpose(-2,-1)) / (self.d_k**0.5)
        attn = F.softmax(scores, dim=-1) @ V
        # 合并头: (B, h, S, d_k) -> (B, S, D)
        out = attn.transpose(1,2).contiguous().view(B, S, D)
        return self.W_O(out)

mha = MultiHeadAttention(d_model=512, num_heads=8)
x = torch.randn(2, 10, 512)
print("输出形状:", mha(x).shape)   # (2, 10, 512)`,
      explanation: '实现完整的多头注意力，理解如何分头投影、并行计算再合并',
    },
    misconceptions: [
      {
        myth: '多头注意力是8个完全独立的注意力机制',
        reality: '多头注意力总参数量与单头相同，只是把同样的参数分配到多个子空间，计算量不成倍增加',
      },
      {
        myth: '头数越多越好',
        reality: '头数增加但每头维度减小，存在最优权衡；GPT-3 的 96 头在特定规模下才优于更少的头',
      },
    ],
    relatedConcepts: ['self-attention', 'transformer-block', 'qkv'],
    furtherReading: [
      {
        title: 'Attention Is All You Need',
        url: 'https://arxiv.org/abs/1706.03762',
        type: 'Paper',
      },
      {
        title: 'What does BERT look at? Analyzing attention heads',
        url: 'https://arxiv.org/abs/1906.04341',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'ffn',
    nameZh: '前馈网络',
    nameEn: 'Feed-Forward Network',
    layer: 3,
    oneLiner: 'Transformer 块中位置独立的两层 MLP，存储事实知识',
    prerequisites: ['mlp'],
    intuition: {
      analogy: '把 FFN 想象成 Transformer 的"记忆存储库"',
      explanation: '自注意力负责信息交流（词之间互相传递），FFN 负责信息加工（每个位置独立提取和存储知识）。研究表明，FFN 的参数中存储着大量事实性知识，如"巴黎是法国的首都"。',
    },
    math: {
      formulas: [
        {
          latex: '\\text{FFN}(x) = W_2 \\cdot \\text{GELU}(W_1 x + b_1) + b_2',
          description: 'FFN 由两个线性层和一个激活函数组成，中间维度通常是输入的4倍',
        },
        {
          latex: 'd_{\\text{ff}} = 4 \\times d_{\\text{model}}',
          description: '标准 FFN 扩展比：中间隐藏维度是模型维度的4倍',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn
import torch.nn.functional as F

class FeedForwardNetwork(nn.Module):
    def __init__(self, d_model, d_ff=None, dropout=0.1):
        super().__init__()
        d_ff = d_ff or 4 * d_model
        self.fc1 = nn.Linear(d_model, d_ff)
        self.fc2 = nn.Linear(d_ff, d_model)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        # 扩展 -> 激活 -> 压缩
        return self.fc2(self.dropout(F.gelu(self.fc1(x))))

# GPT-2 Small 的 FFN
ffn = FeedForwardNetwork(d_model=768, d_ff=3072)
x = torch.randn(2, 10, 768)  # (batch, seq_len, d_model)
out = ffn(x)
print("FFN 输出形状:", out.shape)  # (2, 10, 768)

# 参数量
params = sum(p.numel() for p in ffn.parameters())
print(f"FFN 参数量: {params:,}")   # 约 4.7M（GPT-2 Small每层）`,
      explanation: '实现 Transformer FFN 层，展示 4x 扩展比的设计以及 GELU 激活',
    },
    misconceptions: [
      {
        myth: 'FFN 只是 Transformer 的辅助组件，作用不大',
        reality: 'FFN 占 Transformer 参数量的约2/3，MoE 研究证明其存储了大量可检索的知识',
      },
      {
        myth: 'FFN 和自注意力做的是相同的事',
        reality: '自注意力在词之间传递信息，FFN 在每个位置独立处理信息；两者分工互补',
      },
    ],
    relatedConcepts: ['transformer-block', 'mlp', 'moe'],
    furtherReading: [
      {
        title: 'Transformer Feed-Forward Layers Are Key-Value Memories',
        url: 'https://arxiv.org/abs/2012.14913',
        type: 'Paper',
      },
      {
        title: 'The Annotated Transformer',
        url: 'https://nlp.seas.harvard.edu/annotated-transformer/',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'residual',
    nameZh: '残差连接',
    nameEn: 'Residual Connection',
    layer: 3,
    oneLiner: '让梯度直接流过深层网络的"高速公路"',
    prerequisites: ['gradient', 'backprop'],
    intuition: {
      analogy: '把残差连接想象成楼梯旁边的直达电梯',
      explanation: '没有残差连接时，信息和梯度必须经过每一层的"楼梯"（变换），深层网络容易梯度消失。残差连接提供了一条直达通道：x + F(x)，即使 F(x) 学不到有用的东西，信息至少能通过 x 直达。',
    },
    math: {
      formulas: [
        {
          latex: 'y = x + F(x; \\theta)',
          description: '残差连接：输出是输入加上经过变换的增量（残差），而非完全替换',
        },
        {
          latex: '\\frac{\\partial \\mathcal{L}}{\\partial x} = \\frac{\\partial \\mathcal{L}}{\\partial y} \\cdot \\left(1 + \\frac{\\partial F}{\\partial x}\\right)',
          description: '梯度流动：残差连接确保梯度至少有1倍直接流回，避免梯度消失',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 带残差连接的网络层
class ResidualBlock(nn.Module):
    def __init__(self, d_model, sublayer):
        super().__init__()
        self.sublayer = sublayer
        self.norm = nn.LayerNorm(d_model)

    def forward(self, x):
        # Pre-Norm（现代 LLM 常用）：先归一化再变换，再加残差
        return x + self.sublayer(self.norm(x))

# 对比：有无残差连接的梯度流动
class DeepNet(nn.Module):
    def __init__(self, use_residual=True):
        super().__init__()
        self.layers = nn.ModuleList(
            [nn.Linear(64, 64) for _ in range(20)]
        )
        self.use_residual = use_residual

    def forward(self, x):
        for layer in self.layers:
            out = torch.relu(layer(x))
            x = x + out if self.use_residual else out
        return x

x = torch.randn(1, 64, requires_grad=True)
model = DeepNet(use_residual=True)
loss = model(x).sum()
loss.backward()
print(f"残差连接梯度范数: {x.grad.norm().item():.4f}")`,
      explanation: '实现 Pre-Norm 残差块，对比有无残差连接时梯度的流动情况',
    },
    misconceptions: [
      {
        myth: '残差连接只是把输入加回去，没什么特别',
        reality: '残差连接使训练深达100+层的网络成为可能，是 ResNet 和 Transformer 成功的关键',
      },
      {
        myth: '残差连接的 F(x) 学习的是完整的输出特征',
        reality: 'F(x) 学习的是"残差"（增量），这比学习完整映射更容易优化',
      },
    ],
    relatedConcepts: ['layer-norm', 'transformer-block', 'gradient'],
    furtherReading: [
      {
        title: 'Deep Residual Learning for Image Recognition',
        url: 'https://arxiv.org/abs/1512.03385',
        type: 'Paper',
      },
      {
        title: 'Distill: Understanding Residual Networks',
        url: 'https://distill.pub/2016/deconv-checkerboard/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'layer-norm',
    nameZh: '层归一化',
    nameEn: 'Layer Normalization',
    layer: 3,
    oneLiner: '在特征维度归一化每个样本，稳定深层网络训练',
    prerequisites: ['neuron'],
    intuition: {
      analogy: '把层归一化想象成考试后的"曲线调分"',
      explanation: '把每个样本的所有特征值减去均值、除以标准差，再用可学习的缩放γ和偏移β恢复表达能力。这样不管上一层输出多么极端，归一化后都在可控范围，避免梯度爆炸/消失。',
    },
    math: {
      formulas: [
        {
          latex: '\\text{LN}(x) = \\gamma \\cdot \\frac{x - \\mu}{\\sigma + \\epsilon} + \\beta',
          description: '层归一化：减均值除标准差后，用可学习参数 γ（缩放）和 β（偏移）恢复表达力',
        },
        {
          latex: '\\mu = \\frac{1}{d}\\sum_{i=1}^d x_i, \\quad \\sigma = \\sqrt{\\frac{1}{d}\\sum_{i=1}^d (x_i - \\mu)^2}',
          description: '均值和标准差在特征维度 d 上计算（每个样本独立计算）',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 手动实现层归一化
def layer_norm_manual(x, gamma, beta, eps=1e-5):
    mean = x.mean(dim=-1, keepdim=True)
    var = x.var(dim=-1, keepdim=True, unbiased=False)
    x_norm = (x - mean) / (var + eps).sqrt()
    return gamma * x_norm + beta

# 与 PyTorch 实现对比
d_model = 768
ln = nn.LayerNorm(d_model)
x = torch.randn(2, 10, d_model)

# PyTorch 内置
out_pt = ln(x)

# 手动实现
out_manual = layer_norm_manual(x, ln.weight, ln.bias)
print("最大差异:", (out_pt - out_manual).abs().max().item())  # ≈ 0

print("输出均值:", out_pt.mean(dim=-1)[0, :3])    # 接近0
print("输出标准差:", out_pt.std(dim=-1)[0, :3])   # 接近1`,
      explanation: '手动实现层归一化并与 PyTorch 对比，验证均值为0、方差为1的归一化效果',
    },
    misconceptions: [
      {
        myth: '层归一化和批归一化（BatchNorm）可以互换',
        reality: 'BatchNorm 在 batch 维度归一化（依赖 batch size），LayerNorm 在特征维归一化（与 batch 无关）',
      },
      {
        myth: '归一化后 γ 和 β 参数是多余的',
        reality: 'γ 和 β 恢复网络的表达能力，没有它们归一化会限制每层只能输出零均值单位方差的值',
      },
    ],
    relatedConcepts: ['transformer-block', 'residual', 'activation'],
    furtherReading: [
      {
        title: 'Layer Normalization Paper',
        url: 'https://arxiv.org/abs/1607.06450',
        type: 'Paper',
      },
      {
        title: 'PyTorch LayerNorm Documentation',
        url: 'https://pytorch.org/docs/stable/generated/torch.nn.LayerNorm.html',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'transformer-block',
    nameZh: 'Transformer 块',
    nameEn: 'Transformer Block',
    layer: 3,
    oneLiner: '多头注意力与 FFN 组合的核心积木，LLM 的基本单元',
    prerequisites: ['multi-head', 'ffn', 'residual', 'layer-norm'],
    intuition: {
      analogy: '把 Transformer 块想象成一个完整的"思考+记忆"单元',
      explanation: '每个块包含两步：自注意力（词语之间交换信息）+ FFN（每个位置深度处理信息）。每步都有残差连接和层归一化保证稳定训练。GPT-4 据估计有 120 层 Transformer 块堆叠。',
    },
    math: {
      formulas: [
        {
          latex: 'x_1 = x + \\text{MultiHeadAttn}(\\text{LN}(x))',
          description: '第一个子层：多头注意力 + 残差连接（Pre-Norm 变体）',
        },
        {
          latex: 'x_2 = x_1 + \\text{FFN}(\\text{LN}(x_1))',
          description: '第二个子层：前馈网络 + 残差连接，x_2 是该块的输出',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn
import torch.nn.functional as F

class TransformerBlock(nn.Module):
    def __init__(self, d_model, num_heads, d_ff):
        super().__init__()
        self.attn = nn.MultiheadAttention(d_model, num_heads, batch_first=True)
        self.ffn  = nn.Sequential(
            nn.Linear(d_model, d_ff),
            nn.GELU(),
            nn.Linear(d_ff, d_model),
        )
        self.ln1 = nn.LayerNorm(d_model)
        self.ln2 = nn.LayerNorm(d_model)

    def forward(self, x):
        # Pre-Norm 自注意力 + 残差
        normed = self.ln1(x)
        attn_out, _ = self.attn(normed, normed, normed)
        x = x + attn_out
        # Pre-Norm FFN + 残差
        x = x + self.ffn(self.ln2(x))
        return x

block = TransformerBlock(d_model=512, num_heads=8, d_ff=2048)
x = torch.randn(2, 20, 512)
out = block(x)
print("输出形状:", out.shape)   # (2, 20, 512)`,
      explanation: '实现完整的 Transformer 块，包含多头注意力、FFN、残差连接和层归一化',
    },
    misconceptions: [
      {
        myth: 'Transformer 块越多，模型理解能力线性增加',
        reality: '层数增加带来的收益递减，且增加层数会大幅增加推理延迟；深度和宽度需要联合考虑',
      },
      {
        myth: 'Transformer 块的结构是固定不变的',
        reality: '各家模型对 Transformer 块有大量变体：Pre/Post-Norm、不同激活函数、GQA 等',
      },
    ],
    relatedConcepts: ['encoder-decoder', 'pretraining', 'moe'],
    furtherReading: [
      {
        title: 'The Illustrated GPT-2',
        url: 'https://jalammar.github.io/illustrated-gpt2/',
        type: 'Blog',
      },
      {
        title: 'Attention Is All You Need',
        url: 'https://arxiv.org/abs/1706.03762',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'encoder-decoder',
    nameZh: '编码器与解码器',
    nameEn: 'Encoder vs Decoder',
    layer: 3,
    oneLiner: '编码器提取双向特征，解码器自回归生成序列',
    prerequisites: ['transformer-block'],
    intuition: {
      analogy: '把编码器想象成读懂原文的翻译官，解码器想象成逐字输出译文的速记员',
      explanation: '编码器（如 BERT）可以同时看到整个输入序列的上下文；解码器（如 GPT）只能看到已生成的内容，逐步生成下一个词。现代大多数 LLM 是纯解码器架构。',
    },
    misconceptions: [
      {
        myth: '编码器-解码器架构比纯解码器架构更先进',
        reality: '不同架构适合不同任务：编码器适合理解任务（分类），解码器适合生成任务（对话、写作）',
      },
      {
        myth: 'BERT 和 GPT 只是在数据上的差异',
        reality: 'BERT（编码器）可看全文，GPT（解码器）有因果掩码，根本架构不同导致能力差异',
      },
    ],
    relatedConcepts: ['masked-attention', 'pretraining', 'transformer-block'],
    furtherReading: [
      {
        title: 'The Illustrated BERT, ELMo, and co.',
        url: 'https://jalammar.github.io/illustrated-bert/',
        type: 'Blog',
      },
      {
        title: 'BERT: Pre-training of Deep Bidirectional Transformers',
        url: 'https://arxiv.org/abs/1810.04805',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'masked-attention',
    nameZh: '掩码注意力',
    nameEn: 'Masked Self-Attention',
    layer: 3,
    oneLiner: '遮盖未来 token，让解码器无法"偷看"未来',
    prerequisites: ['self-attention'],
    intuition: {
      analogy: '把掩码注意力想象成考试时不让你翻看后面的题目答案',
      explanation: '训练时，解码器需要预测下一个词，不能提前看到未来的词。因果掩码（上三角矩阵）将未来位置的注意力分数设为负无穷，Softmax 后权重为0，确保每个位置只能关注自己和之前的位置。',
    },
    math: {
      formulas: [
        {
          latex: 'M_{ij} = \\begin{cases} 0 & \\text{if } i \\geq j \\\\ -\\infty & \\text{if } i < j \\end{cases}',
          description: '因果掩码矩阵：上三角设为 -∞，经 Softmax 后未来位置权重为0',
        },
        {
          latex: '\\text{Attention}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^\\top}{\\sqrt{d_k}} + M\\right)V',
          description: '带掩码的注意力：在缩放点积后加掩码矩阵，然后再经 Softmax',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn.functional as F

def causal_self_attention(Q, K, V):
    seq_len, d_k = Q.shape
    # 计算注意力分数
    scores = Q @ K.T / (d_k ** 0.5)

    # 构造因果掩码（上三角为 True 表示遮盖）
    mask = torch.triu(torch.ones(seq_len, seq_len), diagonal=1).bool()
    scores = scores.masked_fill(mask, float('-inf'))

    # Softmax 归一化
    weights = F.softmax(scores, dim=-1)
    print("注意力权重（下三角）:")
    print(weights.round(decimals=3))

    return weights @ V

seq_len, d_k = 4, 8
Q = torch.randn(seq_len, d_k)
K = torch.randn(seq_len, d_k)
V = torch.randn(seq_len, d_k)
output = causal_self_attention(Q, K, V)
print("输出形状:", output.shape)   # (4, 8)`,
      explanation: '实现因果掩码自注意力，展示上三角掩码如何确保每个位置只能看到过去',
    },
    misconceptions: [
      {
        myth: '掩码注意力只在推理时使用',
        reality: '训练时也必须使用因果掩码，否则模型会学会依赖未来信息，推理时无法使用',
      },
      {
        myth: '掩码注意力让训练效率降低了一半',
        reality: '训练时可以并行处理所有位置（只是屏蔽未来），比 RNN 的序列处理效率高得多',
      },
    ],
    relatedConcepts: ['self-attention', 'next-token', 'kv-cache'],
    furtherReading: [
      {
        title: 'The Illustrated GPT-2',
        url: 'https://jalammar.github.io/illustrated-gpt2/',
        type: 'Blog',
      },
      {
        title: 'Attention Is All You Need',
        url: 'https://arxiv.org/abs/1706.03762',
        type: 'Paper',
      },
    ],
  },
  // ─── Layer 4: 从 Transformer 到 LLM ─────────────────────────────────────────
  {
    id: 'pretraining',
    nameZh: '预训练',
    nameEn: 'Pre-training',
    layer: 4,
    oneLiner: '在海量文本上自监督训练，让模型掌握语言和世界知识',
    prerequisites: ['transformer-block', 'cross-entropy'],
    intuition: {
      analogy: '把预训练想象成让孩子读完整个图书馆',
      explanation: '不需要人工标注，模型用下一个词预测作为自监督信号，从万亿词的网络文本中学习语法、事实、推理。预训练赋予模型通用能力，之后的微调只需少量数据调整方向。',
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

# 模拟语言模型预训练的核心训练循环
class TinyGPT(nn.Module):
    def __init__(self, vocab_size, d_model, num_heads, num_layers):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, d_model)
        self.blocks = nn.ModuleList([
            nn.TransformerEncoderLayer(d_model, num_heads, batch_first=True)
            for _ in range(num_layers)
        ])
        self.lm_head = nn.Linear(d_model, vocab_size, bias=False)

    def forward(self, input_ids):
        x = self.embedding(input_ids)
        mask = torch.triu(torch.ones(x.size(1), x.size(1)), 1).bool()
        for block in self.blocks:
            x = block(x, src_mask=mask)
        return self.lm_head(x)

model = TinyGPT(vocab_size=1000, d_model=128, num_heads=4, num_layers=2)
tokens = torch.randint(0, 1000, (2, 16))   # batch=2, seq=16
logits = model(tokens)
print("Logits 形状:", logits.shape)  # (2, 16, 1000)

# 下一个词预测损失
targets = torch.cat([tokens[:, 1:], tokens[:, :1]], dim=1)
loss = nn.CrossEntropyLoss()(logits.view(-1, 1000), targets.view(-1))
print(f"预训练损失: {loss.item():.4f}")`,
      explanation: '展示最小可运行的语言模型预训练循环：模型前向、下一词预测损失计算',
    },
    misconceptions: [
      {
        myth: '预训练只是让模型记忆训练数据',
        reality: '预训练学习的是通用语言理解和推理能力，而非简单记忆；模型能在新文本上泛化',
      },
      {
        myth: '预训练之后的模型就可以直接使用了',
        reality: '预训练模型需要对齐（SFT/RLHF）才能安全有效地遵循指令，否则只会续写文本',
      },
    ],
    relatedConcepts: ['next-token', 'scaling-laws', 'sft'],
    furtherReading: [
      {
        title: 'Language Models are Few-Shot Learners (GPT-3)',
        url: 'https://arxiv.org/abs/2005.14165',
        type: 'Paper',
      },
      {
        title: 'LLM Training: RLHF and Beyond',
        url: 'https://huggingface.co/blog/rlhf',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'next-token',
    nameZh: '下一个 Token 预测',
    nameEn: 'Next Token Prediction',
    layer: 4,
    oneLiner: '语言模型的训练目标：根据上文预测下一个词元',
    prerequisites: ['masked-attention', 'softmax'],
    intuition: {
      analogy: '把下一词预测想象成超级自动补全',
      explanation: '训练时每个位置都在预测自己的下一个词，整个序列并行训练。推理时逐词自回归生成：用已生成的词预测下一个，再把新词加入上文，如此循环直到生成结束符。',
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn.functional as F

# 模拟语言模型的推理（自回归生成）
def generate(model, start_tokens, max_new_tokens, temperature=1.0):
    model.eval()
    tokens = start_tokens.clone()

    with torch.no_grad():
        for _ in range(max_new_tokens):
            # 前向传播得到 logits
            logits = model(tokens)           # (1, seq, vocab)
            next_logits = logits[:, -1, :]   # 只取最后一位置

            # 温度调整 + 采样
            next_logits = next_logits / temperature
            probs = F.softmax(next_logits, dim=-1)
            next_token = torch.multinomial(probs, 1)  # 采样

            # 追加新 token
            tokens = torch.cat([tokens, next_token], dim=1)
            print(f"  生成 token: {next_token.item()}", end='  ')

    return tokens

print("自回归生成演示:")
print("每步取 softmax 概率，多项式采样，追加序列")`,
      explanation: '实现自回归生成循环：前向传播 → 采样下一词 → 追加到序列 → 重复',
    },
    misconceptions: [
      {
        myth: '语言模型总是选择概率最高的下一个词',
        reality: '贪心解码是一种方式，但实际中常用温度采样/Top-p 采样引入多样性，避免重复',
      },
      {
        myth: '下一词预测是个简单任务，不能学到深层理解',
        reality: '完美预测下一词需要理解语法、事实、推理和常识，是极其丰富的训练目标',
      },
    ],
    relatedConcepts: ['temperature', 'top-p', 'kv-cache'],
    furtherReading: [
      {
        title: 'The Unreasonable Effectiveness of Recurrent Neural Networks',
        url: 'http://karpathy.github.io/2015/05/21/rnn-effectiveness/',
        type: 'Blog',
      },
      {
        title: 'Let\'s build GPT from scratch (Karpathy)',
        url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
        type: 'Video',
      },
    ],
  },
  {
    id: 'scaling-laws',
    nameZh: '缩放定律',
    nameEn: 'Scaling Laws',
    layer: 4,
    oneLiner: '模型性能与参数量、数据量、算力的幂律关系',
    prerequisites: ['pretraining'],
    intuition: {
      analogy: '把缩放定律想象成 AI 世界的"复利法则"',
      explanation: '参数量加倍，模型性能以固定比率提升，像复利一样可预测。Chinchilla 定律指出：最优训练应让参数量和训练 token 数大致相等。这使研究者能预测训练成本和效果，是 AI 快速发展的理论基石。',
    },
    math: {
      formulas: [
        {
          latex: 'L(N) \\approx \\left(\\frac{N_c}{N}\\right)^{\\alpha_N}',
          description: 'Kaplan 定律：损失随参数量 N 的幂律下降，指数约为 0.076',
        },
        {
          latex: 'N_{\\text{opt}} \\approx D_{\\text{opt}} \\Rightarrow \\text{Chinchilla: } D = 20N',
          description: 'Chinchilla 最优比：训练 token 数约为参数量的20倍最为高效',
        },
      ],
    },
    misconceptions: [
      {
        myth: '缩放定律意味着更大的模型永远更好',
        reality: '缩放定律有前提条件（数据质量、架构设计）；数据质量差或过少时增加参数收益有限',
      },
      {
        myth: 'Chinchilla 定律是所有 LLM 训练的金科玉律',
        reality: 'Chinchilla 最优是训练计算最优，但推理时更小模型性价比更高，实际权衡复杂',
      },
    ],
    relatedConcepts: ['emergence', 'pretraining', 'moe'],
    furtherReading: [
      {
        title: 'Scaling Laws for Neural Language Models (Kaplan et al.)',
        url: 'https://arxiv.org/abs/2001.08361',
        type: 'Paper',
      },
      {
        title: 'Training Compute-Optimal Large Language Models (Chinchilla)',
        url: 'https://arxiv.org/abs/2203.15556',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'emergence',
    nameZh: '涌现能力',
    nameEn: 'Emergence',
    layer: 4,
    oneLiner: '模型规模超过阈值后突然出现的意想不到的新能力',
    prerequisites: ['scaling-laws'],
    intuition: {
      analogy: '把涌现想象成水从液态突然变成气态的相变',
      explanation: '小模型和中等模型完全无法完成少样本算术推理，但当模型超过某个参数规模，这个能力几乎凭空出现，性能从随机水平跃升到接近人类。这种不可预测的相变特性是 AI 安全研究的重要课题。',
    },
    misconceptions: [
      {
        myth: '涌现能力证明大模型有意识或真正理解',
        reality: '涌现能力可能是评估指标的不连续性导致的假象，而非模型内部真正产生新的理解机制',
      },
      {
        myth: '所有能力都会随规模涌现',
        reality: '部分能力随规模平滑提升，涌现只针对特定需要多步组合能力的复杂任务',
      },
    ],
    relatedConcepts: ['scaling-laws', 'icl', 'cot'],
    furtherReading: [
      {
        title: 'Emergent Abilities of Large Language Models',
        url: 'https://arxiv.org/abs/2206.07682',
        type: 'Paper',
      },
      {
        title: 'Are Emergent Abilities of LLMs a Mirage?',
        url: 'https://arxiv.org/abs/2304.15004',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'sft',
    nameZh: '监督微调',
    nameEn: 'Supervised Fine-Tuning',
    layer: 4,
    oneLiner: '用高质量的指令-回复对让预训练模型学会遵循指令',
    prerequisites: ['pretraining'],
    intuition: {
      analogy: '把 SFT 想象成给博览群书的人进行岗前培训',
      explanation: '预训练模型知识渊博但不懂礼貌、不会遵循指令。SFT 用几万到几十万条"问题-答案"对进行微调，教模型按照用户期望的格式和风格回应，是 ChatGPT 类产品的第一步关键训练。',
    },
    code: {
      language: 'python',
      snippet: `from transformers import AutoTokenizer, AutoModelForCausalLM
from transformers import TrainingArguments, Trainer
import torch

# 加载预训练模型
model_name = "gpt2"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(model_name)

# SFT 数据格式示例
sft_examples = [
    {"prompt": "Human: 解释梯度下降\\nAssistant:", 
     "response": "梯度下降是一种优化算法..."},
    {"prompt": "Human: 什么是注意力机制\\nAssistant:",
     "response": "注意力机制让模型学会..."},
]

# 构造监督信号：只对回复部分计算损失
def format_and_tokenize(example):
    full_text = example["prompt"] + example["response"]
    tokenizer.pad_token = tokenizer.eos_token
    return tokenizer(full_text, truncation=True, max_length=512)

print("SFT 训练格式:")
print("  输入: [prompt + response]")
print("  损失: 只对 response 部分计算")
print("  目标: 最大化正确回复的概率")`,
      explanation: '展示 SFT 的数据格式和训练方式：用指令-回复对监督训练模型遵循指令',
    },
    misconceptions: [
      {
        myth: 'SFT 需要大量数据才有效',
        reality: 'InstructGPT 研究表明几千条高质量样本比几十万条低质量样本效果更好',
      },
      {
        myth: 'SFT 之后模型就完全安全对齐了',
        reality: 'SFT 是对齐的第一步，模型仍可能产生有害内容，需要 RLHF 进一步约束',
      },
    ],
    relatedConcepts: ['rlhf', 'pretraining', 'reward-model'],
    furtherReading: [
      {
        title: 'InstructGPT: Training language models to follow instructions',
        url: 'https://arxiv.org/abs/2203.02155',
        type: 'Paper',
      },
      {
        title: 'Hugging Face TRL: SFT Trainer',
        url: 'https://huggingface.co/docs/trl/sft_trainer',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'rlhf',
    nameZh: 'RLHF',
    nameEn: 'Reinforcement Learning from Human Feedback',
    layer: 4,
    oneLiner: '用人类偏好训练奖励模型，再用强化学习对齐 LLM',
    prerequisites: ['sft'],
    intuition: {
      analogy: '把 RLHF 想象成通过员工绩效考核持续改进工作方式',
      explanation: '人类评估者对模型不同回复打分（哪个更好），训练奖励模型学会预测人类评分，再用 PPO 算法让 LLM 生成能获得高分的回复。这让 ChatGPT 从"续写文本"变成"有帮助、无害、诚实"的助手。',
    },
    misconceptions: [
      {
        myth: 'RLHF 完全解决了 LLM 的对齐问题',
        reality: 'RLHF 会导致奖励黑客（模型找到高分但不诚实的捷径），需要持续监督和迭代',
      },
      {
        myth: 'RLHF 训练的模型一定比 SFT 模型更诚实',
        reality: 'RLHF 优化的是"让人类评估者满意"，不一定等于"更诚实"，取决于评估者的标准',
      },
    ],
    relatedConcepts: ['reward-model', 'sft', 'pretraining'],
    furtherReading: [
      {
        title: 'Learning to summarize from Human Feedback',
        url: 'https://arxiv.org/abs/2009.01325',
        type: 'Paper',
      },
      {
        title: 'RLHF: From Zero to ChatGPT',
        url: 'https://huggingface.co/blog/rlhf',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'reward-model',
    nameZh: '奖励模型',
    nameEn: 'Reward Model',
    layer: 4,
    oneLiner: '学习预测人类偏好分数的模型，是 RLHF 的核心组件',
    prerequisites: ['rlhf'],
    intuition: {
      analogy: '把奖励模型想象成一个自动化的"人类偏好预测机"',
      explanation: '人工评分贵且慢，奖励模型从成对比较数据中学习"哪个回复更好"，然后在 RL 训练中替代人工打分。奖励模型的质量直接决定了 RLHF 的对齐效果。',
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn
from transformers import AutoModel, AutoTokenizer

# 奖励模型：在预训练模型顶部加一个标量输出头
class RewardModel(nn.Module):
    def __init__(self, base_model_name):
        super().__init__()
        self.base = AutoModel.from_pretrained(base_model_name)
        d_model = self.base.config.hidden_size
        # 标量奖励头
        self.reward_head = nn.Linear(d_model, 1, bias=False)

    def forward(self, input_ids, attention_mask):
        outputs = self.base(input_ids, attention_mask=attention_mask)
        # 取最后一个 token 的隐藏状态
        last_hidden = outputs.last_hidden_state[:, -1, :]
        reward = self.reward_head(last_hidden).squeeze(-1)
        return reward   # (batch_size,)

# 成对偏好损失（BPR Loss）
def preference_loss(reward_chosen, reward_rejected):
    # 人类认为 chosen 比 rejected 更好
    return -torch.log(torch.sigmoid(reward_chosen - reward_rejected)).mean()

# 示例
r_chosen   = torch.tensor([2.1, 1.8, 3.2])
r_rejected = torch.tensor([1.0, 0.5, 1.1])
loss = preference_loss(r_chosen, r_rejected)
print(f"偏好损失: {loss.item():.4f}")`,
      explanation: '实现奖励模型结构和成对偏好损失，理解如何从人类比较数据中学习奖励信号',
    },
    misconceptions: [
      {
        myth: '奖励模型给出的分数就是对回复质量的绝对评估',
        reality: '奖励分数是相对的，只对学过的偏好分布有意义，容易被 RL 过度优化（奖励黑客）',
      },
      {
        myth: '更复杂的奖励模型效果一定更好',
        reality: '奖励模型过于复杂会过拟合偏好数据，导致 RL 找到钻空子的高分但低质回复',
      },
    ],
    relatedConcepts: ['rlhf', 'sft', 'pretraining'],
    furtherReading: [
      {
        title: 'Constitutional AI: Harmlessness from AI Feedback',
        url: 'https://arxiv.org/abs/2212.08073',
        type: 'Paper',
      },
      {
        title: 'InstructGPT Paper',
        url: 'https://arxiv.org/abs/2203.02155',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'context-window',
    nameZh: '上下文窗口',
    nameEn: 'Context Window',
    layer: 4,
    oneLiner: 'LLM 一次能"看到"的最大文本长度',
    prerequisites: ['positional-encoding', 'self-attention'],
    intuition: {
      analogy: '把上下文窗口想象成模型的"工作记忆桌面"',
      explanation: '桌面越大（上下文越长），能同时处理的材料越多。GPT-4 支持 128K token（约10万汉字），但自注意力的计算量随序列长度平方增长，更长的上下文意味着更高的计算成本。',
    },
    misconceptions: [
      {
        myth: '上下文窗口越大，模型对所有内容的注意力一样强',
        reality: '研究表明模型对中间位置的内容关注度较低（Lost in the Middle），长上下文并非均匀有效',
      },
      {
        myth: '上下文窗口之外的内容模型完全不知道',
        reality: '可以通过 RAG、摘要压缩等方式把超出窗口的信息注入进来',
      },
    ],
    relatedConcepts: ['kv-cache', 'rope', 'rag'],
    furtherReading: [
      {
        title: 'Lost in the Middle: Long Context LLMs',
        url: 'https://arxiv.org/abs/2307.03172',
        type: 'Paper',
      },
      {
        title: 'Extending Context Window of LLMs',
        url: 'https://arxiv.org/abs/2306.15595',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'kv-cache',
    nameZh: 'KV 缓存',
    nameEn: 'KV Cache',
    layer: 4,
    oneLiner: '缓存历史 token 的 K/V 矩阵，避免推理时重复计算',
    prerequisites: ['qkv', 'context-window'],
    intuition: {
      analogy: '把 KV 缓存想象成聊天记录的速读笔记',
      explanation: '每次生成新词都要重新处理整个历史对话代价太高。KV 缓存把历史 token 对应的 Key 和 Value 向量保存下来，新 token 只需计算自己的 Q 然后与缓存中的 K/V 做注意力，大幅减少重复计算。',
    },
    code: {
      language: 'python',
      snippet: `import torch

# 简化版 KV Cache 示意
class KVCache:
    def __init__(self, num_layers, num_heads, max_len, d_k):
        self.cache_k = [torch.zeros(1, num_heads, max_len, d_k)
                        for _ in range(num_layers)]
        self.cache_v = [torch.zeros(1, num_heads, max_len, d_k)
                        for _ in range(num_layers)]
        self.cur_len = 0

    def update(self, layer_idx, new_k, new_v):
        pos = self.cur_len
        self.cache_k[layer_idx][:, :, pos:pos+1, :] = new_k
        self.cache_v[layer_idx][:, :, pos:pos+1, :] = new_v
        return (self.cache_k[layer_idx][:, :, :pos+1, :],
                self.cache_v[layer_idx][:, :, :pos+1, :])

# 统计推理时的计算节省
seq_len = 1000
d_model = 4096
# 无缓存：每步重算所有 token
ops_no_cache = seq_len * (seq_len + 1) / 2 * d_model
# 有缓存：每步只算新 token
ops_with_cache = seq_len * d_model
print(f"无缓存计算量: {ops_no_cache/1e9:.1f}G")
print(f"有缓存计算量: {ops_with_cache/1e6:.1f}M")
print(f"加速比: {ops_no_cache/ops_with_cache:.0f}x")`,
      explanation: '实现简化版 KV Cache，计算有无缓存时推理计算量的差异',
    },
    misconceptions: [
      {
        myth: 'KV 缓存只在推理时有用',
        reality: 'KV 缓存是纯推理优化；训练时通常不使用，因为需要完整的梯度流',
      },
      {
        myth: 'KV 缓存不占内存',
        reality: 'KV 缓存内存占用 = 2 × 层数 × 头数 × 序列长度 × d_k × 精度，可达数十 GB',
      },
    ],
    relatedConcepts: ['context-window', 'qkv', 'next-token'],
    furtherReading: [
      {
        title: 'Efficient Large Language Model Inference with KV Cache',
        url: 'https://arxiv.org/abs/2211.05102',
        type: 'Paper',
      },
      {
        title: 'FlashAttention: Fast and Memory-Efficient Attention',
        url: 'https://arxiv.org/abs/2205.14135',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'temperature',
    nameZh: '温度参数',
    nameEn: 'Temperature',
    layer: 4,
    oneLiner: '控制生成随机性：高温发散创意，低温聚焦准确',
    prerequisites: ['softmax', 'next-token'],
    intuition: {
      analogy: '把温度想象成厨师的"创意调节旋钮"',
      explanation: '温度=0 时模型总选最可能的词（机械但准确）；温度=2 时概率分布变平，模型更"大胆"，常产生创意或废话。写代码用低温（0.1-0.3），写诗用高温（0.8-1.2）。',
    },
    math: {
      formulas: [
        {
          latex: 'p_i = \\frac{e^{z_i / T}}{\\sum_j e^{z_j / T}}',
          description: '带温度的 Softmax：T<1 使分布更尖锐（确定），T>1 使分布更平坦（随机）',
        },
      ],
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn.functional as F

logits = torch.tensor([3.0, 1.5, 1.0, 0.5, -1.0])
vocab = ['the', 'a', 'an', 'this', 'that']

print("不同温度下的概率分布:")
for T in [0.1, 0.5, 1.0, 1.5, 2.0]:
    probs = F.softmax(logits / T, dim=0)
    probs_pct = [f"{p*100:.1f}%" for p in probs]
    print(f"  T={T}: {dict(zip(vocab, probs_pct))}")

# 实际采样示例
def sample_with_temperature(logits, temperature=1.0, n_samples=5):
    probs = F.softmax(logits / temperature, dim=0)
    samples = torch.multinomial(probs, n_samples, replacement=True)
    return [vocab[i] for i in samples]

print("\\nT=0.1 采样（确定性）:", sample_with_temperature(logits, 0.1))
print("T=2.0 采样（创意性）:", sample_with_temperature(logits, 2.0))`,
      explanation: '对比不同温度下概率分布的变化，展示低温聚焦和高温扩散的效果',
    },
    misconceptions: [
      {
        myth: '温度=0 是最好的设置，应该总用最可能的词',
        reality: '温度=0（贪心）会产生重复循环，适合精确任务；创意写作需要更高温度',
      },
      {
        myth: '温度参数改变了模型权重',
        reality: '温度只在推理时改变 logits 缩放，不修改模型参数，每次推理可以独立设置',
      },
    ],
    relatedConcepts: ['top-p', 'next-token', 'softmax'],
    furtherReading: [
      {
        title: 'How to Generate Text (Hugging Face)',
        url: 'https://huggingface.co/blog/how-to-generate',
        type: 'Blog',
      },
      {
        title: 'The Curious Case of Neural Text Degeneration',
        url: 'https://arxiv.org/abs/1904.09751',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'top-p',
    nameZh: 'Top-p 采样',
    nameEn: 'Nucleus Sampling',
    layer: 4,
    oneLiner: '从累积概率超过 p 的最小词集中采样，动态平衡质量与多样性',
    prerequisites: ['temperature'],
    intuition: {
      analogy: '把 Top-p 想象成"只从最靠谱的候选人里选"',
      explanation: 'Top-k 固定选 k 个候选词，但有时前5个词都很好（需要更多选择），有时只有1个合理（不需要随机）。Top-p 动态选：累积概率达到 p=0.9 时停止，让候选集大小自适应上下文。',
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn.functional as F

def top_p_sampling(logits, p=0.9, temperature=1.0):
    # 温度缩放
    scaled_logits = logits / temperature
    probs = F.softmax(scaled_logits, dim=-1)

    # 按概率从高到低排序
    sorted_probs, sorted_indices = torch.sort(probs, descending=True)

    # 计算累积概率
    cumulative_probs = torch.cumsum(sorted_probs, dim=-1)

    # 找到累积概率超过 p 的截断点
    cutoff = (cumulative_probs - sorted_probs) < p
    sorted_probs[~cutoff] = 0   # 将截断外的概率置零
    sorted_probs /= sorted_probs.sum()   # 重新归一化

    # 从截断后的分布采样
    chosen_idx = torch.multinomial(sorted_probs, 1)
    return sorted_indices[chosen_idx]

# 示例
logits = torch.randn(50257)   # GPT-2 词表大小
sampled_token = top_p_sampling(logits, p=0.9)
print(f"采样到的 token ID: {sampled_token.item()}")

# 统计不同 p 值下的平均候选词数
for p_val in [0.5, 0.7, 0.9, 0.95]:
    probs = F.softmax(logits, dim=-1)
    cum = torch.cumsum(probs.sort(descending=True)[0], 0)
    n_tokens = (cum < p_val).sum().item() + 1
    print(f"p={p_val}: 平均候选词数 ≈ {n_tokens}")`,
      explanation: '实现 Top-p 核采样，对比不同 p 值下动态候选集的大小变化',
    },
    misconceptions: [
      {
        myth: 'Top-p 采样一定比 Top-k 更好',
        reality: '两者各有优劣，许多实际系统同时使用 temperature + top-p + top-k，组合使用效果最佳',
      },
      {
        myth: 'p=1.0 时与普通 softmax 采样相同',
        reality: 'p=1.0 确实等同于不过滤，但 temperature 仍有影响；通常推荐 p=0.9 左右',
      },
    ],
    relatedConcepts: ['temperature', 'next-token', 'softmax'],
    furtherReading: [
      {
        title: 'The Curious Case of Neural Text Degeneration (Nucleus Sampling)',
        url: 'https://arxiv.org/abs/1904.09751',
        type: 'Paper',
      },
      {
        title: 'How to Generate Text (Hugging Face)',
        url: 'https://huggingface.co/blog/how-to-generate',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'rope',
    nameZh: '旋转位置编码',
    nameEn: 'RoPE',
    layer: 4,
    oneLiner: '通过旋转变换注入相对位置信息，优于绝对位置编码',
    prerequisites: ['positional-encoding'],
    intuition: {
      analogy: '把 RoPE 想象成给每个词的坐标系旋转一个与位置相关的角度',
      explanation: '绝对位置编码直接加位置向量，泛化性差。RoPE 把位置信息编码在 Q/K 的旋转中：位置 m 的 Q 和位置 n 的 K 做点积时，结果只依赖相对距离 m-n，天然支持外推到更长序列。Llama、Mistral 都使用 RoPE。',
    },
    math: {
      formulas: [
        {
          latex: 'f_q(x_m, m) = R_m^d \\cdot W_q x_m, \\quad R_m^d = \\begin{pmatrix} \\cos m\\theta & -\\sin m\\theta \\\\ \\sin m\\theta & \\cos m\\theta \\end{pmatrix}',
          description: 'RoPE：将 Q 向量按位置 m 旋转角度 mθ，不同维度对使用不同旋转频率',
        },
        {
          latex: 'q_m^\\top k_n = (R_m x)^\\top (R_n y) = x^\\top R_m^\\top R_n y = x^\\top R_{n-m} y',
          description: '相对位置性质：注意力分数只依赖相对距离 n-m，与绝对位置无关',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'RoPE 和原始位置编码只是实现细节不同，效果差不多',
        reality: 'RoPE 天然编码相对位置，在长序列外推和上下文扩展上显著优于绝对位置编码',
      },
      {
        myth: 'RoPE 使模型能无限外推到任意长度序列',
        reality: 'RoPE 的外推能力优于绝对位置编码，但仍有限制；YaRN 等技术进一步提升外推能力',
      },
    ],
    relatedConcepts: ['positional-encoding', 'context-window', 'self-attention'],
    furtherReading: [
      {
        title: 'RoFormer: Enhanced Transformer with Rotary Position Embedding',
        url: 'https://arxiv.org/abs/2104.09864',
        type: 'Paper',
      },
      {
        title: 'YaRN: Efficient Context Window Extension of LLMs',
        url: 'https://arxiv.org/abs/2309.00071',
        type: 'Paper',
      },
    ],
  },
  // ─── Layer 5: 应用与前沿 ─────────────────────────────────────────────────────
  {
    id: 'rag',
    nameZh: '检索增强生成',
    nameEn: 'RAG',
    layer: 5,
    oneLiner: '检索外部知识并注入上下文，解决 LLM 幻觉和知识时效问题',
    prerequisites: ['embedding', 'context-window'],
    intuition: {
      analogy: '把 RAG 想象成开卷考试：允许翻书再答题',
      explanation: '闭卷考（纯 LLM）容易编造不存在的内容。RAG 先从知识库检索相关文档（"翻书"），再把原文塞入上下文让模型参考作答，让 LLM 的回答有据可查、可验证。',
    },
    code: {
      language: 'python',
      snippet: `from sentence_transformers import SentenceTransformer
import numpy as np

# 知识库文档
docs = [
    "PyTorch 是由 Meta 开发的深度学习框架",
    "Transformer 架构由 Google 在2017年提出",
    "GPT-4 是 OpenAI 于2023年发布的多模态大模型",
    "注意力机制的计算复杂度是序列长度的平方",
]

# 1. 离线：将文档编码为向量
encoder = SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')
doc_embeddings = encoder.encode(docs)

# 2. 在线：检索与问题最相关的文档
def retrieve(query, k=2):
    query_emb = encoder.encode([query])[0]
    similarities = np.dot(doc_embeddings, query_emb) / (
        np.linalg.norm(doc_embeddings, axis=1) * np.linalg.norm(query_emb)
    )
    top_k = np.argsort(similarities)[-k:][::-1]
    return [docs[i] for i in top_k]

query = "谁开发了 PyTorch？"
retrieved = retrieve(query)
print(f"问题: {query}")
print(f"检索到: {retrieved}")
print(f"\\n最终 Prompt: 参考以下文档回答: {retrieved}\\n问题: {query}")`,
      explanation: '实现简单的 RAG 流程：文档向量化、语义检索、注入上下文',
    },
    misconceptions: [
      {
        myth: 'RAG 可以完全解决 LLM 幻觉问题',
        reality: 'RAG 减少但不能消除幻觉：检索失败时模型仍可能编造，且模型需要正确使用检索内容',
      },
      {
        myth: 'RAG 总是比微调更好的知识注入方式',
        reality: '静态频繁使用的知识用微调更高效，动态变化或实时信息用 RAG 更合适',
      },
    ],
    relatedConcepts: ['vector-db', 'embedding', 'icl'],
    furtherReading: [
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
        url: 'https://arxiv.org/abs/2005.11401',
        type: 'Paper',
      },
      {
        title: 'LangChain RAG Tutorial',
        url: 'https://python.langchain.com/docs/tutorials/rag/',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'vector-db',
    nameZh: '向量数据库',
    nameEn: 'Vector Database',
    layer: 5,
    oneLiner: '专门存储和高效检索高维向量的数据库，是 RAG 的基础设施',
    prerequisites: ['embedding', 'cosine-similarity'],
    intuition: {
      analogy: '把向量数据库想象成语义搜索引擎的"超级书架"',
      explanation: '普通数据库按精确关键词检索，向量数据库按"含义相似度"检索。问"苹果的营养价值"能找到"水果的健康益处"相关文档，而非仅仅含"苹果"字样的文档。ANN 近似最近邻算法让亿级向量毫秒检索成为可能。',
    },
    code: {
      language: 'python',
      snippet: `import numpy as np

# 用 numpy 实现简单向量数据库（实际生产用 Faiss/Pinecone/Weaviate）
class SimpleVectorDB:
    def __init__(self, dim):
        self.dim = dim
        self.vectors = []
        self.metadata = []

    def add(self, vector, meta):
        self.vectors.append(vector / np.linalg.norm(vector))  # 归一化
        self.metadata.append(meta)

    def search(self, query, k=3):
        if not self.vectors:
            return []
        q = query / np.linalg.norm(query)
        V = np.array(self.vectors)
        sims = V @ q   # 归一化后点积=余弦相似度
        top_k = np.argsort(sims)[-k:][::-1]
        return [(self.metadata[i], sims[i]) for i in top_k]

# 使用示例
db = SimpleVectorDB(dim=4)
db.add(np.array([0.9, 0.1, 0.8, 0.2]), "PyTorch 教程")
db.add(np.array([0.8, 0.2, 0.7, 0.3]), "深度学习入门")
db.add(np.array([0.1, 0.9, 0.2, 0.8]), "Web 开发指南")

query = np.array([0.85, 0.15, 0.75, 0.25])
results = db.search(query, k=2)
for meta, sim in results:
    print(f"  [{sim:.3f}] {meta}")`,
      explanation: '实现简单向量数据库的增删检索，理解余弦相似度检索的核心原理',
    },
    misconceptions: [
      {
        myth: '向量数据库检索的结果和关键词搜索结果一样',
        reality: '向量检索基于语义相似度，能找到词不同但意义相近的内容，两者互补',
      },
      {
        myth: '向量数据库的检索是精确的',
        reality: '生产级向量数据库通常使用近似最近邻（ANN）算法，用少量精度换取大幅速度提升',
      },
    ],
    relatedConcepts: ['rag', 'embedding', 'cosine-similarity'],
    furtherReading: [
      {
        title: 'Faiss: A Library for Efficient Similarity Search',
        url: 'https://github.com/facebookresearch/faiss',
        type: 'Tutorial',
      },
      {
        title: 'Vector Database Explained',
        url: 'https://www.pinecone.io/learn/vector-database/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'icl',
    nameZh: '上下文学习',
    nameEn: 'In-Context Learning',
    layer: 5,
    oneLiner: '通过 Prompt 中的示例让 LLM 无需梯度更新即可完成新任务',
    prerequisites: ['context-window', 'emergence'],
    intuition: {
      analogy: '把上下文学习想象成临阵磨枪：看几道例题立刻会做同类题',
      explanation: '给 GPT 3个英译中示例，它就能翻译新句子，无需更新任何参数。ICL 是 LLM 的独特涌现能力：少样本（few-shot）甚至零样本（zero-shot）就能完成任务，是 LLM 作为通用接口的核心。',
    },
    misconceptions: [
      {
        myth: '上下文学习是模型在推理时真的在"学习"（更新权重）',
        reality: 'ICL 不修改模型权重，是模型利用注意力机制识别任务模式并即兴推断的能力',
      },
      {
        myth: 'Prompt 示例越多越好',
        reality: '示例数量受上下文窗口限制，且示例质量远比数量重要，冗余示例会干扰性能',
      },
    ],
    relatedConcepts: ['cot', 'emergence', 'context-window'],
    furtherReading: [
      {
        title: 'A Survey on In-context Learning',
        url: 'https://arxiv.org/abs/2301.00234',
        type: 'Paper',
      },
      {
        title: 'Language Models are Few-Shot Learners (GPT-3)',
        url: 'https://arxiv.org/abs/2005.14165',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'cot',
    nameZh: '思维链',
    nameEn: 'Chain-of-Thought',
    layer: 5,
    oneLiner: '让 LLM 逐步推理，显著提升复杂任务的准确率',
    prerequisites: ['icl'],
    intuition: {
      analogy: '把思维链想象成数学老师要求学生"写出解题步骤"',
      explanation: '直接问"答案是多少"LLM 容易出错；要求"一步步推理"后，LLM 把复杂问题分解成小步骤，每步都有上文作为约束，最终答案准确率大幅提升。"让我们一步步想"这7个字能显著提升推理能力。',
    },
    code: {
      language: 'python',
      snippet: `# Chain-of-Thought Prompting 示例

# 标准 Prompt（可能出错）
standard_prompt = """
问题：Roger 有5个网球，他买了2罐网球，每罐3个，他现在有多少个？
答案：
"""

# CoT Prompt（逐步推理）
cot_prompt = """
问题：Roger 有5个网球，他买了2罐网球，每罐3个，他现在有多少个？
让我们一步步想：
1. Roger 开始有 5 个网球
2. 他买了 2 罐，每罐 3 个，所以买了 2 × 3 = 6 个
3. 总共 5 + 6 = 11 个
答案：11
---
问题：Janet 上午生产了16个鸡蛋，早餐吃了3个，用4个做了松饼。
她把剩下的鸡蛋以每个2美元的价格卖出，赚了多少钱？
让我们一步步想：
"""

print("Zero-shot CoT 魔法短语：")
print("'Let\\'s think step by step'")
print("'让我们一步步来分析'")
print()
print("Few-shot CoT 效果更佳，在 Prompt 中提供推理示例")
print("Self-Consistency：多次采样 CoT，投票选最一致答案")`,
      explanation: '展示标准 Prompt vs CoT Prompt 的区别，以及 few-shot CoT 的结构',
    },
    misconceptions: [
      {
        myth: '思维链只是让模型输出更长，没有本质帮助',
        reality: 'CoT 显著提升复杂推理任务准确率（多步数学题可提升20%+），是实质性改进',
      },
      {
        myth: '思维链的中间推理步骤一定是正确的',
        reality: 'LLM 可能产生"幻觉推理"：推理步骤看起来合理但实际有误，需要验证最终答案',
      },
    ],
    relatedConcepts: ['icl', 'agent', 'emergence'],
    furtherReading: [
      {
        title: 'Chain-of-Thought Prompting Elicits Reasoning in LLMs',
        url: 'https://arxiv.org/abs/2201.11903',
        type: 'Paper',
      },
      {
        title: 'Self-Consistency Improves Chain of Thought Reasoning',
        url: 'https://arxiv.org/abs/2203.11171',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'agent',
    nameZh: 'Agent 架构',
    nameEn: 'AI Agent',
    layer: 5,
    oneLiner: '让 LLM 自主规划、调用工具、迭代执行复杂任务的系统',
    prerequisites: ['rag', 'icl'],
    intuition: {
      analogy: '把 AI Agent 想象成一个会使用工具箱的智能助手',
      explanation: 'LLM 本身只能对话，Agent 让它能调用搜索引擎、执行代码、操作文件系统。ReAct 模式：思考（Reason）→ 行动（Act）→ 观察结果→ 再思考，形成闭环，自主完成"订一张明天去北京的机票"这样的复杂任务。',
    },
    code: {
      language: 'python',
      snippet: `# 简化版 ReAct Agent 框架示意
import json

# 工具定义
def search(query: str) -> str:
    return f"搜索结果: {query} 的相关信息..."

def calculator(expr: str) -> str:
    try:
        return str(eval(expr))
    except Exception as e:
        return f"计算错误: {e}"

TOOLS = {"search": search, "calculator": calculator}

def react_agent(llm_response: str):
    """解析 LLM 的 ReAct 格式输出并执行工具"""
    lines = llm_response.strip().split("\\n")
    for line in lines:
        if line.startswith("Thought:"):
            print(f"思考: {line[8:]}")
        elif line.startswith("Action:"):
            action = json.loads(line[7:])
            tool, args = action["tool"], action["args"]
            result = TOOLS[tool](**args)
            print(f"执行工具 {tool}: {result}")
            return result
    return None

# 示例 LLM 输出格式
example_output = """
Thought: 需要搜索 GPT-4 的发布时间
Action: {"tool": "search", "args": {"query": "GPT-4 发布时间"}}
"""
react_agent(example_output)`,
      explanation: '实现 ReAct Agent 的工具调用解析框架，展示思考-行动-观察的交互循环',
    },
    misconceptions: [
      {
        myth: 'AI Agent 已经能够自主完成所有复杂任务',
        reality: '当前 Agent 在长链任务中错误会累积，可靠性仍是最大挑战；需要人类监督',
      },
      {
        myth: 'Agent 就是给 LLM 加工具，没有额外难度',
        reality: '规划能力、工具使用准确性、错误恢复、上下文管理都是 Agent 的核心难题',
      },
    ],
    relatedConcepts: ['cot', 'rag', 'icl'],
    furtherReading: [
      {
        title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
        url: 'https://arxiv.org/abs/2210.03629',
        type: 'Paper',
      },
      {
        title: 'LangChain Agents Documentation',
        url: 'https://python.langchain.com/docs/concepts/agents/',
        type: 'Tutorial',
      },
    ],
  },
  {
    id: 'multimodal',
    nameZh: '多模态',
    nameEn: 'Multimodal',
    layer: 5,
    oneLiner: '将图像、音频、视频等多种模态统一到同一个 Transformer 框架',
    prerequisites: ['embedding', 'transformer-block'],
    intuition: {
      analogy: '把多模态模型想象成同时会读书、看图、听讲的全能学生',
      explanation: '文本、图像、音频在底层都是数字序列，只要能转成 token 序列，Transformer 就能统一处理。GPT-4V 把图像切成 patch，编码成 token 序列与文字混合输入，让模型"看图说话"。',
    },
    misconceptions: [
      {
        myth: '多模态模型只是文本模型加上图像处理模块的简单拼接',
        reality: '真正的多模态模型需要对齐不同模态的嵌入空间，让模型理解模态间的语义对应关系',
      },
      {
        myth: '多模态模型的图像理解和文本理解使用完全不同的机制',
        reality: 'ViT 等方法把图像 patch 当作 token，使图像和文本能在同一注意力机制下交互',
      },
    ],
    relatedConcepts: ['vit', 'embedding', 'transformer-block'],
    furtherReading: [
      {
        title: 'GPT-4 Technical Report',
        url: 'https://arxiv.org/abs/2303.08774',
        type: 'Paper',
      },
      {
        title: 'CLIP: Learning Transferable Visual Models from Natural Language',
        url: 'https://arxiv.org/abs/2103.00020',
        type: 'Paper',
      },
    ],
  },
  {
    id: 'vit',
    nameZh: '视觉 Transformer',
    nameEn: 'Vision Transformer',
    layer: 5,
    oneLiner: '把图像切成 patch 序列，用 Transformer 做视觉理解',
    prerequisites: ['transformer-block', 'multimodal'],
    intuition: {
      analogy: '把 ViT 想象成把图画切成拼图块再用 Transformer 分析它们的关系',
      explanation: '把 224×224 图像切成 14×14=196 个 16×16 的小块（patch），每个 patch 展平并线性投影成 token，再加上 [CLS] token 和位置编码，送入标准 Transformer。ViT 证明了 Transformer 在视觉任务上可以媲美 CNN。',
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn

class PatchEmbedding(nn.Module):
    """把图像切成 patch 并投影为 embedding 序列"""
    def __init__(self, img_size=224, patch_size=16, in_channels=3, d_model=768):
        super().__init__()
        self.num_patches = (img_size // patch_size) ** 2
        # 用卷积同时完成切patch和投影
        self.projection = nn.Conv2d(
            in_channels, d_model,
            kernel_size=patch_size, stride=patch_size
        )
        # CLS token 和位置编码
        self.cls_token = nn.Parameter(torch.zeros(1, 1, d_model))
        self.pos_embed = nn.Parameter(
            torch.zeros(1, self.num_patches + 1, d_model)
        )

    def forward(self, x):
        B = x.shape[0]
        # (B, C, H, W) -> (B, d_model, H/p, W/p) -> (B, num_patches, d_model)
        x = self.projection(x).flatten(2).transpose(1, 2)
        cls = self.cls_token.expand(B, -1, -1)
        x = torch.cat([cls, x], dim=1)
        return x + self.pos_embed

patch_emb = PatchEmbedding(img_size=224, patch_size=16, d_model=768)
img = torch.randn(2, 3, 224, 224)
tokens = patch_emb(img)
print("图像 Token 序列形状:", tokens.shape)  # (2, 197, 768)`,
      explanation: '实现 ViT 的 Patch Embedding，展示图像从像素到 Token 序列的转换过程',
    },
    misconceptions: [
      {
        myth: 'ViT 完全取代了 CNN，CNN 已经过时',
        reality: 'CNN 在小数据集和需要平移不变性的场景仍有优势；ViT 需要大规模数据预训练',
      },
      {
        myth: 'ViT 的 patch 必须是正方形且大小固定',
        reality: '可变分辨率 ViT（FlexiViT 等）支持不同 patch 大小；多模态模型也探索动态 patch 策略',
      },
    ],
    relatedConcepts: ['multimodal', 'transformer-block', 'positional-encoding'],
    furtherReading: [
      {
        title: 'An Image is Worth 16x16 Words: ViT Paper',
        url: 'https://arxiv.org/abs/2010.11929',
        type: 'Paper',
      },
      {
        title: 'The Illustrated Vision Transformer',
        url: 'https://jalammar.github.io/illustrated-stable-diffusion/',
        type: 'Blog',
      },
    ],
  },
  {
    id: 'moe',
    nameZh: '混合专家',
    nameEn: 'Mixture of Experts',
    layer: 5,
    oneLiner: '路由不同输入到不同专家 FFN，用稀疏激活实现高效扩展',
    prerequisites: ['transformer-block', 'scaling-laws'],
    intuition: {
      analogy: '把 MoE 想象成一个大型医院的分诊台',
      explanation: '不同病人（输入 token）被路由到不同科室（专家 FFN）。每次只激活2-4个专家而非全部，但总参数量可以很大。Mixtral 8x7B 有 8 个专家，每次只用 2 个，实现了 7B 的推理成本 + 47B 的模型容量。',
    },
    code: {
      language: 'python',
      snippet: `import torch
import torch.nn as nn
import torch.nn.functional as F

class MoELayer(nn.Module):
    def __init__(self, d_model, num_experts=8, top_k=2, d_ff=2048):
        super().__init__()
        self.num_experts = num_experts
        self.top_k = top_k
        # 路由器：决定哪些专家被激活
        self.router = nn.Linear(d_model, num_experts, bias=False)
        # 多个专家 FFN
        self.experts = nn.ModuleList([
            nn.Sequential(nn.Linear(d_model, d_ff), nn.GELU(),
                          nn.Linear(d_ff, d_model))
            for _ in range(num_experts)
        ])

    def forward(self, x):
        B, S, D = x.shape
        x_flat = x.view(-1, D)   # (B*S, D)
        # 路由分数
        router_logits = self.router(x_flat)
        # 选 top-k 专家
        top_k_scores, top_k_indices = torch.topk(
            F.softmax(router_logits, dim=-1), self.top_k, dim=-1
        )
        # 简化：对 top-k 专家的输出加权求和
        output = torch.zeros_like(x_flat)
        for k in range(self.top_k):
            expert_idx = top_k_indices[:, k]
            weight = top_k_scores[:, k:k+1]
            for i, expert in enumerate(self.experts):
                mask = (expert_idx == i)
                if mask.any():
                    output[mask] += weight[mask] * expert(x_flat[mask])
        return output.view(B, S, D)

moe = MoELayer(d_model=512, num_experts=8, top_k=2)
x = torch.randn(2, 10, 512)
print("MoE 输出形状:", moe(x).shape)`,
      explanation: '实现简化版 MoE 层：路由器选 top-k 专家，对各专家输出加权合并',
    },
    misconceptions: [
      {
        myth: 'MoE 模型推理速度比同参数量的密集模型慢',
        reality: 'MoE 每次推理只激活部分专家，推理 FLOPs 更低，速度可以比同参数密集模型更快',
      },
      {
        myth: '专家数量越多 MoE 模型越好',
        reality: '专家过多会导致路由不均衡（专家塌陷）和通信开销增加，需要辅助损失函数平衡',
      },
    ],
    relatedConcepts: ['transformer-block', 'scaling-laws', 'ffn'],
    furtherReading: [
      {
        title: 'Mixtral of Experts',
        url: 'https://arxiv.org/abs/2401.04088',
        type: 'Paper',
      },
      {
        title: 'Switch Transformers: Scaling to Trillion Parameter Models',
        url: 'https://arxiv.org/abs/2101.03961',
        type: 'Paper',
      },
    ],
  },
];

export const conceptsFullMap = new Map(conceptsFull.map(c => [c.id, c]));
