// Pre-computed attention weight matrices for 6 example sentences.
// Each sentence has 4 attention heads with hand-crafted weights
// that demonstrate distinct, linguistically meaningful patterns.
// Weights in each row sum to ~1.0 (softmax-normalized).

export interface AttentionHead {
  headId: number;
  name: string;
  description: string;
  weights: number[][];  // [queryIdx][keyIdx], rows sum ≈ 1
}

export interface AttentionExample {
  id: string;
  sentence: string;
  tokens: string[];
  description: string;
  heads: AttentionHead[];
}

// Helper: normalize a row so it sums to 1
function norm(row: number[]): number[] {
  const s = row.reduce((a, b) => a + b, 0);
  return s > 0 ? row.map(v => v / s) : row;
}

// Helper: build uniform diagonal (each token mostly attends to itself)
function diagMatrix(n: number, selfWeight = 0.6): number[][] {
  return Array.from({ length: n }, (_, i) =>
    norm(Array.from({ length: n }, (_, j) => i === j ? selfWeight : (1 - selfWeight) / (n - 1)))
  );
}

// Helper: build a matrix from unnormalized rows
function makeMatrix(rows: number[][]): number[][] {
  return rows.map(norm);
}

// ── Sentence 1: "The cat sat on the mat" ─────────────────────────────────────
const s1tokens = ['The', 'cat', 'sat', 'on', 'the', 'mat'];
const s1n = s1tokens.length;

const s1h1: AttentionHead = {
  headId: 0,
  name: '句法依存头',
  description: '动词关注主语（cat→sat），名词关注限定词（mat→the），体现句法依存关系',
  weights: makeMatrix([
    // The  cat  sat  on   the  mat
    [0.60, 0.10, 0.10, 0.05, 0.10, 0.05],  // The
    [0.25, 0.40, 0.20, 0.05, 0.05, 0.05],  // cat
    [0.05, 0.45, 0.30, 0.10, 0.05, 0.05],  // sat
    [0.05, 0.10, 0.30, 0.40, 0.05, 0.10],  // on
    [0.15, 0.05, 0.05, 0.05, 0.60, 0.10],  // the
    [0.05, 0.05, 0.15, 0.15, 0.30, 0.30],  // mat
  ]),
};
const s1h2: AttentionHead = {
  headId: 1,
  name: '相邻词关注头',
  description: '每个词主要关注左右相邻的词，捕捉局部短语结构',
  weights: makeMatrix([
    [0.50, 0.45, 0.02, 0.01, 0.01, 0.01],  // The
    [0.40, 0.25, 0.30, 0.03, 0.01, 0.01],  // cat
    [0.02, 0.40, 0.20, 0.35, 0.02, 0.01],  // sat
    [0.01, 0.05, 0.40, 0.15, 0.35, 0.04],  // on
    [0.01, 0.01, 0.05, 0.40, 0.15, 0.38],  // the
    [0.01, 0.01, 0.02, 0.05, 0.45, 0.46],  // mat
  ]),
};
const s1h3: AttentionHead = {
  headId: 2,
  name: '主谓宾语义头',
  description: '"sat" 的注意力集中在 "cat" 和 "mat" 上，捕捉动作的主体和落点',
  weights: makeMatrix([
    [0.40, 0.20, 0.15, 0.10, 0.10, 0.05],
    [0.10, 0.40, 0.25, 0.10, 0.10, 0.05],
    [0.05, 0.35, 0.10, 0.10, 0.05, 0.35],  // sat → cat + mat
    [0.05, 0.10, 0.25, 0.40, 0.10, 0.10],
    [0.10, 0.05, 0.05, 0.10, 0.50, 0.20],
    [0.05, 0.10, 0.15, 0.15, 0.20, 0.35],
  ]),
};
const s1h4: AttentionHead = {
  headId: 3,
  name: '全局上下文头',
  description: '注意力相对均匀分布，建立词与整句的全局关联',
  weights: makeMatrix(Array.from({ length: s1n }, () =>
    Array.from({ length: s1n }, () => 1 / s1n)
  )),
};

