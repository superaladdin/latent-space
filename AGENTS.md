# Latent Space — LLM 互动学习平台

## 项目使命

打造一座"数字化的 AI 学院"，以交互式可视化和动手实验为核心，让有基础编程/数学素养的学习者，从向量空间到 Transformer 到 RLHF，真正获得对大语言模型的**直觉级理解**。

不是论文翻译，不是 API 教程，而是让你"看见"和"触摸"每一个抽象概念。

---

## 一、技术栈

| 技术 | 用途 |
|------|------|
| Next.js 14+ (App Router) | 框架，SSG 静态生成 |
| TypeScript | 类型安全 |
| Tailwind CSS 4 | 样式系统 |
| Framer Motion | 页面过渡、交互动画 |
| D3.js | 2D 可视化（注意力热力图、图谱、图表） |
| Three.js / React Three Fiber | 3D 向量空间可视化 |
| mathjs | 前端矩阵运算（向量实验、注意力计算） |
| KaTeX | 数学公式渲染 |
| MDX | 内容（概念深度解读） |
| Zustand | 轻量状态管理 |
| localStorage | 学习进度、笔记持久化 |
| Vercel | 部署目标 |

---

## 二、视觉设计规范

### 设计理念
"暖白学术" — 沿用 Agora 的暖白底色和学术气质，但将希腊装饰元素替换为神经网络/电路纹路。

### 配色
- 主背景: `#FFFFFF` (纯白)
- 次级背景: `#F8F6F1` (暖白/羊皮纸色)
- 卡片背景: `#FFFFFF` (白色 + shadow)
- 卡片悬浮: `#F0EDE6` (暖灰米色)
- 主文字色: `#1a1a2e` (深藏墨色)
- 次级文字: `#4a4a5a` (中灰)
- 强调色/主题色: `#6366F1` (靛蓝/Indigo，代表神经网络的电信号)
- 第二强调色: `#8B5CF6` (紫罗兰，代表潜在空间)
- 成功/激活色: `#10B981` (翠绿，代表梯度流)
- 警告/高亮色: `#F59E0B` (琥珀金，代表注意力权重高亮)
- 导航栏背景: `#1a1a2e` (深色，与白底对比)
- 导航栏文字: `#f5f0e8` (象牙白)
- 边框/分隔线: `#E5E1D8` (暖灰)
- 代码块背景: `#1E1E2E` (暗色，类 VS Code)
- 代码块文字: `#E2E8F0`

### 字体
- 标题: "Space Grotesk" (Google Fonts，几何无衬线，科技感但不冰冷)
- 正文: "Inter" (Google Fonts)
- 代码/公式: "JetBrains Mono" (Google Fonts，等宽)
- 中文回退: "Noto Sans SC"

### 装饰元素（替代 Agora 的希腊回纹）
- 神经网络节点连线纹路 (Neural Network Pattern) — 用作分隔线和背景装饰
- 电路板走线 (Circuit Trace) 风格的边框装饰
- 数据流粒子动画（首页背景）——点和线在空间中流动，模拟神经网络信号传递
- 数学公式作为装饰性背景元素（半透明，大字号，作为页面点缀）

---

## 三、页面路由结构

Copy
/ → 首页: 概念知识图谱 (Concept Constellation) /concepts/[id] → 概念详情页（深度解读） /papers → 里程碑论文列表 /papers/[id] → 论文导读页 /timeline → AI 发展里程碑时间线 /lab → 交互实验室首页 /lab/word-vectors → 词向量游乐场 /lab/attention → 注意力可视化器 /lab/transformer → Transformer 逐步模拟器 /lab/tokenizer → Tokenizer 拆解器 /lab/temperature → Temperature 采样实验 /lab/gradient → 梯度下降可视化 /build → 架构拆解器 (Build-a-Transformer) /tracker → 学习追踪


---

## 四、六大功能模块

