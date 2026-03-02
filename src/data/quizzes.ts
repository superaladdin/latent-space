// Quiz data — 3 quizzes × 10 questions each

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedConceptId?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export const QUIZZES: Quiz[] = [
  {
    id: 'math-basics',
    title: '数学基础与神经网络',
    description: '考察向量、矩阵、激活函数、梯度等神经网络的数学基础',
    questions: [
      {
        id: 'q1-cosine',
        question: '余弦相似度为 1 表示什么？',
        options: [
          'A. 两个向量完全相反（夹角 180°）',
          'B. 两个向量完全正交（夹角 90°）',
          'C. 两个向量方向完全相同（夹角 0°）',
          'D. 两个向量没有任何关系',
        ],
        correctIndex: 2,
        explanation: '余弦相似度 = cos(θ)，当 θ = 0° 时，cos(0) = 1，表示两向量方向完全一致。cos(90°) = 0 表示正交，cos(180°) = -1 表示完全相反。',
        relatedConceptId: 'cosine-similarity',
      },
      {
        id: 'q1-relu',
        question: 'ReLU 激活函数的公式是？',
        options: [
          'A. max(0, x)',
          'B. 1 / (1 + e^(-x))',
          'C. tanh(x)',
          'D. x²',
        ],
        correctIndex: 0,
        explanation: 'ReLU（Rectified Linear Unit）= max(0, x)：输入为负时输出 0，为正时原样输出。计算极其简单，且能缓解梯度消失问题，是深度学习中最常用的激活函数。',
        relatedConceptId: 'activation',
      },
      {
        id: 'q1-backprop',
        question: '反向传播算法的核心数学工具是？',
        options: [
          'A. 矩阵转置',
          'B. 链式法则（Chain Rule）',
          'C. 特征分解（Eigendecomposition）',
          'D. 傅里叶变换',
        ],
        correctIndex: 1,
        explanation: '反向传播利用链式法则，将复合函数的导数分解为各层导数之积。例如 ∂L/∂w = ∂L/∂y · ∂y/∂w，从输出层向输入层逐层反向计算每个参数的梯度。',
        relatedConceptId: 'backprop',
      },
      {
        id: 'q1-softmax',
        question: 'Softmax 函数的输出满足什么性质？',
        options: [
          'A. 所有输出值之和为 0',
          'B. 所有输出值都大于 1',
          'C. 所有输出值在 [0,1] 且之和为 1（构成概率分布）',
          'D. 所有输出值相等',
        ],
        correctIndex: 2,
        explanation: 'Softmax(xᵢ) = exp(xᵢ) / Σexp(xⱼ)。由于使用指数函数（始终为正），归一化后每个输出在 [0,1] 之间，且总和恰好为 1，满足概率分布的定义。',
        relatedConceptId: 'softmax',
      },
      {
        id: 'q1-gradient',
        question: '梯度下降中，参数更新的方向是？',
        options: [
          'A. 沿梯度方向（函数值增大最快的方向）',
          'B. 沿梯度反方向（函数值减小最快的方向）',
          'C. 随机方向',
          'D. 与梯度垂直的方向',
        ],
        correctIndex: 1,
        explanation: '梯度 ∇f 指向函数增长最快的方向。为了最小化损失函数，我们沿梯度的"反方向"更新参数：θ = θ - lr × ∇f，每步都往"下坡"走。',
        relatedConceptId: 'gradient-descent',
      },
      {
        id: 'q1-matrix-mult',
        question: '矩阵乘法 A (m×k) 与 B (k×n) 的结果维度是？',
        options: [
          'A. m × k',
          'B. k × n',
          'C. m × n',
          'D. m × k × n',
        ],
        correctIndex: 2,
        explanation: 'A (m×k) 与 B (k×n) 相乘：A 的列数必须等于 B 的行数（都是 k），结果矩阵 C 的维度为 m×n。矩阵乘法是线性变换的复合，在神经网络每一层中无处不在。',
        relatedConceptId: 'matrix-multiply',
      },
      {
        id: 'q1-dot-product',
        question: '向量点积 a·b 的几何含义是？',
        options: [
          'A. 两向量的夹角',
          'B. |a||b|cos(θ)，反映两向量方向的相似程度',
          'C. 两向量的叉积',
          'D. 两向量长度之差',
        ],
        correctIndex: 1,
        explanation: 'a·b = |a||b|cos(θ)，其中 θ 是两向量的夹角。点积同时编码了两个信息：长度（模）和方向相似度（cos）。这是注意力机制中计算 Q·K 相似度的数学基础。',
        relatedConceptId: 'dot-product',
      },
      {
        id: 'q1-embedding',
        question: '词嵌入（Word Embedding）的主要作用是什么？',
        options: [
          'A. 压缩文本文件大小',
          'B. 将离散词汇映射为连续稠密向量，捕获语义关系',
          'C. 统计词频',
          'D. 加密文本内容',
        ],
        correctIndex: 1,
        explanation: '词嵌入将词表中的每个词映射到高维连续空间中的一个向量。训练后，语义相近的词（如"猫"和"狗"）在向量空间中彼此靠近，语义类比关系（king-man+woman≈queen）也能在向量运算中体现。',
        relatedConceptId: 'embedding',
      },
      {
        id: 'q1-loss',
        question: '交叉熵损失函数衡量的是什么？',
        options: [
          'A. 两个向量之间的欧氏距离',
          'B. 模型输出概率分布与真实标签分布之间的差异',
          'C. 模型参数的总大小',
          'D. 训练时间',
        ],
        correctIndex: 1,
        explanation: '交叉熵 H(p,q) = -Σp(x)log(q(x))，衡量真实分布 p 与预测分布 q 的差异。分类任务中，真实标签为 one-hot，交叉熵退化为 -log(预测正确类别的概率)，鼓励模型提高正确答案的概率。',
        relatedConceptId: 'cross-entropy',
      },
      {
        id: 'q1-lr',
        question: '学习率过大会导致什么问题？',
        options: [
          'A. 训练速度太慢',
          'B. 模型参数无法更新',
          'C. 梯度震荡、发散，无法收敛',
          'D. 过拟合训练数据',
        ],
        correctIndex: 2,
        explanation: '学习率控制每步参数更新的步长。步长过大：参数"跳过"最优点，在谷底两侧来回震荡甚至发散；步长过小：收敛极慢。适当的学习率是训练稳定性的关键，这也是 Adam 等自适应优化器存在的原因。',
        relatedConceptId: 'learning-rate',
      },
    ],
  },
  {
    id: 'transformer',
    title: 'Transformer 架构',
    description: '深入考察 Transformer 各组件的原理、功能和设计选择',
    questions: [
      {
        id: 'q2-sqrt-dk',
        question: 'Transformer 自注意力公式中，QK^T 除以 √d_k 的目的是？',
        options: [
          'A. 加速矩阵乘法计算',
          'B. 防止梯度消失',
          'C. 防止点积值过大导致 softmax 进入饱和区（梯度接近0）',
          'D. 减少模型参数量',
        ],
        correctIndex: 2,
        explanation: '当 d_k 较大时，QK^T 的值分布方差增大，导致 softmax 的输入极大或极小，softmax 进入饱和区后梯度趋近于0，训练困难。除以 √d_k 将方差控制在合理范围，保证 softmax 梯度健康。',
        relatedConceptId: 'self-attention',
      },
      {
        id: 'q2-multi-head',
        question: '多头注意力的"多头"指什么？',
        options: [
          'A. 多个 Transformer 层叠加',
          'B. 多组并行、独立的 Q/K/V 注意力计算，各头关注不同的语言关系',
          'C. 多个输入序列同时处理',
          'D. 多个损失函数联合优化',
        ],
        correctIndex: 1,
        explanation: '多头注意力将 d_model 分为 h 组，每组独立进行 Q/K/V 投影和注意力计算。不同的头可以专注于不同的语言关系（如：第1头关注语法依存，第2头关注指代，第3头关注语义相似）。最后拼接所有头的输出再线性投影。',
        relatedConceptId: 'multi-head-attention',
      },
      {
        id: 'q2-gpt-part',
        question: 'GPT 系列使用的是 Transformer 的哪个部分？',
        options: [
          'A. 编码器（Encoder）',
          'B. 解码器（Decoder）',
          'C. 编码器 + 解码器',
          'D. 两者都不是',
        ],
        correctIndex: 1,
        explanation: 'GPT 是 Decoder-only 架构，使用带因果掩码（Causal Mask）的自注意力，每个位置只能关注之前的 token（不能看未来），适合自回归文本生成。BERT 使用 Encoder-only（双向注意力），T5 使用完整的 Encoder-Decoder。',
        relatedConceptId: 'transformer-block',
      },
      {
        id: 'q2-pos-enc',
        question: '为什么 Transformer 需要位置编码？',
        options: [
          'A. 加速训练速度',
          'B. 因为自注意力本身是位置无关的，没有位置编码无法区分词的顺序',
          'C. 减少内存占用',
          'D. 提高词嵌入质量',
        ],
        correctIndex: 1,
        explanation: '自注意力同时处理所有 token，没有内置的顺序信息。"The cat sat" 和 "sat cat The" 在不加位置编码的 Transformer 中产生完全相同的表示。位置编码将每个位置的序号信息（正弦/余弦波）叠加到词嵌入中，赋予模型位置感知能力。',
        relatedConceptId: 'positional-encoding',
      },
      {
        id: 'q2-residual',
        question: '残差连接（Residual Connection）的主要作用是？',
        options: [
          'A. 增加模型参数量',
          'B. 为梯度提供直接回传路径，防止深层网络梯度消失',
          'C. 加快推理速度',
          'D. 使模型输出更平滑',
        ],
        correctIndex: 1,
        explanation: '残差连接：输出 = F(x) + x。即使 F(x) 的梯度趋近于0，梯度仍可以通过"恒等路径"（+x 路径）直接回传到浅层。这使得训练100+层的深层网络成为可能，是 ResNet 和 Transformer 能够训练如此深的关键原因。',
        relatedConceptId: 'transformer-block',
      },
      {
        id: 'q2-layernorm',
        question: '层归一化（LayerNorm）与批归一化（BatchNorm）的主要区别是？',
        options: [
          'A. LayerNorm 对每个样本的特征维度归一化；BatchNorm 对 batch 维度归一化',
          'B. LayerNorm 只用于 CNN；BatchNorm 只用于 Transformer',
          'C. LayerNorm 不需要可学习参数',
          'D. 两者完全相同',
        ],
        correctIndex: 0,
        explanation: 'LayerNorm 计算每个样本自身所有特征维度的均值和方差，不依赖 batch 大小，适合变长序列和小 batch 训练，因此是 Transformer 的首选。BatchNorm 在 batch 维度上归一化，需要较大 batch，更适合图像 CNN。',
        relatedConceptId: 'layer-norm',
      },
      {
        id: 'q2-ffn',
        question: 'Transformer 中的前馈网络（FFN）的扩展比通常是多少？',
        options: [
          'A. ×2（两倍维度）',
          'B. ×4（四倍维度）',
          'C. ×8（八倍维度）',
          'D. 与 d_model 相同',
        ],
        correctIndex: 1,
        explanation: '标准 Transformer FFN 先将 d_model 维扩展到 4×d_model（"先扩大"），经过激活函数后再压缩回 d_model（"后压缩"）。研究表明 FFN 相当于一个键值记忆库，更大的中间维度能存储更多知识，4× 是原论文和大多数 LLM 的默认设置。',
        relatedConceptId: 'feed-forward',
      },
      {
        id: 'q2-context-window',
        question: '上下文窗口（Context Window）的主要限制来源于？',
        options: [
          'A. 词汇表大小',
          'B. 自注意力计算复杂度 O(n²)，内存随序列长度平方增长',
          'C. 权重矩阵大小',
          'D. CPU 计算速度',
        ],
        correctIndex: 1,
        explanation: '自注意力需要计算所有 token 对之间的相似度矩阵，复杂度为 O(n²)（n 为序列长度）。序列长度翻倍，计算和内存需求变为 4 倍。这是 GPT-2 只有 1024 token 上下文的主要原因，也是稀疏注意力、滑动窗口注意力等高效变体存在的动机。',
        relatedConceptId: 'context-window',
      },
      {
        id: 'q2-kv-cache',
        question: '大型语言模型推理时的 KV Cache 技术是用来做什么的？',
        options: [
          'A. 缓存模型权重以节省内存',
          'B. 缓存已生成 token 的 K/V 矩阵，避免自回归生成时重复计算',
          'C. 压缩词向量表示',
          'D. 提前计算所有可能的回答',
        ],
        correctIndex: 1,
        explanation: '自回归生成时，每生成一个新 token，都需要与所有之前 token 计算注意力。KV Cache 将之前 token 的 K/V 矩阵缓存在内存中，只需计算新 token 的 Q 与缓存 K/V 的注意力，将推理复杂度从 O(n²) 降为每步 O(n)，大幅提升推理速度。',
        relatedConceptId: 'self-attention',
      },
      {
        id: 'q2-attn-formula',
        question: 'Attention(Q,K,V) = softmax(QK^T/√d_k)V，其中 V 矩阵的作用是？',
        options: [
          'A. 计算 token 之间的相似度分数',
          'B. 存储被检索的"内容"，由注意力权重加权求和得到最终输出',
          'C. 决定哪些 token 参与注意力计算',
          'D. 学习位置编码',
        ],
        correctIndex: 1,
        explanation: 'Q（查询）和 K（键）计算相似度，决定"关注谁"（注意力权重）；V（值）存储实际内容，按注意力权重加权求和得到每个 token 的输出向量。类比数据库：Q 是查询，K 是索引，V 是真实数据。',
        relatedConceptId: 'self-attention',
      },
    ],
  },
  {
    id: 'llm-training',
    title: 'LLM 训练与应用',
    description: '考察大型语言模型的训练方法、对齐技术和实际应用',
    questions: [
      {
        id: 'q3-rlhf-h',
        question: 'RLHF 中的"H"指的是什么？',
        options: [
          'A. Hierarchical（分层的）',
          'B. Human（人类）',
          'C. Hybrid（混合的）',
          'D. Hidden（隐藏的）',
        ],
        correctIndex: 1,
        explanation: 'RLHF = Reinforcement Learning from Human Feedback（人类反馈强化学习）。核心是收集人类对不同模型输出的偏好排名，训练一个"奖励模型"，再用强化学习（PPO）微调语言模型以最大化该奖励，使模型行为符合人类期望。',
        relatedConceptId: 'rlhf',
      },
      {
        id: 'q3-temperature-zero',
        question: 'Temperature = 0 时，语言模型的行为是？',
        options: [
          'A. 完全随机输出（均匀采样）',
          'B. 总是选择概率最高的 token（greedy decoding，确定性输出）',
          'C. 不输出任何内容',
          'D. 输出概率最低的 token',
        ],
        correctIndex: 1,
        explanation: 'Temperature T 缩放 logits：logit/T。T→0 时，最高 logit 的概率趋近于 1，其余趋近于 0，即 greedy decoding（贪婪解码）。T=1 时保持原始分布，T>1 时分布更平坦（更随机）。T=0 适合需要确定性答案的场景（如代码生成、事实问答）。',
        relatedConceptId: 'temperature',
      },
      {
        id: 'q3-rag',
        question: 'RAG（检索增强生成）的核心目的是？',
        options: [
          'A. 加速模型推理速度',
          'B. 减少模型参数量',
          'C. 让模型能够访问外部最新知识，解决训练知识截止和幻觉问题',
          'D. 压缩模型体积',
        ],
        correctIndex: 2,
        explanation: 'RAG 在推理时动态从知识库检索相关文档，将其作为 context 提供给 LLM。这解决了两个核心问题：①知识截止日期（LLM 只知道训练数据截止前的事）；②幻觉（有了真实来源，模型更少捏造信息）。企业知识问答几乎都基于 RAG 架构。',
        relatedConceptId: 'rag',
      },
      {
        id: 'q3-scaling',
        question: 'Scaling Laws 揭示的核心规律是？',
        options: [
          'A. 模型越大，训练时间越长',
          'B. 模型性能与参数量、数据量、计算量各呈幂律关系，可预测',
          'C. 数据越多，模型参数越小',
          'D. 计算越多，训练越不稳定',
        ],
        correctIndex: 1,
        explanation: 'Kaplan 等人发现：LLM 的验证损失 L ∝ N^(-α)（N 为参数量），L ∝ D^(-β)（D 为数据量），且三者的贡献可以解耦。这意味着可以用小模型实验准确预测大模型的性能，使 AI 研究从"试错"变为可工程化的预测科学，直接驱动了 GPT-3 的开发决策。',
        relatedConceptId: 'scaling-laws',
      },
      {
        id: 'q3-icl',
        question: '上下文学习（In-Context Learning）的特点是？',
        options: [
          'A. 需要更新模型权重',
          'B. 仅通过在 prompt 中提供示例，模型无需梯度更新就能执行新任务',
          'C. 需要额外训练数据',
          'D. 只适用于分类任务',
        ],
        correctIndex: 1,
        explanation: 'ICL 是 LLM 的一种神奇能力：在 prompt 中给出几个输入-输出示例（few-shot），模型无需微调就能理解任务模式并完成新样本。这与传统机器学习完全不同——模型权重不变，但"学习"发生在 forward pass 中。GPT-3 大幅提升了这种能力，推动了 prompt engineering 的兴起。',
        relatedConceptId: 'icl',
      },
      {
        id: 'q3-fine-tuning',
        question: '指令微调（Instruction Fine-tuning）的目标是？',
        options: [
          'A. 增加模型参数量',
          'B. 使预训练模型学会按照自然语言指令完成任务，而不只是"续写文本"',
          'C. 压缩模型体积',
          'D. 提高模型的数学计算能力',
        ],
        correctIndex: 1,
        explanation: '预训练的 LLM 本质是"文本补全机器"——给它"天空是"，它会续写。指令微调使用大量（指令，回答）对进行监督学习，让模型理解"用户想要我做什么"并执行，而非简单续写。FLAN、InstructGPT、Alpaca 等都是指令微调的代表作。',
        relatedConceptId: 'fine-tuning',
      },
      {
        id: 'q3-emergence',
        question: '涌现能力（Emergent Abilities）在 LLM 中指什么？',
        options: [
          'A. 模型在推理时能访问互联网',
          'B. 某些能力在小模型中几乎不存在，在模型规模超过某临界值后突然显现',
          'C. 模型自动生成训练数据的能力',
          'D. 模型学会的最基本语言能力',
        ],
        correctIndex: 1,
        explanation: '涌现现象：GPT-3（1750亿参数）突然展现出小模型没有的算术推理、多语言翻译、代码生成等能力，且这些能力不是逐渐增强，而是在某个规模阈值后"突然涌现"。这一现象挑战了"性能随规模平滑增长"的假设，也是研究者持续扩大模型规模的重要动力。',
        relatedConceptId: 'emergence',
      },
      {
        id: 'q3-lora',
        question: 'LoRA（Low-Rank Adaptation）微调的核心思想是？',
        options: [
          'A. 只训练模型的最后几层',
          'B. 将权重更新矩阵分解为两个低秩矩阵的乘积，大幅减少可训练参数数量',
          'C. 使用更小的学习率',
          'D. 随机丢弃部分权重',
        ],
        correctIndex: 1,
        explanation: 'LoRA 假设权重更新 ΔW 是低秩的，将其分解为 ΔW = A×B（A 为 d×r，B 为 r×d，r << d）。只训练 A 和 B，冻结原始权重。例如，7B 模型的全量微调需要数十 GB 显存，LoRA 只需数 GB，且几乎不损失性能。LoRA 使个人在消费级 GPU 上微调大模型成为可能。',
        relatedConceptId: 'fine-tuning',
      },
      {
        id: 'q3-hallucination',
        question: '大语言模型"幻觉"（Hallucination）的主要原因是？',
        options: [
          'A. 模型参数量不足',
          'B. 模型被训练为"流畅地预测下一个 token"，而非"说真话"，会生成看似合理但事实错误的内容',
          'C. 训练数据中有噪声',
          'D. 推理时算力不足',
        ],
        correctIndex: 1,
        explanation: '语言模型的训练目标是最大化下一个 token 的预测概率，而不是最大化事实准确性。模型学会了产生"语言上流畅、结构上正确"的文本，但没有"核实事实"的机制。当模型"不知道"某些信息时，它倾向于用听起来合理的词填充，产生幻觉。RLHF 和 RAG 是减少幻觉的主要技术手段。',
        relatedConceptId: 'language-model',
      },
      {
        id: 'q3-cot',
        question: '思维链（Chain-of-Thought）提示法的核心机制是？',
        options: [
          'A. 给模型更多训练数据',
          'B. 在 prompt 中展示逐步推理的示例，引导模型"先推理后回答"而非直接输出答案',
          'C. 增加模型的上下文窗口',
          'D. 使用特殊的微调技术',
        ],
        correctIndex: 1,
        explanation: '标准 few-shot：问题 → 答案。思维链 few-shot：问题 → 推理步骤 → 答案。示范"让我一步步想"的例子后，模型会模仿这种推理模式，将复杂问题分解为可处理的子步骤。Wei et al. 2022 证明这在数学推理上能将准确率提升数倍，尤其在大型模型（>100B）上效果显著。',
        relatedConceptId: 'cot',
      },
    ],
  },
];