// ── Sentence 2: "The animal didn't cross the street because it was too tired" ──
const s2tokens = ['The', 'animal', "didn't", 'cross', 'the', 'street', 'because', 'it', 'was', 'too', 'tired'];
const s2n = s2tokens.length;

const s2h1: AttentionHead = {
  headId: 0,
  name: '代词消歧头',
  description: '"it" 的最高注意力指向 "animal"，正确解析代词指代关系',
  weights: makeMatrix([
    // The  animal  didn't  cross  the  street  because  it   was  too  tired
    [0.50, 0.10, 0.05, 0.05, 0.10, 0.05, 0.05, 0.05, 0.02, 0.01, 0.02],  // The
    [0.15, 0.45, 0.10, 0.10, 0.05, 0.05, 0.03, 0.03, 0.02, 0.01, 0.01],  // animal
    [0.05, 0.25, 0.30, 0.20, 0.05, 0.05, 0.03, 0.03, 0.02, 0.01, 0.01],  // didn't
    [0.03, 0.30, 0.20, 0.25, 0.05, 0.08, 0.03, 0.03, 0.01, 0.01, 0.01],  // cross
    [0.10, 0.05, 0.03, 0.03, 0.45, 0.25, 0.03, 0.03, 0.01, 0.01, 0.01],  // the
    [0.05, 0.10, 0.05, 0.10, 0.20, 0.35, 0.08, 0.03, 0.02, 0.01, 0.01],  // street
    [0.02, 0.08, 0.03, 0.10, 0.03, 0.10, 0.40, 0.10, 0.05, 0.05, 0.04],  // because
    [0.05, 0.40, 0.05, 0.08, 0.05, 0.05, 0.15, 0.10, 0.03, 0.02, 0.02],  // it → animal!
    [0.02, 0.15, 0.05, 0.08, 0.03, 0.05, 0.10, 0.20, 0.20, 0.08, 0.04],  // was
    [0.01, 0.05, 0.02, 0.03, 0.01, 0.02, 0.05, 0.10, 0.15, 0.35, 0.21],  // too
    [0.01, 0.05, 0.02, 0.05, 0.01, 0.03, 0.05, 0.10, 0.15, 0.20, 0.33],  // tired
  ]),
};
const s2h2: AttentionHead = {
  headId: 1,
  name: '句法结构头',
  description: '关注动词与其修饰语，"cross" 关注 "street"，"tired" 关注 "too"',
  weights: makeMatrix(Array.from({ length: s2n }, (_, i) =>
    norm(Array.from({ length: s2n }, (_, j) => {
      if (i === j) return 0.35;
      if (Math.abs(i - j) === 1) return 0.25;
      if (Math.abs(i - j) === 2) return 0.10;
      return 0.02;
    }))
  )),
};
const s2h3: AttentionHead = {
  headId: 2,
  name: '因果关系头',
  description: '"because" 及其后词关注前句主体，捕捉原因从句的语义连接',
  weights: makeMatrix(Array.from({ length: s2n }, (_, i) =>
    norm(Array.from({ length: s2n }, (_, j) => {
      // because (6) and tired (10) look back at main clause
      if (i >= 6 && j <= 5) return 0.15;
      if (i === j) return 0.40;
      if (Math.abs(i - j) === 1) return 0.20;
      return 0.02;
    }))
  )),
};
const s2h4: AttentionHead = {
  headId: 3,
  name: '长距离依存头',
  description: '"tired" 关注句首的 "animal"，跨越整个句子建立主语-谓语关联',
  weights: makeMatrix(Array.from({ length: s2n }, (_, i) =>
    norm(Array.from({ length: s2n }, (_, j) => {
      if (i === j) return 0.35;
      if (i > 6 && j === 1) return 0.30;  // late words → animal
      if (Math.abs(i - j) <= 1) return 0.15;
      return 0.02;
    }))
  )),
};