### 模块 1: 概念知识图谱 (首页)
交互式力导向图谱，展示 LLM 知识体系的概念关系网络。
- 节点 = 核心概念（向量、矩阵、嵌入、注意力、Transformer、RLHF 等）
- 连线 = 前置依赖关系（要理解"注意力"必须先理解"向量"和"矩阵"）
- 节点按五个层级着色:
  - 第一层 数学地基: `#10B981` (翠绿)
  - 第二层 神经网络基础: `#3B82F6` (蓝)
  - 第三层 Transformer 架构: `#6366F1` (靛蓝)
  - 第四层 从 Transformer 到 LLM: `#8B5CF6` (紫)
  - 第五层 应用与前沿: `#F59E0B` (琥珀)
- 点击节点展开概念摘要卡片（一句话定义 + 所属层级 + 前置概念 + "深入学习"链接）
- 支持拖拽、缩放
- 用户已掌握的概念节点显示完成标记

### 模块 2: 分层概念导读
每个概念的详情页包含:
- 一句话定义
- 直觉解释（类比/比喻，用日常语言）
- 数学表达（KaTeX 渲染）
- 可视化图示（内嵌 D3/Canvas 小型可视化）
- 代码示例（Python/PyTorch 伪代码，语法高亮）
- 常见误解（"很多人以为...实际上..."）
- 与其他概念的关系
- 延伸阅读链接（论文、博客、视频）

### 模块 3: 交互实验室（核心亮点）

#### 实验 1 — 词向量游乐场 (/lab/word-vectors)
- 预加载一组 50-100 个常用词的 2D 降维坐标（预计算数据）
- 2D 散点图展示词在向量空间中的位置
- 交互：
  - 搜索/点击单词，高亮其位置
  - 向量运算面板：选择三个词做 A - B + C 运算，观察结果最近邻
  - 预设经典实验：king - man + woman ≈ queen; Paris - France + Japan ≈ Tokyo
  - 相似度计算器：选两个词，显示余弦相似度值和角度可视化
  - 用 Three.js 的可选 3D 视图

#### 实验 2 — 注意力可视化器 (/lab/attention)
- 预设 5-6 个示例句子
- 显示 Self-Attention 热力图（哪些词在关注哪些词）
- 用预计算的注意力权重数据（从真实模型提取）
- 交互：
  - 点击某个词，高亮它的注意力分布
  - 切换不同的注意力头（Head 1~8），观察每个头关注的模式不同
  - 显示 Q、K、V 矩阵的数值（简化版，4-6 个 token，低维）
  - 手动调整某个注意力权重，观察输出变化
- 底部解释区：逐步讲解 Attention(Q,K,V) = softmax(QK^T/√d)V

#### 实验 3 — Transformer 逐步模拟器 (/lab/transformer)
- 动画模拟模式（非真实计算，用预计算数据驱动动画）
- 输入：一个短句（如 "The cat sat"）
- 可视化数据流经 Transformer 各组件的全过程：
  - Step 1: Tokenization（文本→Token ID）
  - Step 2: Token Embedding（ID→向量，用色彩表示维度值）
  - Step 3: Positional Encoding（叠加位置信息，用波浪动画）
  - Step 4: Multi-Head Attention（Q/K/V 矩阵运算动画，注意力热力图生成）
  - Step 5: Add & LayerNorm（残差连接的可视化——两条路径合并）
  - Step 6: Feed-Forward Network（通过 MLP 的维度变化动画）
  - Step 7: 重复 N 层（缩略显示）
  - Step 8: 输出层（logits→softmax→概率分布→预测下一个 Token）
- 每步可暂停、回退、查看中间数值
- 进度条显示当前位于哪个阶段

#### 实验 4 — Tokenizer 拆解器 (/lab/tokenizer)
- 真实计算（前端 JS 实现简化版 BPE）
- 输入任意文本，实时显示：
  - 分词结果（每个 token 用不同颜色高亮）
  - Token 数量
  - 每个 token 的 ID
- 预设有趣的对比实验：
  - "Hello" vs "hello"（大小写）
  - "ChatGPT" vs "chat gpt"（专有名词）
  - 中文 vs 英文（token 效率对比）
  - emoji 和特殊字符
  - 代码片段
- 逐步动画模式：展示 BPE 合并过程（从字符级到子词级）

