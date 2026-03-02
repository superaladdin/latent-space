// Simplified BPE Tokenizer for educational purposes.
// Pre-set vocabulary and merge rules approximate GPT-2 style tokenization.

export interface Token {
  id: number;
  text: string;
  color: string;
}

export interface BPEStep {
  step: number;
  merged: [string, string];
  result: string;
  currentTokens: string[];
}

// ── Color palette for tokens (cycles through 16 colors) ────────────────────
const TOKEN_COLORS = [
  '#6366F1', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6',
  '#EC4899', '#14B8A6', '#F97316', '#84CC16', '#06B6D4', '#A855F7',
  '#F43F5E', '#22C55E', '#FB923C', '#38BDF8',
];

// ── Base vocabulary: character-level and common subwords ────────────────────
// Sorted roughly by frequency (GPT-2 style)
const BASE_VOCAB: string[] = [
  // ASCII letters
  ' ', 'e', 't', 'a', 'o', 'i', 'n', 's', 'r', 'h', 'l', 'd', 'c', 'u', 'm',
  'f', 'p', 'g', 'w', 'y', 'b', 'v', 'k', 'x', 'j', 'z', 'q',
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  // Digits
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  // Punctuation
  '.', ',', '!', '?', "'", '"', '-', '_', ':', ';', '(', ')', '[', ']',
  '{', '}', '/', '\\', '@', '#', '$', '%', '&', '*', '+', '=', '<', '>',
  '~', '`', '^', '|', '\n', '\t',
  // Chinese common chars
  '你', '好', '世', '界', '的', '是', '我', '不', '在', '他', '她', '们',
  '了', '有', '这', '那', '说', '就', '也', '都', '人', '中', '国', '大',
  // Common emoji
  '🎉', '🎊', '🎈', '❤', '😊', '🤖',
];

// ── BPE merge rules (applied in order, higher priority first) ───────────────
// Each rule: [pieceA, pieceB] → merged token is pieceA + pieceB
const MERGE_RULES: [string, string][] = [
  // Common English morphemes
  [' ', 't'], ['th', 'e'], [' t', 'he'], ['i', 'n'], ['a', 'n'], ['e', 'r'],
  ['o', 'n'], ['e', 'n'], ['i', 't'], ['a', 't'], ['t', 'i'], ['a', 'r'],
  ['i', 'on'], [' ', 'a'], [' ', 'i'], [' ', 'in'],
  // Common words
  ['th', 'is'], ['wh', 'at'], ['w', 'ith'], [' ', 'the'],
  [' the', ' '], ['c', 'om'], ['h', 'ave'], ['a', 've'],
  ['f', 'or'], [' f', 'or'], [' i', 't'], [' is', ' '],
  // Programming
  ['d', 'ef'], [' d', 'ef'], ['re', 't'], ['ret', 'urn'],
  ['p', 'rint'], ['im', 'port'], [' im', 'port'],
  ['f', 'ib'], ['fi', 'b'], ['n', 'ac'],
  // Common subwords
  ['ing', ' '], ['t', 'ion'], ['at', 'ion'], ['a', 'tion'],
  [' a', 'nd'], ['and', ' '], [' ', 'of'], [' of', ' '],
  // Numbers
  ['1', '0'], ['2', '0'], ['1', '2'], ['2', '3'],
  ['1', '00'], ['10', '0'],
  // Chinese bigrams
  ['你', '好'], ['世', '界'], ['中', '国'], ['人', '们'],
  // Misc contractions
  ["'", 's'], ["'", 't'], ["n'", 't'], ["don'", 't'], ["can'", 't'],
  ["couldn'", 't'], ["didn'", 't'], ["I'", 'm'],
  // More common sequences
  [' ', 'w'], [' w', 'as'], ['was', ' '], [' ', 'h'], [' ', 'n'],
  [' ', 'b'], [' ', 'c'], [' ', 's'], [' ', 'g'], [' ', 'p'],
  ['er', ' '], ['t', 'o'], [' t', 'o'], ['to', ' '],
  ['T', 'he'], ['The', ' '], [' ', 'T'], [' T', 'he'],
  ['ch', 'at'], ['Chat', 'G'], ['ChatG', 'PT'],
  ['g', 'pt'], ['G', 'PT'],
  ['de', 'f'], ['fi', 'bo'], ['ibo', 'nac'],
  ['nac', 'ci'],
  // Alphabet combos
  ['a', 'l'], ['al', 'l'], [' a', 'll'],
  ['o', 'u'], ['ou', 't'], [' o', 'ut'],
  ['h', 'e'], [' h', 'e'], ['he', ' '],
  ['sh', 'e'], [' s', 'he'], ['she', ' '],
  ['b', 'e'], [' b', 'e'], ['be', ' '],
  ['g', 'o'], [' g', 'o'],
  ['s', 'o'], [' s', 'o'],
  ['do', ' '], [' d', 'o'],
  ['no', ' '], [' n', 'o'],
  ['me', ' '], [' m', 'e'],
  ['my', ' '], [' m', 'y'],
];