// ── Sentence 3: "I went to the bank to deposit money" ─────────────────────────
const s3tokens = ['I', 'went', 'to', 'the', 'bank', 'to', 'deposit', 'money'];
const s3n = s3tokens.length;

const s3h1: AttentionHead = {
  headId: 0,
  name: '一词多义消歧头',
  description: '"bank" 的注意力高度集中在 "deposit" 和 "money"，语义上下文消歧为金融机构',
  weights: makeMatrix([
    // I     went  to    the   bank  to    deposit money
    [0.50, 0.20, 0.10, 0.05, 0.08, 0.03, 0.02, 0.02],  // I
    [0.25, 0.35, 0.15, 0.05, 0.10, 0.05, 0.03, 0.02],  // went
    [0.05, 0.10, 0.40, 0.20, 0.15, 0.05, 0.03, 0.02],  // to
    [0.03, 0.05, 0.10, 0.45, 0.25, 0.05, 0.05, 0.02],  // the
    [0.02, 0.05, 0.03, 0.05, 0.15, 0.10, 0.40, 0.20],  // bank → deposit + money
    [0.02, 0.03, 0.05, 0.05, 0.10, 0.35, 0.30, 0.10],  // to
    [0.01, 0.03, 0.02, 0.03, 0.15, 0.10, 0.40, 0.26],  // deposit
    [0.01, 0.02, 0.02, 0.02, 0.20, 0.05, 0.30, 0.38],  // money
  ]),
};
const s3h2: AttentionHead = {
  headId: 1,
  name: '相邻词关注头',
  description: '局部短语内的词相互关注，如 "the bank" "to deposit" "deposit money"',
  weights: makeMatrix(Array.from({ length: s3n }, (_, i) =>
    norm(Array.from({ length: s3n }, (_, j) => {
      if (i === j) return 0.40;
      if (Math.abs(i - j) === 1) return 0.30;
      if (Math.abs(i - j) === 2) return 0.10;
      return 0.02;
    }))
  )),
};
const s3h3: AttentionHead = {
  headId: 2,
  name: '动词框架头',
  description: '"went" 关注主语和目的地，"deposit" 关注宾语 "money"',
  weights: makeMatrix([
    [0.45, 0.30, 0.10, 0.05, 0.05, 0.02, 0.02, 0.01],
    [0.30, 0.25, 0.15, 0.10, 0.12, 0.04, 0.02, 0.02],  // went → I + bank
    [0.05, 0.15, 0.40, 0.25, 0.10, 0.03, 0.01, 0.01],
    [0.03, 0.05, 0.10, 0.50, 0.25, 0.04, 0.02, 0.01],
    [0.02, 0.08, 0.05, 0.10, 0.35, 0.10, 0.20, 0.10],
    [0.01, 0.03, 0.05, 0.05, 0.10, 0.40, 0.25, 0.11],
    [0.01, 0.02, 0.02, 0.02, 0.10, 0.12, 0.35, 0.36],  // deposit → money
    [0.01, 0.01, 0.01, 0.02, 0.15, 0.05, 0.35, 0.40],
  ]),
};
const s3h4: AttentionHead = {
  headId: 3,
  name: '全局上下文头',
  description: '所有词均匀关注全句，提供全局语义背景',
  weights: makeMatrix(Array.from({ length: s3n }, () =>
    Array.from({ length: s3n }, () => 1 / s3n)
  )),
};

// ── Sentence 4: "The quick brown fox jumps over the lazy dog" ──────────────────
const s4tokens = ['The', 'quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog'];
const s4n = s4tokens.length;