#### 实验 5 — Temperature 采样实验 (/lab/temperature)
- 预设一个 prompt（如 "Once upon a time"）
- 显示模型输出的 logits 概率分布柱状图（前 20 个候选词）
- 可调参数：
  - Temperature 滑块 (0.1 ~ 2.0)
  - Top-p 滑块 (0.1 ~ 1.0)
  - Top-k 滑块 (1 ~ 100)
- 实时观察：
  - 柱状图随参数变化重新分布
  - Temperature=0 时分布极度集中
  - Temperature=2 时分布接近均匀
  - Top-p 的截断效果可视化
- 预计算数据驱动（不需要真实模型推理）
- 多次采样按钮：观察同一设置下不同采样结果的多样性

#### 实验 6 — 梯度下降可视化 (/lab/gradient)
- 真实计算（mathjs）
- 3D 损失函数曲面（Three.js）：用几个预设函数（碗形、马鞍形、多局部最小值）
- 一个小球在曲面上"滚动"寻找最低点
- 可调参数：
  - 学习率 (0.001 ~ 1.0)
  - 优化器类型（SGD / Momentum / Adam）
  - 起始位置（可点击曲面选择）
- 观察：
  - 学习率太大→震荡/发散
  - 学习率太小→收敛极慢
  - Momentum 的加速效果
  - Adam 的自适应特性
  - 局部最小值陷阱
- 轨迹记录：在曲面上画出小球的完整移动路径

### 模块 4: 架构拆解器 Build-a-Transformer (/build)
- 左侧：可拖拽的组件面板（积木块）
  - Token Embedding 块
  - Positional Encoding 块
  - Multi-Head Attention 块
  - Add & LayerNorm 块
  - Feed-Forward Network 块
  - Output Linear 块
  - Softmax 块
- 右侧：拼装画布（垂直流程图区域）
- 交互：
  - 拖拽组件到画布上排列
  - 组件之间自动连线
  - 拼错顺序时，连线变红 + 提示为什么不对（如"注意力之前需要先做 Embedding"）
  - 拼对后，画布变为动画模式——数据块（色彩方块）从顶部流入，经过各组件流出
  - 可切换预设架构对比：GPT (Decoder-only)、BERT (Encoder-only)、T5 (Encoder-Decoder)
- 完成后显示与标准架构的对比 + 得分

### 模块 5: 里程碑时间线 (/timeline)
横向可滚动交互时间线，覆盖 1943-2025 年：

分轨道:
- 基础理论 (蓝色): 感知机、反向传播、LSTM、注意力机制
- 语言模型 (靛蓝): Word2Vec、ELMo、GPT系列、BERT、LLaMA
- 关键突破 (紫色): Transformer、Scaling Laws、RLHF、CoT
- 产品应用 (琥珀): ChatGPT、Claude、Midjourney、Copilot

### 模块 6: 学习追踪 (/tracker)
- 概念掌握进度（按五层统计）
- 实验完成记录
- Markdown 笔记编辑器
- 测验中心（3 套，各 10 题）
- 学习路径推荐

---

## 五、概念数据体系

### 第一层: 数学地基 (Foundation)

| 概念 ID | 概念名 | 英文 | 一句话定义 | 前置概念 |
|---------|--------|------|-----------|---------|
| vector | 向量 | Vector | 在多维空间中有大小和方向的量，是表示数据的基本单位 | 无 |
| vector-space | 向量空间 | Vector Space | 向量所存在的数学空间，定义了加法和标量乘法运算 | vector |
| matrix | 矩阵 | Matrix | 按行列排列的数字阵列，表示线性变换 | vector |
| matrix-multiply | 矩阵乘法 | Matrix Multiplication | 两个矩阵的组合运算，本质是线性变换的复合 | matrix |
| dot-product | 点积 | Dot Product | 两个向量对应元素乘积之和，衡量向量间的相似程度 | vector |
| cosine-similarity | 余弦相似度 | Cosine Similarity | 两个向量夹角的余弦值，衡量方向的相似性（-1到1） | dot-product |
| softmax | Softmax 函数 | Softmax | 将任意实数向量转换为概率分布的函数 | vector |
| cross-entropy | 交叉熵 | Cross-Entropy | 衡量两个概率分布之间差异的指标，常用作损失函数 | softmax |
| high-dim | 高维空间直觉 | High-Dimensional Space | 维度远超3的空间，人类无法直接可视化但机器能运算 | vector-space |
| dimensionality-reduction | 降维 | Dimensionality Reduction | 将高维数据映射到低维空间以便可视化（PCA、t-SNE） | high-dim |

