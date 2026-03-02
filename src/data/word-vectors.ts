// Pre-computed 2D coordinates (t-SNE style layout) and 50D simplified vectors
// for 80 common English words, grouped by semantic category.
// 2D coords are hand-crafted to reflect semantic proximity within groups.

export interface WordVector {
  word: string;
  group: string;        // semantic group label
  x: number;           // 2D position (roughly -10 to 10)
  y: number;
  vec: number[];       // 50-dimensional simplified embedding
}

// Helper: generate a 50D vector for a semantic group with per-word variation
function makeVec(base: number[], offsets: number[]): number[] {
  return base.map((b, i) => {
    const noise = (offsets[i % offsets.length] ?? 0);
    return Math.max(-1, Math.min(1, b + noise));
  });
}

// Base vectors for each semantic group (50 dims)
// Groups are separated in high-dim space; within-group vectors are similar
const ROYALTY_BASE   = [0.9,0.8,0.7,0.1,0.05,0.2,0.0,0.0,0.0,0.0, 0.3,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.5,0.4,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const COUNTRY_BASE   = [0.0,0.0,0.1,0.9,0.8,0.7,0.6,0.5,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const CITY_BASE      = [0.0,0.0,0.0,0.7,0.8,0.9,0.5,0.6,0.3,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const ANIMAL_BASE    = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.9,0.8, 0.7,0.6,0.5,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const COLOR_BASE     = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.9,0.8,0.7,0.6,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const PROFESSION_BASE= [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.9,0.8,0.7, 0.6,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const EMOTION_BASE   = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.9,0.8,0.7,0.6,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const FOOD_BASE      = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.9,0.8,0.7, 0.6,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const FAMILY_BASE    = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.9,0.8,0.7,0.6,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const NUMBER_BASE    = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0, 0.0,0.0,0.0,0.0,0.0,0.9,0.8,0.7,0.6,0.5, 0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];

// Gender dimension: index 0 (positive=male, negative=female)
// Royalty dimension: index 1
const MALE_OFFSET   = [ 0.4, 0.0,...Array(48).fill(0)] as number[];
const FEMALE_OFFSET = [-0.4, 0.0,...Array(48).fill(0)] as number[];
const tiny = (a: number, b: number) => [a, b, ...Array(48).fill(0)] as number[];

export const wordVectors: WordVector[] = [
  // ── Royalty / Gender ──────────────────────────────────────────────────
  { word: 'king',   group: 'royalty', x: -7.5, y:  5.5, vec: makeVec(ROYALTY_BASE, MALE_OFFSET)   },
  { word: 'queen',  group: 'royalty', x: -6.8, y:  5.0, vec: makeVec(ROYALTY_BASE, FEMALE_OFFSET) },
  { word: 'prince', group: 'royalty', x: -7.2, y:  4.3, vec: makeVec(ROYALTY_BASE, [...MALE_OFFSET.map(v=>v*0.7)]) },
  { word: 'princess',group:'royalty', x: -6.5, y:  3.8, vec: makeVec(ROYALTY_BASE, [...FEMALE_OFFSET.map(v=>v*0.7)]) },
  { word: 'man',    group: 'royalty', x: -6.0, y:  6.5, vec: makeVec(ROYALTY_BASE, tiny(0.5,-0.3)) },
  { word: 'woman',  group: 'royalty', x: -5.3, y:  6.0, vec: makeVec(ROYALTY_BASE, tiny(-0.5,-0.3)) },
  { word: 'boy',    group: 'royalty', x: -5.8, y:  5.0, vec: makeVec(ROYALTY_BASE, tiny(0.45,-0.5)) },
  { word: 'girl',   group: 'royalty', x: -5.1, y:  4.5, vec: makeVec(ROYALTY_BASE, tiny(-0.45,-0.5)) },

  // ── Countries ────────────────────────────────────────────────────────
  { word: 'france', group: 'country', x:  3.0, y:  6.5, vec: makeVec(COUNTRY_BASE, tiny(0.2, 0.1)) },
  { word: 'germany',group: 'country', x:  3.8, y:  6.0, vec: makeVec(COUNTRY_BASE, tiny(0.1, 0.2)) },
  { word: 'japan',  group: 'country', x:  4.5, y:  6.8, vec: makeVec(COUNTRY_BASE, tiny(0.3, 0.3)) },
  { word: 'china',  group: 'country', x:  5.2, y:  6.3, vec: makeVec(COUNTRY_BASE, tiny(0.4, 0.2)) },
  { word: 'usa',    group: 'country', x:  2.5, y:  7.2, vec: makeVec(COUNTRY_BASE, tiny(-0.1, 0.3)) },
  { word: 'italy',  group: 'country', x:  3.3, y:  5.5, vec: makeVec(COUNTRY_BASE, tiny(0.15,0.15)) },

  // ── Cities ───────────────────────────────────────────────────────────
  { word: 'paris',  group: 'city', x:  3.0, y:  8.5, vec: makeVec(CITY_BASE, tiny(0.2, 0.0)) },
  { word: 'berlin', group: 'city', x:  3.8, y:  8.0, vec: makeVec(CITY_BASE, tiny(0.1, 0.1)) },
  { word: 'tokyo',  group: 'city', x:  4.5, y:  8.8, vec: makeVec(CITY_BASE, tiny(0.3, 0.2)) },
  { word: 'beijing',group: 'city', x:  5.2, y:  8.3, vec: makeVec(CITY_BASE, tiny(0.4, 0.1)) },
  { word: 'london', group: 'city', x:  2.3, y:  9.0, vec: makeVec(CITY_BASE, tiny(-0.1,0.2)) },
  { word: 'rome',   group: 'city', x:  3.3, y:  7.5, vec: makeVec(CITY_BASE, tiny(0.15,-0.1)) },

  // ── Animals ──────────────────────────────────────────────────────────
  { word: 'cat',    group: 'animal', x:  6.5, y:  1.0, vec: makeVec(ANIMAL_BASE, tiny(0.2, 0.3)) },
  { word: 'dog',    group: 'animal', x:  7.2, y:  1.5, vec: makeVec(ANIMAL_BASE, tiny(0.3, 0.2)) },
  { word: 'lion',   group: 'animal', x:  7.8, y:  0.5, vec: makeVec(ANIMAL_BASE, tiny(0.4, 0.1)) },
  { word: 'tiger',  group: 'animal', x:  8.4, y:  1.0, vec: makeVec(ANIMAL_BASE, tiny(0.5, 0.2)) },
  { word: 'horse',  group: 'animal', x:  7.0, y:  2.2, vec: makeVec(ANIMAL_BASE, tiny(0.1, 0.4)) },
  { word: 'wolf',   group: 'animal', x:  7.5, y: -0.2, vec: makeVec(ANIMAL_BASE, tiny(0.35,-0.1)) },
  { word: 'bird',   group: 'animal', x:  6.0, y:  2.5, vec: makeVec(ANIMAL_BASE, tiny(-0.1,0.5)) },
  { word: 'fish',   group: 'animal', x:  5.5, y:  1.5, vec: makeVec(ANIMAL_BASE, tiny(-0.2,0.3)) },
  { word: 'rabbit', group: 'animal', x:  6.8, y:  2.8, vec: makeVec(ANIMAL_BASE, tiny(0.15,0.55)) },
  { word: 'bear',   group: 'animal', x:  8.0, y:  2.0, vec: makeVec(ANIMAL_BASE, tiny(0.45,0.35)) },

  // ── Colors ───────────────────────────────────────────────────────────
  { word: 'red',    group: 'color', x: -1.0, y: -6.0, vec: makeVec(COLOR_BASE, tiny(0.5, 0.0)) },
  { word: 'blue',   group: 'color', x: -1.8, y: -6.5, vec: makeVec(COLOR_BASE, tiny(-0.5,0.0)) },
  { word: 'green',  group: 'color', x: -0.5, y: -7.0, vec: makeVec(COLOR_BASE, tiny(0.0, 0.5)) },
  { word: 'yellow', group: 'color', x: -2.0, y: -5.5, vec: makeVec(COLOR_BASE, tiny(0.3, 0.3)) },
  { word: 'black',  group: 'color', x: -0.2, y: -5.2, vec: makeVec(COLOR_BASE, tiny(0.1,-0.3)) },
  { word: 'white',  group: 'color', x: -1.5, y: -4.8, vec: makeVec(COLOR_BASE, tiny(-0.1,-0.4)) },
  { word: 'purple', group: 'color', x: -2.3, y: -7.2, vec: makeVec(COLOR_BASE, tiny(-0.3,0.4)) },
  { word: 'orange', group: 'color', x: -0.8, y: -7.5, vec: makeVec(COLOR_BASE, tiny(0.4, 0.4)) },

  // ── Professions ──────────────────────────────────────────────────────
  { word: 'doctor',  group: 'profession', x: -4.0, y: -3.0, vec: makeVec(PROFESSION_BASE, tiny(0.2, 0.3)) },
  { word: 'nurse',   group: 'profession', x: -4.5, y: -3.5, vec: makeVec(PROFESSION_BASE, tiny(-0.1,0.4)) },
  { word: 'teacher', group: 'profession', x: -3.5, y: -4.0, vec: makeVec(PROFESSION_BASE, tiny(0.0, 0.2)) },
  { word: 'lawyer',  group: 'profession', x: -5.0, y: -3.2, vec: makeVec(PROFESSION_BASE, tiny(0.3, 0.1)) },
  { word: 'engineer',group:'profession', x: -3.8, y: -2.5, vec: makeVec(PROFESSION_BASE, tiny(0.4,-0.1)) },
  { word: 'chef',    group: 'profession', x: -4.8, y: -4.5, vec: makeVec(PROFESSION_BASE, tiny(-0.2,0.3)) },
  { word: 'pilot',   group: 'profession', x: -3.2, y: -3.8, vec: makeVec(PROFESSION_BASE, tiny(0.1,-0.2)) },
  { word: 'actor',   group: 'profession', x: -5.5, y: -2.8, vec: makeVec(PROFESSION_BASE, tiny(0.5, 0.0)) },

  // ── Emotions ─────────────────────────────────────────────────────────
  { word: 'happy',  group: 'emotion', x:  1.0, y: -2.0, vec: makeVec(EMOTION_BASE, tiny(0.5, 0.2)) },
  { word: 'sad',    group: 'emotion', x:  1.8, y: -2.8, vec: makeVec(EMOTION_BASE, tiny(-0.5,0.2)) },
  { word: 'angry',  group: 'emotion', x:  2.5, y: -1.5, vec: makeVec(EMOTION_BASE, tiny(0.2,-0.3)) },
  { word: 'fear',   group: 'emotion', x:  1.3, y: -3.5, vec: makeVec(EMOTION_BASE, tiny(-0.2,-0.4)) },
  { word: 'love',   group: 'emotion', x:  0.5, y: -1.5, vec: makeVec(EMOTION_BASE, tiny(0.6, 0.4)) },
  { word: 'hate',   group: 'emotion', x:  3.0, y: -2.2, vec: makeVec(EMOTION_BASE, tiny(-0.6,-0.2)) },
  { word: 'joy',    group: 'emotion', x:  0.8, y: -1.0, vec: makeVec(EMOTION_BASE, tiny(0.55,0.35)) },
  { word: 'calm',   group: 'emotion', x:  1.5, y: -1.3, vec: makeVec(EMOTION_BASE, tiny(0.3, 0.5)) },

  // ── Food ─────────────────────────────────────────────────────────────
  { word: 'apple',  group: 'food', x: -7.5, y: -3.0, vec: makeVec(FOOD_BASE, tiny(0.4, 0.1)) },
  { word: 'bread',  group: 'food', x: -8.0, y: -3.8, vec: makeVec(FOOD_BASE, tiny(0.2, 0.3)) },
  { word: 'rice',   group: 'food', x: -7.0, y: -4.5, vec: makeVec(FOOD_BASE, tiny(0.1, 0.4)) },
  { word: 'pizza',  group: 'food', x: -8.5, y: -2.5, vec: makeVec(FOOD_BASE, tiny(0.5, 0.0)) },
  { word: 'sugar',  group: 'food', x: -6.5, y: -3.3, vec: makeVec(FOOD_BASE, tiny(0.3, 0.2)) },
  { word: 'milk',   group: 'food', x: -7.8, y: -5.0, vec: makeVec(FOOD_BASE, tiny(0.0, 0.5)) },
  { word: 'coffee', group: 'food', x: -6.2, y: -4.0, vec: makeVec(FOOD_BASE, tiny(-0.1,0.3)) },
  { word: 'fish',   group: 'food', x: -7.3, y: -2.2, vec: makeVec(FOOD_BASE, tiny(0.35,-0.1)) },

  // ── Family ───────────────────────────────────────────────────────────
  { word: 'mother', group: 'family', x: -1.5, y:  3.0, vec: makeVec(FAMILY_BASE, tiny(-0.5,0.3)) },
  { word: 'father', group: 'family', x: -0.8, y:  3.5, vec: makeVec(FAMILY_BASE, tiny( 0.5,0.3)) },
  { word: 'sister', group: 'family', x: -1.8, y:  2.2, vec: makeVec(FAMILY_BASE, tiny(-0.4,0.1)) },
  { word: 'brother',group: 'family', x: -1.0, y:  2.7, vec: makeVec(FAMILY_BASE, tiny( 0.4,0.1)) },
  { word: 'son',    group: 'family', x: -0.5, y:  2.0, vec: makeVec(FAMILY_BASE, tiny( 0.45,-0.1)) },
  { word: 'daughter',group:'family', x: -1.3, y:  1.5, vec: makeVec(FAMILY_BASE, tiny(-0.45,-0.1)) },
  { word: 'uncle',  group: 'family', x: -0.2, y:  3.0, vec: makeVec(FAMILY_BASE, tiny( 0.3, 0.2)) },
  { word: 'aunt',   group: 'family', x: -0.9, y:  2.5, vec: makeVec(FAMILY_BASE, tiny(-0.3, 0.2)) },

  // ── Numbers ──────────────────────────────────────────────────────────
  { word: 'one',    group: 'number', x:  5.0, y: -5.0, vec: makeVec(NUMBER_BASE, tiny(0.1, 0.0)) },
  { word: 'two',    group: 'number', x:  5.5, y: -4.5, vec: makeVec(NUMBER_BASE, tiny(0.2, 0.0)) },
  { word: 'three',  group: 'number', x:  6.0, y: -5.2, vec: makeVec(NUMBER_BASE, tiny(0.3, 0.0)) },
  { word: 'four',   group: 'number', x:  6.5, y: -4.8, vec: makeVec(NUMBER_BASE, tiny(0.4, 0.0)) },
  { word: 'five',   group: 'number', x:  7.0, y: -5.5, vec: makeVec(NUMBER_BASE, tiny(0.5, 0.0)) },
  { word: 'ten',    group: 'number', x:  7.5, y: -5.0, vec: makeVec(NUMBER_BASE, tiny(0.6, 0.1)) },
  { word: 'hundred',group:'number',  x:  8.0, y: -4.5, vec: makeVec(NUMBER_BASE, tiny(0.7, 0.2)) },
  { word: 'zero',   group: 'number', x:  4.5, y: -5.5, vec: makeVec(NUMBER_BASE, tiny(0.0, 0.0)) },
];

// Build a lookup map for fast access
export const wordMap = new Map<string, WordVector>(
  wordVectors.map(w => [w.word, w])
);

// Group colors (matches design system)
export const GROUP_COLORS: Record<string, string> = {
  royalty:    '#8B5CF6',
  country:    '#3B82F6',
  city:       '#06B6D4',
  animal:     '#10B981',
  color:      '#F59E0B',
  profession: '#6366F1',
  emotion:    '#EF4444',
  food:       '#F97316',
  family:     '#EC4899',
  number:     '#64748B',
};

export const GROUP_LABELS: Record<string, string> = {
  royalty:    '皇室 / 性别',
  country:    '国家',
  city:       '城市',
  animal:     '动物',
  color:      '颜色',
  profession: '职业',
  emotion:    '情感',
  food:       '食物',
  family:     '家庭',
  number:     '数字',
};

// Pre-set classic vector arithmetic experiments
export interface VectorExperiment {
  id: string;
  title: string;
  formula: string;
  wordA: string;
  opAB: 'minus';
  wordB: string;
  opBC: 'plus';
  wordC: string;
  expectedResult: string;
  explanation: string;
}

export const vectorExperiments: VectorExperiment[] = [
  {
    id: 'king-queen',
    title: '性别类比',
    formula: 'king − man + woman ≈ queen',
    wordA: 'king', opAB: 'minus', wordB: 'man', opBC: 'plus', wordC: 'woman',
    expectedResult: 'queen',
    explanation: '"国王"减去"男性"特征，加上"女性"特征，得到的向量最近邻就是"女王"。这说明词向量编码了性别这个维度，且在国王/女王、王子/公主等词对中保持一致。',
  },
  {
    id: 'paris-tokyo',
    title: '首都类比',
    formula: 'paris − france + japan ≈ tokyo',
    wordA: 'paris', opAB: 'minus', wordB: 'france', opBC: 'plus', wordC: 'japan',
    expectedResult: 'tokyo',
    explanation: '"巴黎"减去"法国"，得到"首都"这个抽象概念的方向，再加上"日本"，就找到了日本的首都"东京"。词向量捕捉到了"首都-国家"这一关系。',
  },
  {
    id: 'brother-sister',
    title: '家庭性别类比',
    formula: 'brother − man + woman ≈ sister',
    wordA: 'brother', opAB: 'minus', wordB: 'man', opBC: 'plus', wordC: 'woman',
    expectedResult: 'sister',
    explanation: '"兄弟"去掉"男性"维度，加上"女性"维度，得到"姐妹"。家庭关系词也编码了性别信息，且与皇室词汇共享同样的性别方向。',
  },
  {
    id: 'father-mother',
    title: '父母类比',
    formula: 'father − man + woman ≈ mother',
    wordA: 'father', opAB: 'minus', wordB: 'man', opBC: 'plus', wordC: 'woman',
    expectedResult: 'mother',
    explanation: '"父亲"减去男性，加上女性，变成"母亲"。这个类比说明词向量学到了现实世界中家庭角色与性别的对应关系。',
  },
  {
    id: 'happy-sad',
    title: '情感对立',
    formula: 'happy − joy + fear ≈ sad',
    wordA: 'happy', opAB: 'minus', wordB: 'joy', opBC: 'plus', wordC: 'fear',
    expectedResult: 'sad',
    explanation: '"快乐"减去"喜悦"（正向情感），加上"恐惧"（负向情感），得到"悲伤"。情感词在向量空间中按效价（正/负）分布，这个运算沿着情感效价轴移动。',
  },
];
