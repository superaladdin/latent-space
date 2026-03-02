// Pre-computed logit data for temperature sampling experiment

export interface TokenCandidate {
  token: string;
  logit: number;
}

export interface TemperatureData {
  id: string;
  prompt: string;
  description: string;
  nextTokenCandidates: TokenCandidate[];
}

export const TEMPERATURE_PRESETS: TemperatureData[] = [
  {
    id: 'story',
    prompt: 'Once upon a',
    description: '故事开头——候选词分布较平坦，因为许多词都合理',
    nextTokenCandidates: [
      { token: 'time',    logit: 5.2 },
      { token: 'day',     logit: 3.1 },
      { token: 'hill',    logit: 2.5 },
      { token: 'night',   logit: 2.3 },
      { token: 'village', logit: 2.0 },
      { token: 'far',     logit: 1.8 },
      { token: 'land',    logit: 1.6 },
      { token: 'dark',    logit: 1.4 },
      { token: 'great',   logit: 1.2 },
      { token: 'cold',    logit: 1.0 },
      { token: 'little',  logit: 0.8 },
      { token: 'bright',  logit: 0.6 },
      { token: 'warm',    logit: 0.4 },
      { token: 'stormy',  logit: 0.2 },
      { token: 'magical', logit: 0.0 },
      { token: 'distant', logit: -0.2 },
      { token: 'lonely',  logit: -0.5 },
      { token: 'peaceful', logit: -0.8 },
      { token: 'foggy',   logit: -1.0 },
      { token: 'rainy',   logit: -1.3 },
    ],
  },
  {
    id: 'geography',
    prompt: 'The capital of France is',
    description: '事实型 prompt——概率极度集中，正确答案 logit 远高于其他',
    nextTokenCandidates: [
      { token: 'Paris',     logit: 8.5 },
      { token: 'the',       logit: 2.1 },
      { token: 'a',         logit: 1.5 },
      { token: 'located',   logit: 1.2 },
      { token: 'known',     logit: 0.9 },
      { token: 'famous',    logit: 0.6 },
      { token: 'Lyon',      logit: 0.3 },
      { token: 'one',       logit: 0.1 },
      { token: 'considered', logit: -0.2 },
      { token: 'also',      logit: -0.4 },
      { token: 'certainly', logit: -0.6 },
      { token: 'officially', logit: -0.8 },
      { token: 'home',      logit: -1.0 },
      { token: 'quite',     logit: -1.3 },
      { token: 'Marseille', logit: -1.5 },
      { token: 'generally', logit: -1.8 },
      { token: 'typically', logit: -2.0 },
      { token: 'named',     logit: -2.3 },
      { token: 'called',    logit: -2.5 },
      { token: 'situated',  logit: -2.8 },
    ],
  },
  {
    id: 'code',
    prompt: 'def fibonacci(',
    description: '代码补全——参数名候选，常见命名规范决定分布',
    nextTokenCandidates: [
      { token: 'n',       logit: 6.0 },
      { token: 'num',     logit: 3.5 },
      { token: 'number',  logit: 3.2 },
      { token: 'x',       logit: 2.8 },
      { token: 'k',       logit: 2.3 },
      { token: 'limit',   logit: 2.0 },
      { token: 'count',   logit: 1.8 },
      { token: 'index',   logit: 1.5 },
      { token: 'i',       logit: 1.2 },
      { token: 'value',   logit: 0.9 },
      { token: 'max',     logit: 0.6 },
      { token: 'size',    logit: 0.3 },
      { token: 'length',  logit: 0.0 },
      { token: 'pos',     logit: -0.3 },
      { token: 'step',    logit: -0.6 },
      { token: 'depth',   logit: -0.9 },
      { token: 'target',  logit: -1.2 },
      { token: 'bound',   logit: -1.5 },
      { token: 'range',   logit: -1.8 },
      { token: 'offset',  logit: -2.1 },
    ],
  },
];