### 第二层: 神经网络基础 (Neural Network Basics)

| 概念 ID | 概念名 | 英文 | 一句话定义 | 前置概念 |
|---------|--------|------|-----------|---------|
| neuron | 神经元/感知机 | Neuron/Perceptron | 接收输入、加权求和、通过激活函数输出的基本计算单元 | matrix-multiply |
| activation | 激活函数 | Activation Function | 为神经网络引入非线性的函数（ReLU、GELU、Sigmoid 等） | neuron |
| loss-function | 损失函数 | Loss Function | 衡量模型预测与真实值差距的函数，训练的优化目标 | cross-entropy |
| gradient | 梯度 | Gradient | 多元函数在某点的偏导数向量，指向函数增长最快的方向 | matrix, loss-function |
| backprop | 反向传播 | Backpropagation | 通过链式法则高效计算每个参数梯度的算法 | gradient, neuron |
| gradient-descent | 梯度下降 | Gradient Descent | 沿梯度反方向迭代更新参数以最小化损失的优化算法 | gradient |
| learning-rate | 学习率 | Learning Rate | 控制每次参数更新步长大小的超参数 | gradient-descent |
| embedding | 嵌入 | Embedding | 将离散符号（词、Token）映射为连续稠密向量的技术 | vector-space, neuron |
| mlp | 多层感知机 | Multi-Layer Perceptron (MLP) | 多层神经元堆叠的全连接网络 | neuron, activation, backprop |

### 第三层: Transformer 架构 (核心)

| 概念 ID | 概念名 | 英文 | 一句话定义 | 前置概念 |
|---------|--------|------|-----------|---------|
| tokenization | 分词 | Tokenization | 将文本拆分为模型可处理的最小单位(Token)的过程 | 无 |
| bpe | 字节对编码 | Byte-Pair Encoding (BPE) | 通过迭代合并高频字符对来构建子词词表的分词算法 | tokenization |
| positional-encoding | 位置编码 | Positional Encoding | 为 Token 嵌入向量注入序列位置信息的技术 | embedding |
| self-attention | 自注意力 | Self-Attention | 让序列中每个位置都能"关注"其他所有位置的机制 | dot-product, softmax, matrix-multiply |
| qkv | Q/K/V 矩阵 | Query, Key, Value | 注意力机制的三个投影矩阵：查询、键、值 | self-attention, matrix-multiply |
| multi-head | 多头注意力 | Multi-Head Attention | 并行运行多组注意力计算，捕捉不同类型的关系模式 | self-attention, qkv |
| ffn | 前馈网络 | Feed-Forward Network | Transformer 中注意力层后的两层全连接网络（扩展-压缩） | mlp |
| residual | 残差连接 | Residual Connection | 将层的输入直接加到输出上的跳跃连接，缓解梯度消失 | gradient, backprop |
| layer-norm | 层归一化 | Layer Normalization | 对每个样本的隐藏层输出做归一化，稳定训练 | neuron |
| transformer-block | Transformer 块 | Transformer Block | 由多头注意力 + FFN + 残差 + LayerNorm 组成的完整层单元 | multi-head, ffn, residual, layer-norm |
| encoder-decoder | 编码器与解码器 | Encoder vs Decoder | 编码器双向看全文(BERT)，解码器只看过去(GPT)，或两者结合(T5) | transformer-block |
| masked-attention | 掩码注意力 | Masked Self-Attention | 解码器中防止"偷看"未来 Token 的注意力掩码 | self-attention |

### 第四层: 从 Transformer 到 LLM

