export interface PaperSection {
  id: string;
  number: string;
  titleEn: string;
  titleZh: string;
  summary: string;        // 150-250 Chinese chars
  keyFormulas?: { latex: string; description: string }[];
  keyConcepts: string[];  // concept IDs
}

export interface PaperFull {
  id: string;
  title: string;
  titleZh: string;
  authors: string;
  institution: string;
  year: number;
  coreContribution: string;  // one sentence Chinese
  depth: 'section-guide' | 'full-guide' | 'overview';
  arxivUrl: string;
  abstract: string;       // 150-250 Chinese chars
  significance: string;   // 100-200 Chinese chars
  keyIdeas: string[];     // 4-6 items, each one sentence Chinese
  relatedConcepts: string[];
  sections?: PaperSection[];
}

export const papers: PaperFull[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. Transformer — section-guide (most detailed)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'transformer',
    title: 'Attention Is All You Need',
    titleZh: '注意力机制就是一切',
    authors: 'Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin',
    institution: 'Google Brain / Google Research',
    year: 2017,
    coreContribution: '提出完全基于注意力机制的 Transformer 架构，彻底取代 RNN/CNN 成为序列建模的标准范式。',
    depth: 'section-guide',
    arxivUrl: 'https://arxiv.org/abs/1706.03762',
    abstract:
      '本文提出 Transformer，一种完全基于注意力机制的新型序列转换模型，彻底抛弃了 RNN 和 CNN。编码器与解码器均由多头自注意力层和前馈网络堆叠而成。在 WMT 2014 英德翻译任务上取得 28.4 BLEU，英法翻译取得 41.0 BLEU，均大幅超越此前最优模型，且训练效率显著提升。',
    significance:
      'Transformer 是现代所有大语言模型（GPT、BERT、LLaMA 等）的根基，其自注意力机制彻底改变了 NLP 乃至整个深度学习领域的研究方向。',
    keyIdeas: [
      '自注意力机制让每个 Token 能直接关注序列中的任意其他 Token，消除了 RNN 中的长距离依赖问题。',
      '多头注意力并行运行多组注意力计算，使模型能同时捕捉不同语义子空间中的关系。',
      '缩放点积注意力通过除以 √d_k 防止内积过大导致 softmax 梯度消失。',
      '正弦/余弦位置编码将序列位置信息注入嵌入向量，使无序的注意力机制感知顺序。',
      '残差连接与层归一化保证了深层堆叠时的训练稳定性。',
      '完全并行化的计算图使训练速度相比 RNN 大幅提升，为大规模预训练奠定基础。',
    ],
    relatedConcepts: [
      'self-attention',
      'multi-head',
      'positional-encoding',
      'transformer-block',
      'encoder-decoder',
      'ffn',
      'residual',
      'layer-norm',
    ],
    sections: [
      {
        id: 'transformer-s1',
        number: '1',
        titleEn: 'Introduction',
        titleZh: '引言',
        summary:
          '本节阐述了 RNN（LSTM、GRU）在序列建模中的主导地位及其固有缺陷：顺序计算限制了并行化，隐状态传递导致长距离信息衰减。作者指出注意力机制已被用于辅助 RNN，但从未独立承担序列建模任务。本文提出 Transformer，完全依赖注意力机制，实现全并行训练，并在翻译质量与计算效率上达到新的最优水平。',
        keyConcepts: ['self-attention', 'encoder-decoder', 'residual'],
      },
      {
        id: 'transformer-s2',
        number: '2',
        titleEn: 'Background',
        titleZh: '背景',
        summary:
          '本节回顾了减少顺序计算的先前工作：ExtendedNeuralGPU、ByteNet、ConvS2S 均使用卷积并行处理，但关联远距离信号所需的操作数随距离增长（O(n) 或 O(log n)）。自注意力以常数次操作关联任意距离的位置。本节还梳理了端到端记忆网络等早期注意力先驱工作，说明 Transformer 是首个完全依赖自注意力的序列转换模型。',
        keyConcepts: ['self-attention', 'multi-head', 'positional-encoding'],
      },
      {
        id: 'transformer-s3',
        number: '3',
        titleEn: 'Model Architecture',
        titleZh: '模型架构',
        summary:
          '本节是全文核心，详细描述了编码器-解码器结构：编码器由 6 层堆叠的多头自注意力 + FFN 组成；解码器额外包含掩码自注意力和编码器-解码器交叉注意力。每个子层均配有残差连接与层归一化。3.2.1 给出缩放点积注意力公式，3.2.2 给出多头注意力公式，3.3 给出 FFN 公式，3.5 给出正弦位置编码公式，并说明模型维度 d_model=512，注意力头数 h=8。',
        keyFormulas: [
          {
            latex: '\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V',
            description: '缩放点积注意力（3.2.1）：Q、K、V 分别为查询、键、值矩阵，除以 √d_k 防止梯度消失',
          },
          {
            latex: '\\text{MultiHead}(Q,K,V) = \\text{Concat}(\\text{head}_1,\\ldots,\\text{head}_h)W^O',
            description: '多头注意力（3.2.2）：将 h 个并行注意力头的输出拼接后经线性投影合并',
          },
          {
            latex: '\\text{FFN}(x) = \\max(0, xW_1 + b_1)W_2 + b_2',
            description: '前馈网络（3.3）：两层线性变换中间接 ReLU 激活，内层维度 d_ff=2048',
          },
          {
            latex: 'PE_{(pos,2i)} = \\sin(pos/10000^{2i/d_{\\text{model}}})',
            description: '正弦位置编码（3.5）：偶数维用 sin，奇数维用 cos，使模型能推广到更长序列',
          },
        ],
        keyConcepts: [
          'self-attention',
          'qkv',
          'multi-head',
          'ffn',
          'residual',
          'layer-norm',
          'encoder-decoder',
          'masked-attention',
          'positional-encoding',
        ],
      },
      {
        id: 'transformer-s4',
        number: '4',
        titleEn: 'Why Self-Attention',
        titleZh: '为何使用自注意力',
        summary:
          '本节从三个维度对比自注意力、RNN 和 CNN：每层计算复杂度（自注意力 O(n²d)，RNN O(nd²)）、可并行化的操作数（自注意力 O(1)，RNN O(n)）、远距离信号的路径长度（自注意力 O(1)，RNN O(n)）。当序列长度 n 小于表示维度 d 时，自注意力每层复杂度更低。此外，注意力权重可直接可视化，提升了模型可解释性。',
        keyConcepts: ['self-attention', 'multi-head', 'transformer-block'],
      },
      {
        id: 'transformer-s5',
        number: '5',
        titleEn: 'Training',
        titleZh: '训练',
        summary:
          '本节描述训练细节：数据集为 WMT 2014 英德（450 万句对）和英法（3600 万句对），使用字节对编码分词。硬件为 8 块 NVIDIA P100 GPU，基础模型训练 10 万步（约 12 小时），大模型训练 30 万步（约 3.5 天）。优化器为 Adam（β₁=0.9，β₂=0.98），配合 warmup 学习率调度（前 4000 步线性增加后按步数倒数平方根衰减）。训练技巧包括残差 Dropout（P=0.1）和标签平滑（ε=0.1）。',
        keyConcepts: ['layer-norm', 'residual', 'transformer-block'],
      },
      {
        id: 'transformer-s6',
        number: '6',
        titleEn: 'Results',
        titleZh: '实验结果',
        summary:
          '大模型在 WMT 2014 英德翻译取得 28.4 BLEU，超越此前最优集成模型 2 个 BLEU 分；英法翻译取得 41.0 BLEU，单模型超越所有先前模型。消融实验验证了各组件的贡献：减少注意力头数、降低 d_k、移除位置编码均导致性能显著下降。模型还被成功应用于英语句法成分分析，显示其强大的泛化能力。',
        keyConcepts: ['multi-head', 'positional-encoding', 'encoder-decoder'],
      },
      {
        id: 'transformer-s7',
        number: '7',
        titleEn: 'Conclusion',
        titleZh: '结论',
        summary:
          '作者总结了 Transformer 的核心贡献：首个完全基于注意力机制的序列转换模型，训练速度比 RNN/CNN 架构更快，翻译质量更优。论文展望了将 Transformer 扩展到图像、音频、视频等非文本模态的未来方向，以及限制生成输出空间以处理图像、音频等大型输出的研究计划，预示了后来 ViT、Whisper 等多模态模型的发展路径。',
        keyConcepts: ['transformer-block', 'self-attention', 'multimodal'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Word2Vec — full-guide
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'word2vec',
    title: 'Efficient Estimation of Word Representations in Vector Space',
    titleZh: '向量空间中词表示的高效估计',
    authors: 'Mikolov, Chen, Corrado, Dean',
    institution: 'Google',
    year: 2013,
    coreContribution: '提出 CBOW 和 Skip-gram 两种浅层神经网络模型，在大规模语料上高效学习词向量，揭示了语义向量运算（king - man + woman ≈ queen）的规律。',
    depth: 'full-guide',
    arxivUrl: 'https://arxiv.org/abs/1301.3781',
    abstract:
      '本文提出两种新型模型架构——连续词袋模型（CBOW）和 Skip-gram——用于从大规模语料中学习高质量词向量表示。与先前的神经网络语言模型相比，计算复杂度大幅降低，使在含十亿词的数据集上训练成为可能。所学词向量在词语相似度和类比推理任务上取得了显著优于先前方法的结果。',
    significance:
      'Word2Vec 开创了词嵌入的现代范式，"king - man + woman = queen"的类比实验震惊学界，直接启发了后续所有基于嵌入的 NLP 研究，是深度学习 NLP 时代的奠基工作之一。',
    keyIdeas: [
      'CBOW 模型通过上下文窗口内的词预测中心词，计算效率高，适合大规模训练。',
      'Skip-gram 模型通过中心词预测上下文词，对低频词的表示效果更好。',
      '负采样技术（Negative Sampling）将多分类问题转化为二分类，大幅提升训练速度。',
      '词向量的向量空间具有线性语义关系，支持 "国王 - 男人 + 女人 ≈ 女王" 的类比运算。',
      '层次 Softmax 利用哈夫曼树加速词表概率计算，从 O(V) 降低到 O(log V)。',
    ],
    relatedConcepts: ['embedding', 'vector', 'cosine-similarity', 'dot-product'],
    sections: [
      {
        id: 'word2vec-s1',
        number: '1',
        titleEn: 'Introduction',
        titleZh: '引言',
        summary:
          '本节指出传统 NLP 将词视为原子单元（one-hot 编码），忽略词之间的相似性，且 N-gram 模型在训练数据上的泛化能力有限。作者提出通过神经网络学习分布式词表示，使语义相似的词在向量空间中距离相近。文章强调计算效率的重要性，目标是在十亿词量级的语料上训练出高质量的词向量表示。',
        keyConcepts: ['embedding', 'vector', 'vector-space'],
      },
      {
        id: 'word2vec-s2',
        number: '2',
        titleEn: 'Model Architectures',
        titleZh: '模型架构：CBOW 与 Skip-gram',
        summary:
          'CBOW（Continuous Bag-of-Words）将上下文窗口内所有词的向量取平均来预测中心词，去掉了非线性激活，计算极其高效。Skip-gram 则以中心词向量为输入，预测窗口内每个上下文词，每个训练样本产生多个预测目标。两者均通过负采样或层次 Softmax 优化。实验表明 Skip-gram 在语义类比任务上更优，CBOW 训练更快。',
        keyFormulas: [
          {
            latex: 'J = -\\log \\sigma(v_{w_O}^\\top v_{w_I}) - \\sum_{i=1}^{k} \\mathbb{E}_{w_i \\sim P_n(w)} \\left[\\log \\sigma(-v_{w_i}^\\top v_{w_I})\\right]',
            description: 'Skip-gram 负采样目标函数：最大化正样本对数概率，最小化 k 个负样本对数概率',
          },
        ],
        keyConcepts: ['embedding', 'vector', 'dot-product', 'softmax'],
      },
      {
        id: 'word2vec-s3',
        number: '3',
        titleEn: 'Results & Word Analogies',
        titleZh: '实验结果与词语类比',
        summary:
          '作者在语义类比（Semantic）和句法类比（Syntactic）两类测试集上评估词向量质量。语义类比示例："法国之于巴黎，意大利之于？（罗马）"；句法类比示例："快之于更快，慢之于？（更慢）"。Skip-gram 在语义类比上达到 55% 准确率。著名的 "king - man + woman ≈ queen" 通过余弦相似度在向量空间中验证，直观展示了词向量捕捉线性语义关系的能力。',
        keyConcepts: ['embedding', 'cosine-similarity', 'vector-space', 'high-dim'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Bahdanau Attention — full-guide
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'attention-bahdanau',
    title: 'Neural Machine Translation by Jointly Learning to Align and Translate',
    titleZh: '通过联合学习对齐和翻译的神经机器翻译',
    authors: 'Bahdanau, Cho, Bengio',
    institution: 'Université de Montréal',
    year: 2014,
    coreContribution: '首次将注意力机制引入神经机器翻译，解决了固定长度上下文向量的信息瓶颈问题，使模型在翻译时能动态对齐源语言与目标语言。',
    depth: 'full-guide',
    arxivUrl: 'https://arxiv.org/abs/1409.0473',
    abstract:
      '传统编码器-解码器架构将整个源语句压缩为固定长度向量，这成为翻译长句的性能瓶颈。本文提出一种扩展机制，允许模型在生成每个目标词时自动搜索最相关的源语言位置，并计算对应的上下文向量。该方法无需将源句硬对齐，在英法翻译任务上大幅超越基线模型，尤其在长句上效果显著。',
    significance:
      '本文提出的对齐-注意力机制是现代注意力机制的直接前身，首次将"软对齐"概念引入深度学习，直接启发了 Transformer 中的自注意力设计，被誉为注意力机制的奠基论文。',
    keyIdeas: [
      '固定长度上下文向量是 seq2seq 模型的信息瓶颈，句子越长性能下降越明显。',
      '注意力机制为解码器的每一步计算源序列所有位置的加权和，打破固定瓶颈。',
      '对齐分数通过小型前馈网络计算，与主模型联合训练，无需外部对齐标注。',
      'softmax 归一化的注意力权重可以被可视化为词对词的软对齐矩阵，具有可解释性。',
      '双向 RNN 编码器同时利用前向和后向上下文，为每个位置提供更丰富的表示。',
    ],
    relatedConcepts: ['self-attention', 'encoder-decoder', 'embedding'],
    sections: [
      {
        id: 'attention-bahdanau-s1',
        number: '1',
        titleEn: 'Introduction & Motivation',
        titleZh: '引言与动机',
        summary:
          '编码器-解码器框架（Cho et al., 2014；Sutskever et al., 2014）将源句编码为单一固定长度向量，再由解码器从该向量生成译文。作者通过实验证明，随着句子长度增加，翻译质量显著下降，说明固定向量无法充分压缩长句信息。本文的核心动机是：解码每个词时不应依赖同一个固定上下文，而应动态地聚焦源句中最相关的部分。',
        keyConcepts: ['encoder-decoder', 'embedding'],
      },
      {
        id: 'attention-bahdanau-s2',
        number: '2',
        titleEn: 'Attention Mechanism',
        titleZh: '注意力机制',
        summary:
          '解码器在生成第 t 个目标词时，计算与每个编码器隐状态 hⱼ 的对齐分数 eₜⱼ = a(sₜ₋₁, hⱼ），其中 a 是可学习的前馈网络。对齐分数经 softmax 归一化得到注意力权重 αₜⱼ，再加权求和得到上下文向量 cₜ = Σⱼ αₜⱼhⱼ。该上下文向量与解码器隐状态拼接后用于预测当前词。整个过程端到端可微，对齐函数与翻译模型联合训练。',
        keyFormulas: [
          {
            latex: 'c_t = \\sum_{j=1}^{T_x} \\alpha_{tj} h_j, \\quad \\alpha_{tj} = \\frac{\\exp(e_{tj})}{\\sum_{k=1}^{T_x} \\exp(e_{tk})}',
            description: '上下文向量：注意力权重 α 对编码器隐状态 h 的加权求和，权重由 softmax 归一化',
          },
          {
            latex: 'e_{tj} = a(s_{t-1}, h_j) = v_a^\\top \\tanh(W_a s_{t-1} + U_a h_j)',
            description: '对齐分数：通过小型前馈网络计算解码器状态与各编码器状态的相关性',
          },
        ],
        keyConcepts: ['self-attention', 'softmax', 'dot-product', 'encoder-decoder'],
      },
      {
        id: 'attention-bahdanau-s3',
        number: '3',
        titleEn: 'Results',
        titleZh: '实验结果',
        summary:
          '在 WMT 2014 英法翻译任务上，带注意力的模型（RNNsearch-50）在所有句子长度上均优于基线 RNNenc-dec，尤其在 30 词以上的长句上差距显著扩大。注意力权重矩阵可视化揭示了模型学到的软对齐关系，如英法语序倒置的现象被正确捕捉。该方法的性能接近当时基于短语的统计机器翻译系统，标志着神经机器翻译的重要突破。',
        keyConcepts: ['self-attention', 'encoder-decoder', 'embedding'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. BERT — full-guide
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'bert',
    title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
    titleZh: 'BERT：用于语言理解的深度双向Transformer预训练',
    authors: 'Devlin, Chang, Lee, Toutanova',
    institution: 'Google AI Language',
    year: 2018,
    coreContribution: '提出掩码语言模型（MLM）预训练目标，使 Transformer 编码器能以双向方式预训练，在 11 项 NLP 任务上全面刷新最优性能。',
    depth: 'full-guide',
    arxivUrl: 'https://arxiv.org/abs/1810.04805',
    abstract:
      '本文提出 BERT（Bidirectional Encoder Representations from Transformers），通过在所有层中联合调节左右上下文来预训练深度双向表示。BERT 使用掩码语言模型（MLM）和下一句预测（NSP）作为预训练任务，在 GLUE、SQuAD、MultiNLI 等多项基准测试中取得显著领先，证明了深度双向预训练对语言理解的重要性。',
    significance:
      'BERT 确立了"预训练-微调"范式，使大规模语言模型可以通过少量标注数据适配到各种下游任务，开启了 NLP 的预训练大模型时代，后续的 RoBERTa、XLNet、ALBERT 等均直接建立在此基础上。',
    keyIdeas: [
      '单向语言模型（GPT）只能利用左侧上下文，而掩码语言模型允许双向注意力，能同时利用词的左右语境。',
      '掩码语言模型（MLM）随机遮盖 15% 的 Token 并让模型预测，避免了单向因果语言模型的信息泄露问题。',
      '下一句预测（NSP）任务帮助模型学习句子级别的语义关系，对问答和自然语言推断任务有益。',
      'BERT-Large 拥有 24 层、1024 隐层维度、16 个注意力头，共 3.4 亿参数，在当时规模空前。',
      '通过仅在预训练模型顶部添加简单输出层进行微调，BERT 在 11 项 NLP 任务上均取得最优结果。',
    ],
    relatedConcepts: ['transformer-block', 'pretraining', 'masked-attention', 'encoder-decoder'],
    sections: [
      {
        id: 'bert-s1',
        number: '1',
        titleEn: 'Introduction: Bidirectional vs Unidirectional',
        titleZh: '引言：双向与单向',
        summary:
          '作者对比了两类语言模型预训练策略：特征提取型（如 ELMo）和微调型（如 OpenAI GPT）。ELMo 使用独立训练的左向和右向 LSTM 再拼接，是浅层双向；GPT 使用从左到右的单向 Transformer，限制了表示质量。BERT 通过掩码语言模型在 Transformer 内部实现真正的深层双向预训练，从根本上改善了上下文表示能力，对需要理解完整上下文的任务（如问答）尤为关键。',
        keyConcepts: ['transformer-block', 'masked-attention', 'encoder-decoder', 'pretraining'],
      },
      {
        id: 'bert-s2',
        number: '2',
        titleEn: 'BERT Model: MLM + NSP Pretraining',
        titleZh: 'BERT 模型：MLM 与 NSP 预训练',
        summary:
          'BERT 使用标准 Transformer 编码器。输入表示为 Token 嵌入 + 段落嵌入 + 位置嵌入之和，并在句首插入特殊 [CLS] Token 用于分类任务。掩码语言模型（MLM）：随机选取 15% Token，其中 80% 替换为 [MASK]，10% 替换为随机词，10% 保持不变，预测原始词。下一句预测（NSP）：50% 概率输入真实连续句对，50% 为随机配对，预测 [CLS] 对应的 IsNext/NotNext 标签。两个任务联合训练。',
        keyConcepts: ['transformer-block', 'masked-attention', 'pretraining', 'embedding', 'positional-encoding'],
      },
      {
        id: 'bert-s3',
        number: '3',
        titleEn: 'Results on GLUE Benchmarks',
        titleZh: 'GLUE 基准测试结果',
        summary:
          'BERT-Large 在 GLUE 综合评分上以 80.5 分超越此前最优模型 7.7 个百分点。在 SQuAD 1.1 问答任务上，F1 达到 93.2，超越人类水平（91.2）。在 MultiNLI 上准确率达 86.7%。消融实验证明：去除 NSP 降低 3-5 个点；将双向改为单向降低 5-6 个点；使用 ELMo 式浅层双向则下降更多，验证了深度双向架构的核心价值。',
        keyConcepts: ['pretraining', 'transformer-block', 'encoder-decoder'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. GPT-2 — full-guide
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'gpt2',
    title: 'Language Models are Unsupervised Multitask Learners',
    titleZh: '语言模型是无监督的多任务学习者',
    authors: 'Radford, Wu, Child, Luan, Amodei, Sutskever',
    institution: 'OpenAI',
    year: 2019,
    coreContribution: '提出 GPT-2（1.5B 参数），证明仅通过大规模语言模型预训练，无需任何监督微调即可在多个 NLP 任务上达到零样本最优水平。',
    depth: 'full-guide',
    arxivUrl: 'https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf',
    abstract:
      '自然语言处理任务通常需要针对特定任务的数据集和监督训练。本文证明，当语言模型规模足够大且训练数据足够多样时，模型能在无监督条件下学习多种任务。在 WebText 数据集上训练的 GPT-2（1.5B 参数）在 8 项语言建模任务中的 7 项上以零样本方式创造了新的最优结果，展示了大规模语言模型惊人的任务泛化能力。',
    significance:
      'GPT-2 首次系统展示了语言模型规模扩展带来的零样本泛化能力，提出"语言模型是多任务学习者"的核心论点，直接推动了 GPT-3、InstructGPT 及整个大语言模型研究方向的发展。',
    keyIdeas: [
      '将所有 NLP 任务统一为语言建模问题：给定任务描述和输入，预测输出，无需任务专用模型。',
      'WebText 数据集通过爬取 Reddit 高赞链接构建，包含约 40GB 高质量多样化英文文本。',
      'GPT-2 架构在 GPT-1 基础上将层归一化移至每个子块输入前（Pre-LayerNorm），并扩展到 48 层、1600 维度。',
      '零样本学习（Zero-shot）无需任何任务示例，仅通过自然语言任务描述即可触发模型能力。',
      '模型在 PTB 语言模型、Children\'s Book Test 等基准上以零样本方式超越此前监督微调最优模型。',
      '论文首次引发了对大语言模型安全性和滥用风险的广泛讨论，OpenAI 分阶段发布了模型。',
    ],
    relatedConcepts: ['next-token', 'pretraining', 'transformer-block', 'emergence'],
    sections: [
      {
        id: 'gpt2-s1',
        number: '1',
        titleEn: 'Introduction: Zero-Shot Learning',
        titleZh: '引言：零样本学习',
        summary:
          '当时主流的 ML 系统需要大量特定任务标注数据，泛化能力差。作者提出语言模型可以作为通用框架：将任何任务表述为语言序列，例如翻译写成"英文：[原文] 法文：[目标]"，问答写成"[文章] 问题：[Q] 答案："。当模型足够大时，它在预训练时已经见过这些任务的自然出现，能够直接（零样本）完成任务。这一思想成为 Prompt Engineering 的理论基础。',
        keyConcepts: ['next-token', 'pretraining', 'emergence'],
      },
      {
        id: 'gpt2-s2',
        number: '2',
        titleEn: 'Architecture and WebText Dataset',
        titleZh: '架构与 WebText 数据集',
        summary:
          'GPT-2 使用因果（从左到右）Transformer 解码器架构，关键改进包括：层归一化移至每个子层输入前（Pre-LN），最后一层 Transformer 块之后增加额外层归一化，初始化时残差层权重乘以 1/√N（N 为残差层数）。最大版本有 48 层、1600 隐层维度、1.5B 参数，上下文窗口扩展到 1024 Token。WebText 包含约 800 万网页文档、40GB 文本，数据质量通过 Reddit 投票机制过滤保证。',
        keyConcepts: ['transformer-block', 'layer-norm', 'residual', 'pretraining', 'next-token'],
      },
      {
        id: 'gpt2-s3',
        number: '3',
        titleEn: 'Zero-Shot Results on Multiple Tasks',
        titleZh: '多任务零样本结果',
        summary:
          'GPT-2（1.5B）在 8 个语言建模数据集中的 7 个上以零样本方式创造最优结果，困惑度平均下降超过 20%。在 CoQA 对话问答上零样本 F1 达到 55（监督最优为 89），在 CNN/DM 摘要上 ROUGE-L 达到 21.3，在 WMT-14 法译英上 BLEU 达到 11.5，接近无监督统计机器翻译基线。结果表明模型规模与零样本性能呈对数线性关系，为缩放定律研究提供了早期证据。',
        keyConcepts: ['next-token', 'pretraining', 'emergence', 'scaling-laws'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 6. InstructGPT — full-guide
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'instructgpt',
    title: 'Training language models to follow instructions with human feedback',
    titleZh: '用人类反馈训练语言模型遵循指令',
    authors: 'Ouyang, Wu, Jiang, Almeida, Wainwright, Mishkin, ...',
    institution: 'OpenAI',
    year: 2022,
    coreContribution: '提出 RLHF 三阶段训练流程（SFT → 奖励模型 → PPO），将 GPT-3 对齐为遵循人类指令的 InstructGPT，开创了现代 AI 对齐的核心范式。',
    depth: 'full-guide',
    arxivUrl: 'https://arxiv.org/abs/2203.02155',
    abstract:
      '增大语言模型规模并不能使其更好地遵循用户意图，大模型可能生成虚假、有害或无关内容。本文通过人类反馈的强化学习（RLHF）微调 GPT-3，训练出 InstructGPT。尽管参数量仅为 GPT-3 的 1/100（1.3B vs 175B），人类评估员仍大幅偏好 InstructGPT 的输出，同时模型在公共 NLP 基准上性能退化最小。',
    significance:
      'InstructGPT 确立了 RLHF 作为 LLM 对齐的标准方法，ChatGPT、GPT-4 等产品直接建立在此技术之上，是从"预训练模型"到"有用助手"这一关键转变的核心技术论文。',
    keyIdeas: [
      '对齐问题（Alignment Problem）：语言模型预测下一个 Token 的目标与"对用户有帮助"之间存在根本差距。',
      '第一阶段 SFT：收集人工标注的指令-回答对，对 GPT-3 进行监督微调，建立基础的指令跟随能力。',
      '第二阶段训练奖励模型：收集人类对同一问题不同回答的排序偏好数据，训练打分模型，用分数替代人工评估。',
      '第三阶段 PPO 强化学习：将奖励模型的分数作为奖励信号，用 PPO 算法优化语言模型，同时加入 KL 惩罚防止偏离预训练分布过远。',
      '1.3B InstructGPT 在人类评估中 85% 的情况下优于 175B GPT-3，证明对齐比规模更重要。',
      '对齐税（Alignment Tax）很小：在 RLHF 训练中加入监督数据混合，可以避免公共 NLP 基准上的性能退化。',
    ],
    relatedConcepts: ['rlhf', 'sft', 'reward-model', 'pretraining'],
    sections: [
      {
        id: 'instructgpt-s1',
        number: '1',
        titleEn: 'Introduction: The Alignment Problem',
        titleZh: '引言：对齐问题',
        summary:
          '大规模语言模型的训练目标是在网络文本上做下一词预测，这与"有用、无害、诚实"的实际需求严重不匹配。模型可能自信地产生错误信息、生成有害内容、对无害查询过度拒绝。作者将此问题定义为"对齐问题"，并将有用性、无害性、诚实性（HHH）作为目标，提出 RLHF 作为解决方案，通过人类的判断直接优化模型行为而非代理指标。',
        keyConcepts: ['pretraining', 'sft', 'rlhf'],
      },
      {
        id: 'instructgpt-s2',
        number: '2',
        titleEn: 'Methods: SFT → RM → PPO Pipeline',
        titleZh: '方法：SFT → 奖励模型 → PPO 流程',
        summary:
          '三阶段流程：（1）SFT——收集 13K 条人工标注的指令回答对（涵盖生成、QA、对话、摘要、分类等），微调 GPT-3；（2）RM——对同一 prompt 的 4-9 个模型回答由标注员排序，收集 33K 条排序对，训练 6B 参数的奖励模型，预测人类偏好分数；（3）PPO-ptx——用 PPO 算法以 RM 分数为奖励优化语言模型，并加入 KL 散度惩罚项（防止与 GPT-3 偏差过大）和预训练损失混合（防止对齐税）。',
        keyFormulas: [
          {
            latex: 'J(\\phi) = \\mathbb{E}_{(x,y)\\sim D_{\\pi_\\phi^{RL}}}\\left[r_\\theta(x,y) - \\beta \\log \\frac{\\pi_\\phi^{RL}(y|x)}{\\pi^{SFT}(y|x)}\\right] + \\gamma \\mathbb{E}_{x\\sim D_{\\text{pretrain}}}\\left[\\log \\pi_\\phi^{RL}(x)\\right]',
            description: 'PPO-ptx 目标函数：奖励模型分数减去 KL 惩罚（防止分布漂移）加上预训练梯度（防止遗忘）',
          },
        ],
        keyConcepts: ['sft', 'rlhf', 'reward-model', 'pretraining'],
      },
      {
        id: 'instructgpt-s3',
        number: '3',
        titleEn: 'Results: Human Preference over GPT-3',
        titleZh: '结果：人类评估优于 GPT-3',
        summary:
          '人类标注员对 1.3B InstructGPT 输出的偏好率显著高于 175B GPT-3（约 85% vs 71%）；模型的幻觉率、有害内容生成率和无关回答率均有大幅下降。在真实性（TruthfulQA）评测上，InstructGPT 准确率比 GPT-3 提升约 21%。在 API 实际用户评估中，InstructGPT 同样大幅优于 GPT-3。公共 NLP 基准（SQuAD、DROP 等）性能退化通过预训练数据混合得到有效控制。',
        keyConcepts: ['rlhf', 'reward-model', 'sft', 'pretraining'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7. Scaling Laws — full-guide
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'scaling-laws-paper',
    title: 'Scaling Laws for Neural Language Models',
    titleZh: '神经语言模型的缩放定律',
    authors: 'Kaplan, McCandlish, Henighan, Brown, Chess, Child, Gray, Radford, Wu, Amodei',
    institution: 'OpenAI',
    year: 2020,
    coreContribution: '系统建立了语言模型性能与参数量、数据量、计算量之间的幂律缩放关系，为大规模训练提供了理论指导框架。',
    depth: 'full-guide',
    arxivUrl: 'https://arxiv.org/abs/2001.08361',
    abstract:
      '本文研究了语言模型在测试损失上的缩放行为，发现性能与模型参数量 N、数据集大小 D、用于训练的计算量 C 之间遵循幂律关系，且这些规律跨越了七个数量级仍然成立。关键发现包括：固定计算预算下存在最优的模型规模与数据量组合，大模型比小模型具有更高的样本效率，且不同超参数和架构细节对缩放行为影响较小。',
    significance:
      '缩放定律为 AI 领域提供了类似物理学定律的可预测框架，使研究者能在训练大模型前预测其性能，直接催生了 GPT-3（175B）等超大模型，并被 Chinchilla 论文进一步修正和完善，深刻影响了整个 LLM 时代的研究策略。',
    keyIdeas: [
      '语言模型损失与模型参数量 N 之间遵循幂律：L(N) ∝ N^{-α_N}，α_N ≈ 0.076。',
      '语言模型损失与训练数据量 D 之间遵循幂律：L(D) ∝ D^{-α_D}，α_D ≈ 0.095。',
      '固定计算预算 C 下，最优参数量与计算量的关系为 N_opt ∝ C^{0.73}，即应随计算量增加而增大模型。',
      '大模型具有更高的样本效率：达到相同性能水平，大模型所需的训练 Token 数更少。',
      '架构超参数（深度 vs 宽度）和优化器细节对缩放行为影响较小，规模是最重要的变量。',
      '当训练数据不足时，性能急剧下降（过拟合），揭示了数据集大小是重要的独立瓶颈。',
    ],
    relatedConcepts: ['scaling-laws', 'pretraining', 'emergence'],
    sections: [
      {
        id: 'scaling-laws-s1',
        number: '1',
        titleEn: 'Introduction: Power Laws',
        titleZh: '引言：幂律关系',
        summary:
          '作者观察到一个令人惊讶的现象：语言模型的测试损失与参数量、数据量、计算量在对数坐标系下均呈线性关系（即幂律），且跨越七个数量级仍然成立。这意味着 LLM 的性能是高度可预测的——只需在小规模实验中拟合幂律参数，就能外推预测大模型的性能。这种规律性颠覆了深度学习"难以预测"的认知，为大规模投资提供了理论依据。',
        keyConcepts: ['scaling-laws', 'pretraining'],
      },
      {
        id: 'scaling-laws-s2',
        number: '2',
        titleEn: 'Key Findings: Data, Compute, Params Tradeoffs',
        titleZh: '核心发现：数据、计算量与参数的权衡',
        summary:
          '三条核心幂律定律：（1）L(N) ≈ (N_c/N)^{α_N}，参数量幂律（α_N≈0.076，N_c≈8.8×10^13）；（2）L(D) ≈ (D_c/D)^{α_D}，数据量幂律（α_D≈0.095）；（3）L(C_min) ≈ (C_c^{min}/C_min)^{α_C^{min}}，计算量幂律（α_C≈0.050）。固定计算预算时，最优模型规模与计算量呈 N_opt ∝ C^{0.73} 的关系，即应将大部分计算用于扩大模型规模。',
        keyFormulas: [
          {
            latex: 'L(N) \\approx \\left(\\frac{N_c}{N}\\right)^{\\alpha_N}, \\quad \\alpha_N \\approx 0.076',
            description: '参数缩放定律：固定数据量时，测试损失与参数量 N 的幂律关系',
          },
          {
            latex: 'N_{\\text{opt}} \\propto C^{0.73}, \\quad D_{\\text{opt}} \\propto C^{0.27}',
            description: '计算最优分配：固定计算预算 C 时，最优参数量与数据量的关系（后被 Chinchilla 修正）',
          },
        ],
        keyConcepts: ['scaling-laws', 'pretraining', 'emergence'],
      },
      {
        id: 'scaling-laws-s3',
        number: '3',
        titleEn: 'Implications: Compute-Optimal Training',
        titleZh: '意义：计算最优训练',
        summary:
          '核心实践结论：给定固定计算预算，应优先扩大模型规模而非过度训练小模型——大模型在相同计算量下获得更低损失。这一结论直接促成了 GPT-3（175B 参数）的设计决策。然而，Kaplan 等人建议的 N_opt ∝ C^{0.73} 后来被 Chinchilla 论文（2022）修正，Chinchilla 发现实际上应该以约 1:20 的参数-Token 比例训练（即 70B 模型需约 1.4T Token），而非 Kaplan 建议的过度重视参数量。',
        keyConcepts: ['scaling-laws', 'pretraining', 'emergence'],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 8. GPT-3 — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'gpt3',
    title: 'Language Models are Few-Shot Learners',
    titleZh: '语言模型是少样本学习者',
    authors: 'Brown et al.',
    institution: 'OpenAI',
    year: 2020,
    coreContribution: '训练了拥有 1750 亿参数的 GPT-3，证明大规模语言模型通过少量上下文示例即可完成各类 NLP 任务，无需更新模型参数。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/2005.14165',
    abstract:
      '本文训练了 GPT-3，一个拥有 1750 亿参数的自回归语言模型，并评估其在少样本学习（few-shot）场景下的表现。GPT-3 仅凭 prompt 中的少量示例（无需梯度更新），在翻译、问答、完形填空等众多任务上取得强劲结果，某些任务上甚至超越了有监督微调的最优模型，引发了关于 LLM 能力边界的广泛讨论。',
    significance:
      'GPT-3 是第一个证明超大规模语言模型具备强大少样本学习能力的工作，直接催生了 ChatGPT 和现代 AI 助手产业，也是上下文学习（ICL）研究方向的开创性工作。',
    keyIdeas: [
      'GPT-3 拥有 1750 亿参数，使用 96 层、128 个注意力头、12288 隐层维度的 Transformer 架构，训练数据 300B Token。',
      '少样本学习（few-shot）在 prompt 中提供 10-100 个示例，单样本学习（one-shot）提供 1 个，零样本学习（zero-shot）仅提供任务描述。',
      'GPT-3 在 TriviaQA 上零样本达到 64.3%、少样本达到 71.2%，超越微调 T5 的 68.0%。',
      '在生成任务上，GPT-3 产生的新闻文章难以被人类区分真假（人类区分准确率仅 52%）。',
      '模型展现出显著的涌现能力：随着规模增大，能力不是渐进提升而是突然出现，支持缩放定律的外推价值。',
    ],
    relatedConcepts: ['icl', 'emergence', 'scaling-laws', 'next-token'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 9. Seq2Seq — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'seq2seq',
    title: 'Sequence to Sequence Learning with Neural Networks',
    titleZh: '用神经网络进行序列到序列学习',
    authors: 'Sutskever, Vinyals, Le',
    institution: 'Google',
    year: 2014,
    coreContribution: '提出编码器-解码器框架，用两个 LSTM 将任意长度的输入序列映射到任意长度的输出序列，奠定了神经机器翻译和序列生成任务的基础架构。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/1409.3215',
    abstract:
      '深度神经网络是强大的模型，但其输入输出维度必须固定。本文提出用两个 LSTM 构成的序列到序列（Seq2Seq）模型，一个 LSTM 将输入序列编码为定长向量，另一个 LSTM 从该向量解码出输出序列。在 WMT 2014 英法翻译任务上，仅使用该模型配合简单的束搜索即取得 34.8 BLEU，超越当时基于短语的统计机器翻译系统。',
    significance:
      'Seq2Seq 框架是现代序列生成任务（机器翻译、摘要、对话、代码生成）的基础架构，编码器-解码器范式被直接继承并延伸到 Transformer 中，是理解 Transformer 架构历史演进的关键前驱工作。',
    keyIdeas: [
      '编码器 LSTM 将变长输入序列压缩为固定维度的上下文向量（最后一个隐状态）。',
      '解码器 LSTM 以上下文向量为初始状态，自回归地生成输出序列，直到产生结束符。',
      '将源语言句子输入顺序反转（倒序）能显著改善翻译质量，因为这样缩短了开头词之间的距离。',
      '束搜索（Beam Search）在解码时维护 k 个最优假设，显著优于贪婪解码。',
      '该框架的核心局限是将整个输入压缩为单一固定长度向量，成为信息瓶颈，直接催生了 Bahdanau 注意力机制。',
    ],
    relatedConcepts: ['encoder-decoder', 'embedding', 'mlp'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 10. ViT — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'vit-paper',
    title: 'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
    titleZh: '一张图片胜过16×16个词：大规模图像识别中的Transformer',
    authors: 'Dosovitskiy et al.',
    institution: 'Google Brain',
    year: 2020,
    coreContribution: '提出 Vision Transformer（ViT），将图像切分为 16×16 的 patch 序列，直接应用标准 Transformer 编码器进行图像分类，在大规模数据上超越 CNN 最优模型。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/2010.11929',
    abstract:
      '在视觉领域，注意力机制通常与卷积网络结合使用。本文证明对 CNN 的依赖是不必要的——将图像分割为 patch 序列并直接输入标准 Transformer，在大规模图像分类上能够取得出色结果。在 JFT-300M 等大规模数据集上预训练后，ViT 在 ImageNet 上达到 88.55% 的准确率，超越当时所有基于 CNN 的最优模型，且训练计算量更低。',
    significance:
      'ViT 证明了 Transformer 架构具有强大的跨模态泛化能力，打破了 CNN 在计算机视觉领域的统治地位，催生了 CLIP、DALL-E、Sora 等多模态大模型，是视觉-语言统一建模的奠基工作。',
    keyIdeas: [
      '将 224×224 图像切分为 196 个 16×16 的 patch，每个 patch 线性投影为 D 维嵌入向量，等价于文本中的 Token 序列。',
      '在序列开头添加可学习的 [CLS] Token，其最终表示被用于图像分类，与 BERT 设计一致。',
      'ViT 在中等规模数据集（ImageNet）上不如 CNN，但在大规模数据（JFT-300M）上预训练后显著超越 CNN。',
      '2D 位置编码（或 1D）被加入 patch 嵌入，帮助模型学习图像的空间结构。',
      'ViT 的注意力头能够学习到可解释的图像区域关注模式（如前景-背景分离），验证了注意力的有效性。',
    ],
    relatedConcepts: ['vit', 'multimodal', 'transformer-block', 'positional-encoding'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 11. Chinchilla — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'chinchilla',
    title: 'Training Compute-Optimal Large Language Models',
    titleZh: '训练计算最优的大语言模型',
    authors: 'Hoffmann, Borgeaud, Mensch, ...',
    institution: 'DeepMind',
    year: 2022,
    coreContribution: '修正了 Kaplan 等人的缩放定律，发现现有大模型普遍参数过多而训练数据不足，最优比例约为每十亿参数需 200 亿 Token，以 Chinchilla（70B, 1.4T Token）验证并超越 Gopher（280B）。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/2203.15556',
    abstract:
      '本文重新研究了大语言模型训练的计算最优问题。与 Kaplan 等人的结论不同，作者发现在给定计算预算下，模型参数量和训练 Token 数应该等比例增长（而非以参数为主）。按此规律训练的 Chinchilla（70B 参数，1.4T Token）在几乎所有评估任务上均超越 Gopher（280B），且训练和推理计算量都更低，深刻影响了后续 LLM 的设计策略。',
    significance:
      'Chinchilla 修正了业界对缩放定律的理解，揭示了 GPT-3、Gopher 等模型均处于"数据饥渴"状态，将 LLaMA 等开源模型的设计哲学（小模型长训练）推向主流，对推理效率的关注也推动了高效 LLM 部署的研究。',
    keyIdeas: [
      'Chinchilla 定律：计算最优训练中，参数量 N 和训练 Token 数 D 应满足 N ≈ D/20，即每十亿参数约对应 200 亿训练 Token。',
      'Kaplan 等人的原始缩放定律低估了数据量的重要性，导致 GPT-3、Gopher 等模型训练数据严重不足。',
      '70B 参数的 Chinchilla 以相同计算预算超越 280B 的 Gopher，证明小而精的模型在等算力下更优。',
      '推理效率同样受益：更小的模型在实际部署中每次推理的计算成本更低，具有重要的商业价值。',
      'LLaMA 系列模型直接采用 Chinchilla 最优比例设计，并进一步过量训练小模型以获得高效推理。',
    ],
    relatedConcepts: ['scaling-laws', 'pretraining', 'emergence'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 12. LLaMA — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'llama',
    title: 'LLaMA: Open and Efficient Foundation Language Models',
    titleZh: 'LLaMA：开放且高效的基础语言模型',
    authors: 'Touvron, Lavril, Izacard, ...',
    institution: 'Meta AI',
    year: 2023,
    coreContribution: '发布了开源的 LLaMA 系列模型（7B 至 65B），通过仅使用公开数据并延长训练时间，以远低于 GPT-3 的参数量实现了相当甚至更优的性能，推动了开源 LLM 生态的繁荣。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/2302.13971',
    abstract:
      '本文提出 LLaMA，一系列参数量从 7B 到 65B 的基础语言模型，完全使用公开可用数据集训练。与闭源大模型不同，LLaMA-13B 在大多数基准上超越 GPT-3（175B），LLaMA-65B 性能与 Chinchilla-70B 和 PaLM-540B 相当。模型权重向研究社区开放，极大促进了开源 LLM 研究生态的发展。',
    significance:
      'LLaMA 的发布是开源 LLM 领域的分水岭，其权重泄露后引发了 Alpaca、Vicuna、Mistral 等大量开源微调模型，打破了大模型的技术壁垒，使学术界和小型机构能够参与前沿 LLM 研究和应用开发。',
    keyIdeas: [
      'LLaMA 采用 Chinchilla 最优训练策略，以较小模型（如 7B、13B）进行更长时间训练（超过 1T Token），优化推理效率而非仅追求训练时性能。',
      '架构改进包括：RoPE 旋转位置编码（替代绝对位置编码）、Pre-RMSNorm 层归一化、SwiGLU 激活函数（替代 ReLU），显著提升性能。',
      '所有训练数据来自公开数据集：Common Crawl、C4、GitHub、Wikipedia、Books、ArXiv 和 StackExchange，无专有数据。',
      'LLaMA-13B 在大多数任务上超越拥有约 14 倍参数的 GPT-3（175B），证明训练充分的小模型可超越欠训练的大模型。',
      '模型权重向研究社区开放，催生了大量基于 LLaMA 的微调模型（Alpaca、Vicuna、Code Llama 等），形成繁荣的开源生态。',
    ],
    relatedConcepts: ['pretraining', 'rope', 'transformer-block', 'scaling-laws'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 13. Chain-of-Thought — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'cot-paper',
    title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
    titleZh: '思维链提示在大语言模型中激发推理',
    authors: 'Wei, Wang, Schuurmans, ...',
    institution: 'Google Research / Google Brain',
    year: 2022,
    coreContribution: '发现在少样本示例中加入逐步推理过程（思维链），能显著提升大语言模型在数学推理、常识推理等复杂任务上的表现，且该能力仅在足够大的模型中涌现。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/2201.11903',
    abstract:
      '本文探索了如何通过 prompting 提升大语言模型的推理能力。研究发现，在少样本示例中加入一系列中间推理步骤（"思维链"），能够显著提升模型在数学文字题、常识推理和符号推理等任务上的性能。使用思维链提示的 540B PaLM 模型在 GSM8K 数学推理基准上达到 56.9%，超越了经过监督微调的最优模型，且该能力主要在 100B 以上的大模型中涌现。',
    significance:
      '思维链提示技术开创了"让模型展示推理过程"的新范式，直接影响了现代 LLM 的推理能力研究（o1、DeepSeek-R1 等推理模型的前驱），也是 AI 可解释性研究的重要实践。',
    keyIdeas: [
      '思维链（CoT）提示在 few-shot 示例中包含完整的推理步骤，引导模型在给出答案前进行分步思考。',
      '标准 few-shot 提示（无推理步骤）对复杂推理任务效果很差，加入思维链后性能大幅提升。',
      '540B PaLM 使用 CoT 提示在 GSM8K 数学基准上达到 56.9%，而直接提示仅达到约 18%。',
      '思维链能力是涌现能力的典型案例：在小于 100B 的模型中几乎无效，在足够大的模型中突然出现。',
      '"Let\'s think step by step" 零样本思维链（Zero-shot CoT）同样有效，无需人工编写推理示例。',
      '思维链提供了模型推理过程的可解释性，有助于发现和诊断模型的错误推理模式。',
    ],
    relatedConcepts: ['cot', 'icl', 'emergence', 'next-token'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 14. RAG — overview
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'rag-paper',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    titleZh: '面向知识密集型NLP任务的检索增强生成',
    authors: 'Lewis, Perez, Piktus, ...',
    institution: 'Meta AI Research',
    year: 2020,
    coreContribution: '提出检索增强生成（RAG）框架，将稠密向量检索与生成式语言模型结合，使模型能动态访问外部知识库，解决了参数化模型知识过时和幻觉问题。',
    depth: 'overview',
    arxivUrl: 'https://arxiv.org/abs/2005.11401',
    abstract:
      '大型预训练语言模型将知识存储在参数中，但存在无法更新、难以验证、可能产生幻觉等问题。本文提出 RAG，将参数化知识（语言模型参数）与非参数化知识（外部文档索引）结合：检索器用查询向量从文档库中检索相关段落，生成器以检索到的段落为条件生成回答。在多个开放域问答基准上，RAG 超越了参数量更大的纯参数模型，且答案更具事实性和多样性。',
    significance:
      'RAG 框架解决了 LLM 知识时效性和幻觉的核心痛点，成为企业级 AI 应用的标准架构，直接催生了向量数据库产业（Pinecone、Weaviate 等），是从研究走向工业落地最成功的 LLM 技术之一。',
    keyIdeas: [
      'RAG 将检索（Retrieval）和生成（Generation）解耦：检索器负责找相关文档，生成器负责基于文档产生答案。',
      '稠密段落检索（DPR）使用双编码器将查询和文档分别编码为向量，通过内积相似度快速检索，比稀疏 BM25 检索更强。',
      'RAG-Token 模型在生成每个 Token 时都边际地融合多个检索文档的概率，允许不同 Token 来自不同文档。',
      '外部知识库可以随时更新（无需重新训练模型），解决了纯参数模型知识过时的根本问题。',
      'RAG 在 TriviaQA、Natural Questions、WebQuestions 等开放域问答基准上均超越了纯参数化最优模型。',
      '检索增强使模型输出更具可溯源性，可以追溯每个事实来源，提升了 AI 系统的可信度和可解释性。',
    ],
    relatedConcepts: ['rag', 'embedding', 'vector-db', 'context-window'],
  },
];

export const papersMap = new Map(papers.map(p => [p.id, p]));