const s4h1: AttentionHead = {
  headId: 0,
  name: '形容词-名词关注头',
  description: '"quick" 和 "brown" 的注意力集中在 "fox"，"lazy" 集中在 "dog"',
  weights: makeMatrix([
    // The  quick  brown  fox  jumps  over  the  lazy  dog
    [0.50, 0.10, 0.10, 0.10, 0.08, 0.04, 0.04, 0.02, 0.02],
    [0.05, 0.15, 0.20, 0.50, 0.05, 0.02, 0.01, 0.01, 0.01],  // quick → fox
    [0.05, 0.10, 0.15, 0.55, 0.08, 0.03, 0.02, 0.01, 0.01],  // brown → fox
    [0.08, 0.15, 0.15, 0.35, 0.15, 0.05, 0.03, 0.02, 0.02],
    [0.03, 0.10, 0.08, 0.30, 0.25, 0.10, 0.05, 0.05, 0.04],  // jumps → fox
    [0.02, 0.03, 0.03, 0.10, 0.20, 0.30, 0.10, 0.12, 0.10],
    [0.10, 0.02, 0.02, 0.05, 0.05, 0.05, 0.50, 0.10, 0.11],
    [0.02, 0.01, 0.01, 0.02, 0.03, 0.05, 0.08, 0.25, 0.53],  // lazy → dog
    [0.05, 0.02, 0.02, 0.05, 0.08, 0.08, 0.10, 0.20, 0.40],
  ]),
};
const s4h2: AttentionHead = {
  headId: 1,
  name: '相邻词关注头',
  description: '局部窗口内相邻词相互关注，形成短语',
  weights: makeMatrix(Array.from({ length: s4n }, (_, i) =>
    norm(Array.from({ length: s4n }, (_, j) => {
      if (i === j) return 0.40;
      if (Math.abs(i - j) === 1) return 0.30;
      if (Math.abs(i - j) === 2) return 0.10;
      return 0.02;
    }))
  )),
};
const s4h3: AttentionHead = {
  headId: 2,
  name: '主动宾关注头',
  description: '"jumps" 关注施事者 "fox" 和受事方向 "dog"，主谓宾语义明确',
  weights: makeMatrix([
    [0.50, 0.10, 0.08, 0.12, 0.08, 0.04, 0.04, 0.02, 0.02],
    [0.05, 0.35, 0.25, 0.20, 0.08, 0.03, 0.02, 0.01, 0.01],
    [0.03, 0.20, 0.30, 0.30, 0.08, 0.04, 0.02, 0.01, 0.02],
    [0.05, 0.10, 0.15, 0.40, 0.20, 0.05, 0.02, 0.01, 0.02],
    [0.02, 0.05, 0.05, 0.35, 0.15, 0.10, 0.05, 0.08, 0.15],  // jumps → fox + dog
    [0.02, 0.03, 0.03, 0.15, 0.20, 0.25, 0.10, 0.12, 0.10],
    [0.08, 0.02, 0.02, 0.05, 0.05, 0.05, 0.50, 0.13, 0.10],
    [0.02, 0.01, 0.01, 0.03, 0.05, 0.05, 0.08, 0.30, 0.45],
    [0.03, 0.02, 0.02, 0.08, 0.10, 0.10, 0.10, 0.20, 0.35],
  ]),
};
const s4h4: AttentionHead = {
  headId: 3,
  name: '对称并列头',
  description: '"fox" 和 "dog" 之间存在长距离关联，体现句子的主题对称性',
  weights: makeMatrix(Array.from({ length: s4n }, (_, i) =>
    norm(Array.from({ length: s4n }, (_, j) => {
      if (i === j) return 0.30;
      // fox (3) ↔ dog (8) cross-attention
      if ((i === 3 && j === 8) || (i === 8 && j === 3)) return 0.35;
      if (Math.abs(i - j) <= 1) return 0.12;
      return 0.03;
    }))
  )),
};

// ── Sentence 5: "Paris is the capital of France" ──────────────────────────────
const s5tokens = ['Paris', 'is', 'the', 'capital', 'of', 'France'];
const s5n = s5tokens.length;