| 概念 ID | 概念名 | 英文 | 一句话定义 | 前置概念 |
|---------|--------|------|-----------|---------|
| pretraining | 预训练 | Pre-training | 在大规模语料上通过 Next Token Prediction 训练模型的基础阶段 | transformer-block, cross-entropy |
| next-token | 下一个 Token 预测 | Next Token Prediction | GPT 的核心训练目标：给定前文预测下一个最可能的 Token | masked-attention, softmax |
| scaling-laws | 缩放定律 | Scaling Laws | 模型性能与参数量、数据量、计算量之间的幂律关系 | pretraining |
| emergence | 涌现能力 | Emergence | 模型规模超过阈值后突然出现的能力（如推理、翻译） | scaling-laws |
| sft | 监督微调 | Supervised Fine-Tuning (SFT) | 用人工标注的指令-回答数据对模型进行有监督训练 | pretraining |
| rlhf | RLHF | Reinforcement Learning from Human Feedback | 用人类偏好训练奖励模型，再用 RL 优化语言模型的对齐方法 | sft |
| reward-model | 奖励模型 | Reward Model | 学习人类偏好、为模型输出打分的辅助模型 | rlhf |
| context-window | 上下文窗口 | Context Window | 模型一次能处理的最大 Token 数量 | positional-encoding, self-attention |
| kv-cache | KV 缓存 | KV Cache | 推理时缓存已计算的 Key/Value 矩阵以避免重复计算 | qkv, context-window |
| temperature | 温度参数 | Temperature | 控制输出概率分布锐度的采样参数（越高越随机） | softmax, next-token |
| top-p | Top-p 采样 | Nucleus Sampling | 从累积概率达到 p 的最小词集中采样的策略 | temperature |
| rope | 旋转位置编码 | RoPE (Rotary Position Embedding) | 通过旋转矩阵在注意力中编码相对位置的方法 | positional-encoding |

### 第五层: 应用与前沿

| 概念 ID | 概念名 | 英文 | 一句话定义 | 前置概念 |
|---------|--------|------|-----------|---------|
| rag | 检索增强生成 | RAG (Retrieval-Augmented Generation) | 结合外部知识检索和 LLM 生成的架构 | embedding, context-window |
| vector-db | 向量数据库 | Vector Database | 专门存储和高效检索向量嵌入的数据库系统 | embedding, cosine-similarity |
| icl | 上下文学习 | In-Context Learning (ICL) | LLM 仅通过 prompt 中的示例就能学习新任务的能力 | context-window, emergence |
| cot | 思维链 | Chain-of-Thought (CoT) | 引导模型逐步推理而非直接给出答案的 prompting 技术 | icl |
| agent | Agent 架构 | AI Agent | 具备规划、工具调用、记忆能力的自主 AI 系统 | rag, icl |
| multimodal | 多模态 | Multimodal | 同时处理文本、图像、音频等多种数据类型的模型 | embedding, transformer-block |
| vit | 视觉 Transformer | Vision Transformer (ViT) | 将图像分为 patch 并用 Transformer 处理的视觉模型 | transformer-block, multimodal |
| moe | 混合专家 | Mixture of Experts (MoE) | 每次推理只激活部分参数的稀疏架构，提高效率 | transformer-block, scaling-laws |

---

## 六、里程碑论文数据