// ── Build vocab map ─────────────────────────────────────────────────────────
function buildVocab(): Map<string, number> {
  const vocab = new Map<string, number>();
  BASE_VOCAB.forEach((tok, i) => vocab.set(tok, i));
  let id = BASE_VOCAB.length;
  for (const [a, b] of MERGE_RULES) {
    const merged = a + b;
    if (!vocab.has(merged)) {
      vocab.set(merged, id++);
    }
  }
  return vocab;
}

const VOCAB = buildVocab();

function getTokenId(text: string): number {
  return VOCAB.get(text) ?? text.codePointAt(0) ?? 0;
}

// ── Core BPE tokenization ───────────────────────────────────────────────────
// Splits text into characters first, then applies merge rules greedily.
function splitToChars(text: string): string[] {
  // Handle multi-char emoji and unicode via spread
  return [...text];
}

function applyMerges(chars: string[]): string[] {
  let tokens = [...chars];
  for (const [a, b] of MERGE_RULES) {
    const merged = a + b;
    let i = 0;
    const next: string[] = [];
    while (i < tokens.length) {
      if (i + 1 < tokens.length && tokens[i] === a && tokens[i + 1] === b) {
        next.push(merged);
        i += 2;
      } else {
        next.push(tokens[i]);
        i++;
      }
    }
    tokens = next;
  }
  return tokens;
}

export function tokenize(text: string): Token[] {
  if (!text.trim()) return [];
  const chars = splitToChars(text);
  const pieces = applyMerges(chars);

  return pieces.map((piece, i) => ({
    id: getTokenId(piece),
    text: piece,
    color: TOKEN_COLORS[i % TOKEN_COLORS.length],
  }));
}

// ── BPE step-by-step animation ──────────────────────────────────────────────
export function getSteps(text: string): BPEStep[] {
  if (!text.trim()) return [];
  const steps: BPEStep[] = [];
  let tokens = splitToChars(text);

  let stepNum = 0;
  for (const [a, b] of MERGE_RULES) {
    const merged = a + b;
    let changed = false;
    const next: string[] = [];
    let i = 0;
    while (i < tokens.length) {
      if (i + 1 < tokens.length && tokens[i] === a && tokens[i + 1] === b) {
        next.push(merged);
        changed = true;
        i += 2;
      } else {
        next.push(tokens[i]);
        i++;
      }
    }
    if (changed) {
      tokens = next;
      steps.push({
        step: ++stepNum,
        merged: [a, b],
        result: merged,
        currentTokens: [...tokens],
      });
    }
  }

  return steps;
}

// ── Preset experiments ──────────────────────────────────────────────────────
export interface PresetExperiment {
  id: string;
  label: string;
  texts: string[];    // 1 or 2 texts to compare
  description: string;
}

export const PRESET_EXPERIMENTS: PresetExperiment[] = [
  {
    id: 'case',
    label: '"Hello" vs "hello"',
    texts: ['Hello', 'hello'],
    description: 'BPE 对大小写敏感。"Hello" 可能被分为 ["H", "ello"] 或整词，而 "hello" 因为出现频率高，往往是一个完整 token。这也解释了为什么模型对大小写有不同理解。',
  },
  {
    id: 'chatgpt',
    label: 'ChatGPT vs chat gpt',
    texts: ['ChatGPT', 'chat gpt'],
    description: '专有名词 "ChatGPT" 在训练数据中整体出现较多，可能被编码为少数 token。而 "chat gpt"（有空格、小写）会被分为更多 token，体现了 tokenizer 对"常见词串"的记忆。',
  },
  {
    id: 'chinese',
    label: '中英文效率对比',
    texts: ['你好世界', 'Hello World'],
    description: '中文字符通常每个字对应 1-3 个 token（UTF-8 编码），而常见英文词往往是单个 token。所以中文文本的 token 效率低于英文，意味着同样语义中文要消耗更多 token 配额。',
  },
  {
    id: 'emoji',
    label: 'Emoji 分词',
    texts: ['🎉🎊🎈'],
    description: 'Emoji 是多字节 Unicode 字符，在 BPE 词表中较稀少，常被拆分为多个字节级 token。一个 emoji 可能占用 1-4 个 token，这也是为什么 emoji 在 LLM 中"更昂贵"。',
  },
  {
    id: 'code',
    label: '代码分词',
    texts: ['def fibonacci(n):'],
    description: '代码中的标识符和关键字通常以空格或下划线开头的形式出现（如 " def"），BPE 会学习这些模式。缩进空格、括号、冒号都是独立 token，代码的 token 效率取决于训练数据中代码的占比。',
  },
  {
    id: 'contractions',
    label: "缩写分词 I'm don't couldn't",
    texts: ["I'm don't couldn't"],
    description: "英文缩写中的撇号处理是 tokenizer 的经典难题。GPT-2 风格的 BPE 通常将 \"don't\" 分为 [\"don\", \"'\", \"t\"] 或 [\"don't\"]，这会影响模型对否定语义的理解。",
  },
];