const s5h1: AttentionHead = {
  headId: 0,
  name: '实体关系头',
  description: '"Paris" 和 "France" 相互高度关注，捕捉地理实体的首都归属关系',
  weights: makeMatrix([
    // Paris  is   the  capital  of  France
    [0.25, 0.10, 0.05, 0.15, 0.05, 0.40],  // Paris → France
    [0.20, 0.30, 0.10, 0.20, 0.10, 0.10],
    [0.05, 0.10, 0.40, 0.30, 0.10, 0.05],
    [0.20, 0.05, 0.10, 0.30, 0.15, 0.20],  // capital → Paris + France
    [0.08, 0.05, 0.05, 0.15, 0.25, 0.42],
    [0.35, 0.08, 0.05, 0.15, 0.08, 0.29],  // France → Paris
  ]),
};
const s5h2: AttentionHead = {
  headId: 1,
  name: '谓语关系头',
  description: '"is" 连接主语 "Paris" 和表语 "capital"，系动词的语义桥接',
  weights: makeMatrix([
    [0.35, 0.30, 0.05, 0.20, 0.05, 0.05],
    [0.30, 0.20, 0.10, 0.25, 0.08, 0.07],  // is → Paris + capital
    [0.05, 0.08, 0.45, 0.30, 0.08, 0.04],
    [0.15, 0.15, 0.15, 0.35, 0.10, 0.10],
    [0.05, 0.05, 0.10, 0.15, 0.40, 0.25],
    [0.10, 0.08, 0.05, 0.15, 0.15, 0.47],
  ]),
};
const s5h3: AttentionHead = {
  headId: 2,
  name: '定语关注头',
  description: '"capital" 关注 "the"（限定词）和 "of France"（所有格短语）',
  weights: makeMatrix([
    [0.40, 0.20, 0.10, 0.15, 0.08, 0.07],
    [0.15, 0.35, 0.20, 0.20, 0.05, 0.05],
    [0.05, 0.10, 0.50, 0.25, 0.05, 0.05],
    [0.08, 0.08, 0.20, 0.25, 0.20, 0.19],  // capital → the + of France
    [0.05, 0.05, 0.08, 0.20, 0.35, 0.27],
    [0.10, 0.08, 0.05, 0.15, 0.15, 0.47],
  ]),
};
const s5h4: AttentionHead = {
  headId: 3,
  name: '全局上下文头',
  description: '均匀关注全句，提供背景语义',
  weights: makeMatrix(Array.from({ length: s5n }, () =>
    Array.from({ length: s5n }, () => 1 / s5n)
  )),
};

// ── Sentence 6: "She gave him a book and he gave her a smile" ─────────────────
const s6tokens = ['She', 'gave', 'him', 'a', 'book', 'and', 'he', 'gave', 'her', 'a', 'smile'];
const s6n = s6tokens.length;