| 论文 ID | 标题 | 作者/机构 | 年份 | 核心贡献 | 导读深度 | arXiv/链接 |
|---------|------|----------|------|---------|---------|-----------|
| word2vec | Efficient Estimation of Word Representations in Vector Space | Mikolov et al. / Google | 2013 | Word2Vec，词向量革命 | 全文导读 | https://arxiv.org/abs/1301.3781 |
| seq2seq | Sequence to Sequence Learning with Neural Networks | Sutskever et al. / Google | 2014 | 编码器-解码器架构 | 概览 | https://arxiv.org/abs/1409.3215 |
| attention-bahdanau | Neural Machine Translation by Jointly Learning to Align and Translate | Bahdanau et al. | 2014 | 注意力机制的诞生 | 全文导读 | https://arxiv.org/abs/1409.0473 |
| transformer | Attention Is All You Need | Vaswani et al. / Google | 2017 | Transformer 架构 | 逐节导读 | https://arxiv.org/abs/1706.03762 |
| bert | BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding | Devlin et al. / Google | 2018 | 双向预训练 | 全文导读 | https://arxiv.org/abs/1810.04805 |
| gpt2 | Language Models are Unsupervised Multitask Learners | Radford et al. / OpenAI | 2019 | GPT-2，零样本能力 | 全文导读 | https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf |
| scaling-laws-paper | Scaling Laws for Neural Language Models | Kaplan et al. / OpenAI | 2020 | 缩放定律 | 全文导读 | https://arxiv.org/abs/2001.08361 |
| gpt3 | Language Models are Few-Shot Learners | Brown et al. / OpenAI | 2020 | GPT-3，涌现与 ICL | 重点导读 | https://arxiv.org/abs/2005.14165 |
| vit-paper | An Image is Worth 16x16 Words | Dosovitskiy et al. / Google | 2020 | Vision Transformer | 概览 | https://arxiv.org/abs/2010.11929 |
| instructgpt | Training language models to follow instructions with human feedback | Ouyang et al. / OpenAI | 2022 | InstructGPT，RLHF 对齐 | 全文导读 | https://arxiv.org/abs/2203.02155 |
| chinchilla | Training Compute-Optimal Large Language Models | Hoffmann et al. / DeepMind | 2022 | Chinchilla 缩放定律修正 | 概览 | https://arxiv.org/abs/2203.15556 |
| llama | LLaMA: Open and Efficient Foundation Language Models | Touvron et al. / Meta | 2023 | 开源大模型 | 概览 | https://arxiv.org/abs/2302.13971 |
| cot-paper | Chain-of-Thought Prompting Elicits Reasoning in Large Language Models | Wei et al. / Google | 2022 | 思维链推理 | 概览 | https://arxiv.org/abs/2201.11903 |
| rag-paper | Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks | Lewis et al. / Meta | 2020 | RAG 架构 | 概览 | https://arxiv.org/abs/2005.11401 |

### 延伸阅读资源链接
- Jay Alammar: The Illustrated Transformer — https://jalammar.github.io/illustrated-transformer/
- Jay Alammar: The Illustrated GPT-2 — https://jalammar.github.io/illustrated-gpt2/
- 3Blue1Brown: Transformers Deep Learning — https://www.3blue1brown.com/lessons/gpt
- 3Blue1Brown: Attention — https://www.3blue1brown.com/lessons/attention
- Brendan Bycroft: LLM Visualization (3D) — https://bbycroft.net/llm
- Polo Club: Transformer Explainer — https://poloclub.github.io/transformer-explainer/
- Lilian Weng: The Transformer Family — https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/

---

## 七、时间线事件数据

### 基础理论轨道

| 年份 | 事件 | 人物/机构 | 意义 |
|------|------|----------|------|
| 1943 | McCulloch-Pitts 神经元模型 | McCulloch & Pitts | 人工神经网络的数学奠基 |
| 1958 | 感知机 (Perceptron) | Frank Rosenblatt | 第一个可学习的人工神经网络 |
| 1969 | 《感知机》一书指出线性不可分问题 | Minsky & Papert | 引发第一次 AI 寒冬 |
| 1986 | 反向传播算法普及 | Rumelhart, Hinton, Williams | 使多层网络训练成为可能 |
| 1997 | LSTM 长短时记忆网络 | Hochreiter & Schmidhuber | 解决 RNN 长距离依赖问题 |
| 2012 | AlexNet 赢得 ImageNet | Alex Krizhevsky / Hinton 实验室 | 深度学习革命的起点 |
| 2014 | GAN 生成对抗网络 | Ian Goodfellow | 生成模型新范式 |
| 2014 | 注意力机制提出 | Bahdanau et al. | Transformer 的关键前身 |

### 语言模型轨道

