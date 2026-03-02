// Preset loss functions for gradient descent visualization

export interface LossFunction {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  fn: (x: number, y: number) => number;
  gradX: (x: number, y: number) => number;
  gradY: (x: number, y: number) => number;
  globalMin: [number, number];
  suggestedStart: [number, number];
  range: { xMin: number; xMax: number; yMin: number; yMax: number };
}

export const LOSS_FUNCTIONS: LossFunction[] = [
  {
    id: 'bowl',
    name: 'Bowl (Convex)',
    nameZh: '碗形（凸函数）',
    description: 'f(x,y) = x² + y²。最简单的凸函数，任意起点梯度下降都能找到全局最小值 (0,0)。用于展示学习率的影响。',
    fn: (x, y) => x * x + y * y,
    gradX: (x, _y) => 2 * x,
    gradY: (_x, y) => 2 * y,
    globalMin: [0, 0],
    suggestedStart: [2.5, 2.0],
    range: { xMin: -3.5, xMax: 3.5, yMin: -3.5, yMax: 3.5 },
  },
  {
    id: 'saddle',
    name: 'Saddle Point',
    nameZh: '马鞍形（鞍点）',
    description: 'f(x,y) = x² - y²。在原点处梯度为零但既非局部最大也非局部最小——这就是鞍点。标准梯度下降在此处容易卡住。',
    fn: (x, y) => x * x - y * y,
    gradX: (x, _y) => 2 * x,
    gradY: (_x, y) => -2 * y,
    globalMin: [0, 0],
    suggestedStart: [0.5, 0.1],
    range: { xMin: -3, xMax: 3, yMin: -3, yMax: 3 },
  },
  {
    id: 'rastrigin',
    name: 'Rastrigin-like (Local Minima)',
    nameZh: '多局部最小值（类 Rastrigin）',
    description: 'f(x,y) = x² + y² + 3sin²(πx) + 3sin²(πy)。有大量局部最小值，展示优化器陷入局部最优的问题，以及 Momentum/Adam 如何帮助逃脱。',
    fn: (x, y) => x * x + y * y + 3 * Math.sin(Math.PI * x) ** 2 + 3 * Math.sin(Math.PI * y) ** 2,
    gradX: (x, _y) => 2 * x + 6 * Math.PI * Math.sin(Math.PI * x) * Math.cos(Math.PI * x),
    gradY: (_x, y) => 2 * y + 6 * Math.PI * Math.sin(Math.PI * y) * Math.cos(Math.PI * y),
    globalMin: [0, 0],
    suggestedStart: [2.0, 1.5],
    range: { xMin: -3, xMax: 3, yMin: -3, yMax: 3 },
  },
];