const s6h1: AttentionHead = {
  headId: 0,
  name: '平行结构头',
  description: '句子前后两个 "gave" 相互关注，检测到平行的动词结构',
  weights: makeMatrix(Array.from({ length: s6n }, (_, i) =>
    norm(Array.from({ length: s6n }, (_, j) => {
      if (i === j) return 0.30;
      // two "gave" (1 and 7) cross-attend
      if ((i === 1 && j === 7) || (i === 7 && j === 1)) return 0.40;
      if (Math.abs(i - j) <= 1) return 0.12;
      return 0.02;
    }))
  )),
};
const s6h2: AttentionHead = {
  headId: 1,
  name: '代词消歧头',
  description: '"he" 对应 "him" 的施事（男性），"her" 对应 "She" 的受事（女性）',
  weights: makeMatrix([
    // She  gave  him   a   book  and  he   gave  her   a  smile
    [0.40, 0.15, 0.05, 0.05, 0.05, 0.05, 0.10, 0.05, 0.05, 0.03, 0.02],  // She
    [0.25, 0.25, 0.15, 0.05, 0.10, 0.05, 0.05, 0.03, 0.03, 0.02, 0.02],
    [0.05, 0.10, 0.25, 0.05, 0.05, 0.05, 0.30, 0.05, 0.05, 0.03, 0.02],  // him → he
    [0.05, 0.08, 0.05, 0.35, 0.30, 0.05, 0.05, 0.03, 0.02, 0.01, 0.01],
    [0.05, 0.08, 0.05, 0.20, 0.40, 0.05, 0.05, 0.05, 0.03, 0.02, 0.02],
    [0.08, 0.10, 0.05, 0.05, 0.05, 0.30, 0.15, 0.10, 0.05, 0.04, 0.03],
    [0.05, 0.05, 0.15, 0.05, 0.05, 0.05, 0.40, 0.10, 0.05, 0.03, 0.02],
    [0.05, 0.10, 0.05, 0.05, 0.05, 0.05, 0.20, 0.25, 0.10, 0.05, 0.05],
    [0.20, 0.05, 0.05, 0.03, 0.03, 0.03, 0.05, 0.05, 0.30, 0.10, 0.11],  // her → She
    [0.05, 0.05, 0.03, 0.20, 0.15, 0.03, 0.05, 0.08, 0.10, 0.15, 0.11],
    [0.03, 0.05, 0.03, 0.08, 0.08, 0.03, 0.05, 0.10, 0.08, 0.15, 0.32],
  ]),
};
const s6h3: AttentionHead = {
  headId: 2,
  name: '句法依存头',
  description: '各动词关注其主语和宾语，"gave" 关注 "She/he" 和 "book/smile"',
  weights: makeMatrix(Array.from({ length: s6n }, (_, i) =>
    norm(Array.from({ length: s6n }, (_, j) => {
      if (i === j) return 0.30;
      if (Math.abs(i - j) <= 1) return 0.20;
      if (Math.abs(i - j) <= 2) return 0.08;
      return 0.02;
    }))
  )),
};
const s6h4: AttentionHead = {
  headId: 3,
  name: '对称交换头',
  description: '句子首尾的代词对（She/her，him/he）相互交叉关注，揭示人物关系',
  weights: makeMatrix(Array.from({ length: s6n }, (_, i) =>
    norm(Array.from({ length: s6n }, (_, j) => {
      if (i === j) return 0.30;
      // She(0)↔her(8), him(2)↔he(6)
      if ((i === 0 && j === 8) || (i === 8 && j === 0)) return 0.40;
      if ((i === 2 && j === 6) || (i === 6 && j === 2)) return 0.40;
      if (Math.abs(i - j) <= 1) return 0.08;
      return 0.02;
    }))
  )),
};

// ── Export ─────────────────────────────────────────────────────────────────────
export const attentionExamples: AttentionExample[] = [
  {
    id: 'cat-mat',
    sentence: 'The cat sat on the mat',
    tokens: s1tokens,
    description: '基础句法结构：主谓宾 + 介词短语，观察动词对主语的关注',
    heads: [s1h1, s1h2, s1h3, s1h4],
  },
  {
    id: 'pronoun',
    sentence: "The animal didn't cross the street because it was too tired",
    tokens: s2tokens,
    description: '代词消歧：注意力如何解析 "it" 指代 "animal" 而非 "street"',
    heads: [s2h1, s2h2, s2h3, s2h4],
  },
  {
    id: 'bank',
    sentence: 'I went to the bank to deposit money',
    tokens: s3tokens,
    description: '一词多义：上下文如何让 "bank" 的注意力偏向金融含义',
    heads: [s3h1, s3h2, s3h3, s3h4],
  },
  {
    id: 'fox-dog',
    sentence: 'The quick brown fox jumps over the lazy dog',
    tokens: s4tokens,
    description: '形容词-名词关系：修饰词如何精准指向它们修饰的名词',
    heads: [s4h1, s4h2, s4h3, s4h4],
  },
  {
    id: 'paris',
    sentence: 'Paris is the capital of France',
    tokens: s5tokens,
    description: '实体关系提取：注意力如何捕捉城市与国家的首都关系',
    heads: [s5h1, s5h2, s5h3, s5h4],
  },
  {
    id: 'parallel',
    sentence: 'She gave him a book and he gave her a smile',
    tokens: s6tokens,
    description: '平行结构与代词：两个 "gave" 的对称结构和人称代词的交叉指代',
    heads: [s6h1, s6h2, s6h3, s6h4],
  },
];

export const attentionExampleMap = new Map(
  attentionExamples.map(e => [e.id, e])
);