| 年份 | 事件 | 人物/机构 | 意义 |
|------|------|----------|------|
| 2013 | Word2Vec | Mikolov / Google | 词嵌入革命，"king - man + woman = queen" |
| 2014 | GloVe 词向量 | Stanford NLP | 全局统计 + 局部上下文的词向量 |
| 2017 | Transformer | Vaswani et al. / Google | "Attention Is All You Need"，划时代架构 |
| 2018 | ELMo 上下文嵌入 | Allen AI | 同一词在不同上下文中有不同表示 |
| 2018 | GPT-1 | OpenAI | 生成式预训练 + 微调范式 |
| 2018 | BERT | Google | 双向预训练，NLU 全面突破 |
| 2019 | GPT-2 | OpenAI | 15亿参数，零样本能力，"太危险不敢发布" |
| 2020 | GPT-3 | OpenAI | 1750亿参数，涌现能力，少样本学习 |
| 2021 | Codex / GitHub Copilot | OpenAI / GitHub | 代码生成，LLM 进入开发者工具 |
| 2022 | InstructGPT | OpenAI | RLHF 对齐方法 |
| 2022 | ChatGPT 发布 (11月) | OpenAI | LLM 进入大众视野，增长最快消费产品 |
| 2023 | GPT-4 | OpenAI | 多模态，推理能力飞跃 |
| 2023 | LLaMA | Meta | 开源大模型，引发开源浪潮 |
| 2023 | Claude / Claude 2 | Anthropic | Constitutional AI，安全对齐 |
| 2024 | Claude 3 / GPT-4o | Anthropic / OpenAI | 多模态成为标配 |
| 2024 | o1 推理模型 | OpenAI | 测试时计算缩放，推理链 |

### 关键突破轨道

| 年份 | 事件 | 意义 |
|------|------|------|
| 2017 | Transformer 架构 | 告别 RNN/CNN，纯注意力 |
| 2020 | Scaling Laws 论文 | 揭示规模与性能的幂律关系 |
| 2022 | Chinchilla 论文 | 修正缩放定律：数据量同样重要 |
| 2022 | Chain-of-Thought | 思维链提示让 LLM 推理 |
| 2022 | RLHF 方法 | 人类偏好对齐技术 |
| 2023 | RAG 架构普及 | 解决知识更新和幻觉问题 |
| 2024 | MoE 混合专家架构 | Mixtral 等高效稀疏模型 |

---

## 八、"Attention Is All You Need" 逐节导读数据

这是核心论文，做最详细的逐节导读（类似 Agora 的《理想国》逐卷导读）：

### Section 1: Introduction
- 当时主流：RNN (LSTM/GRU) 用于序列建模
- RNN 的问题：顺序计算无法并行，长距离依赖衰减
- 注意力已经在 RNN 中使用，但只作为辅助
- 本文提出：完全基于注意力的架构——Transformer

### Section 2: Background
- 之前的并行化尝试：Extended Neural GPU、ByteNet、ConvS2S
- 自注意力（Self-Attention）的已有工作
- 本文：首次将自注意力作为唯一机制（不用 RNN/CNN）

### Section 3: Model Architecture
- 3.1 编码器-解码器整体结构（经典 Figure 1）
- 3.2 注意力机制
  - 3.2.1 Scaled Dot-Product Attention: Attention(Q,K,V) = softmax(QK^T/√d_k)V
  - 3.2.2 Multi-Head Attention: 并行 h 个注意力头，拼接后线性投影
  - 3.2.3 注意力在模型中的三种用法（编码器自注意力、解码器掩码自注意力、编解码器交叉注意力）
- 3.3 Position-wise Feed-Forward Networks: FFN(x) = max(0, xW_1+b_1)W_2+b_2
- 3.4 Embeddings and Softmax
- 3.5 Positional Encoding: 正弦/余弦位置编码公式

### Section 4: Why Self-Attention
- 与 RNN、CNN 的三维度对比：计算复杂度、顺序操作数、最大路径长度
- 自注意力：O(n²·d) 计算，O(1) 顺序操作，O(1) 最大路径

### Section 5: Training
- 训练数据：WMT 英德/英法翻译
- 硬件：8 个 P100 GPU
- 优化器：Adam，学习率 warmup 策略
- 正则化：Residual Dropout、Label Smoothing

### Section 6: Results
- 英德翻译 BLEU 28.4（新 SOTA）
- 英法翻译 BLEU 41.0（新 SOTA，1/4 训练成本）
- 消融实验：多头注意力的头数、维度、注意力类型对比

### Section 7: Conclusion
- Transformer 完全基于注意力，训练更快，效果更好
- 未来方向：应用于图像、音频、视频

---

## 九、Build-a-Transformer 组件验证规则

拖拽拼装时的验证逻辑：

正确的 GPT (Decoder-only) 顺序:
1. Token Embedding
2. Positional Encoding
3. Masked Multi-Head Attention
4. Add & LayerNorm
5. Feed-Forward Network
6. Add & LayerNorm
7. (重复 3-6 N 次)
8. Output Linear
9. Softmax

正确的 BERT (Encoder-only) 顺序:
1. Token Embedding
2. Positional Encoding
3. Multi-Head Attention (无掩码)
4. Add & LayerNorm
5. Feed-Forward Network
6. Add & LayerNorm
7. (重复 3-6 N 次)
8. Output Linear (分类头)

错误示例及提示:
- 把 FFN 放在 Attention 之前 → "前馈网络需要先接收注意力层的输出——注意力帮助每个位置'看到'其他位置，FFN 才能处理这些信息"
- 缺少 Positional Encoding → "Transformer 中注意力是位置无关的——如果不加位置编码，模型无法区分 'The cat sat' 和 'sat cat The'"
- 缺少 LayerNorm → "没有层归一化，深层网络的梯度容易爆炸或消失，训练会不稳定"
- 缺少 Residual → "没有残差连接，梯度需要穿过所有层才能到达底部，深层信息会丢失"

---

## 十、开发分阶段计划

### Phase 1: 项目脚手架 + 首页
- 初始化 Next.js + TypeScript + Tailwind + Framer Motion + Three.js + mathjs + KaTeX
- 全局布局（暖白主题 + 深色导航栏 + 数据流粒子背景 + 神经网络纹路装饰）
- 首页：概念知识图谱（D3.js 力导向图，所有概念节点 + 依赖连线 + 五层着色）
- 至少 5 个概念详情页

### Phase 2: 概念导读系统 + 论文导读
- 所有概念的详情页（含直觉解释、KaTeX 公式、代码示例、可视化图示）
- 论文列表页 + 重点论文导读页
- "Attention Is All You Need" 逐节导读

### Phase 3: 交互实验室（上）
- 词向量游乐场
- 注意力可视化器
- Tokenizer 拆解器

### Phase 4: 交互实验室（下）+ 架构拆解器
- Transformer 逐步模拟器
- Temperature 采样实验
- 梯度下降可视化
- Build-a-Transformer

### Phase 5: 时间线 + 学习追踪 + 部署
- AI 里程碑时间线
- 学习追踪系统
- 测验（30 道题）
- SEO + 部署

---

## 十一、组件命名规范

components/ ├── layout/ │ ├── Navbar.tsx │ ├── Footer.tsx │ └── PageTransition.tsx ├── constellation/ │ ├── ConceptGraph.tsx │ ├── ConceptNode.tsx │ └── ConceptCard.tsx ├── concepts/ │ ├── ConceptOverview.tsx │ ├── IntuitionBlock.tsx │ ├── MathFormula.tsx │ ├── CodeExample.tsx │ ├── MisconceptionBlock.tsx │ └── RelatedLinks.tsx ├── papers/ │ ├── PaperOverview.tsx │ ├── SectionGuide.tsx │ └── PaperSourceLinks.tsx ├── lab/ │ ├── WordVectorPlayground.tsx │ ├── AttentionVisualizer.tsx │ ├── TransformerSimulator.tsx │ ├── TokenizerExplorer.tsx │ ├── TemperatureSampler.tsx │ └── GradientDescentViz.tsx ├── build/ │ ├── ComponentPalette.tsx │ ├── AssemblyCanvas.tsx │ ├── BuildValidator.tsx │ └── DataFlowAnimation.tsx ├── timeline/ │ ├── AITimeline.tsx │ ├── TimelineTrack.tsx │ └── MilestoneCard.tsx ├── tracker/ │ ├── ProgressDashboard.tsx │ ├── NotesEditor.tsx │ └── Quiz.tsx └── ui/ ├── NeuralDivider.tsx ├── CircuitBorder.tsx ├── DataFlowBackground.tsx └── NeuronPatternBg.tsx