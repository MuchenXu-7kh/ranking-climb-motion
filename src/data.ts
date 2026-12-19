export type IconKind =
  | 'anthropic'
  | 'alibaba'
  | 'meta'
  | 'google'
  | 'moonshot'
  | 'openai'
  | 'spacex'
  | 'zai'
  | 'baidu'
  | 'xiaomi'
  | 'deepseek';

export type Row = {
  rank: number;
  lab: string;
  slug: string;
  score: number;
  pm: string;
  modelRank: number;
  spread: string;
  icon: IconKind;
  highlight?: boolean;
};

/** Final ordering (after the climb). */
export const ROWS: Row[] = [
  {rank: 1, lab: 'Anthropic', slug: 'claude-fable-5', score: 1509, pm: '±6', modelRank: 1, spread: '1 ↔ 4', icon: 'anthropic'},
  {rank: 2, lab: 'Alibaba', slug: 'qwen3.8-max', score: 1496, pm: '±10', modelRank: 5, spread: '1 ↔ 17', icon: 'alibaba', highlight: true},
  {rank: 3, lab: 'Meta', slug: 'muse-spark-1.1', score: 1490, pm: '±6', modelRank: 9, spread: '4 ↔ 18', icon: 'meta'},
  {rank: 4, lab: 'Google', slug: 'gemini-3-pro', score: 1486, pm: '±4', modelRank: 11, spread: '5 ↔ 19', icon: 'google'},
  {rank: 5, lab: 'Moonshot', slug: 'kimi-k3-max', score: 1485, pm: '±10', modelRank: 13, spread: '4 ↔ 31', icon: 'moonshot'},
  {rank: 6, lab: 'OpenAI', slug: 'gpt-5.6-sol-xhigh', score: 1483, pm: '±6', modelRank: 15, spread: '5 ↔ 29', icon: 'openai'},
  {rank: 7, lab: 'SpaceXAI', slug: 'grok-4.20-beta1', score: 1474, pm: '±5', modelRank: 25, spread: '13 ↔ 40', icon: 'spacex'},
  {rank: 8, lab: 'Z.ai', slug: 'glm-5.2-max', score: 1469, pm: '±5', modelRank: 33, spread: '18 ↔ 47', icon: 'zai'},
  {rank: 9, lab: 'Baidu', slug: 'ernie-5.1', score: 1468, pm: '±5', modelRank: 38, spread: '19 ↔ 48', icon: 'baidu'},
  {rank: 10, lab: 'Xiaomi', slug: 'mimo-v2.5-pro', score: 1466, pm: '±4', modelRank: 40, spread: '21 ↔ 51', icon: 'xiaomi'},
  {rank: 11, lab: 'DeepSeek', slug: 'deepseek-v4-pro', score: 1458, pm: '±4', modelRank: 49, spread: '39 ↔ 60', icon: 'deepseek'},
];

/** Index (0-based) of each lab BEFORE the climb. */
export const INITIAL_INDEX: Record<string, number> = {
  Anthropic: 0,
  Meta: 1,
  Google: 2,
  Moonshot: 3,
  OpenAI: 4,
  SpaceXAI: 5,
  'Z.ai': 6,
  Baidu: 7,
  Xiaomi: 8,
  Alibaba: 9,
  DeepSeek: 10,
};

/** Alibaba's (fractional) row index over time. */
export const ALIBABA_INDEX_KEYS: Array<[number, number]> = [
  [0.0, 9],
  [1.26, 9],
  [1.5, 6.5],
  [1.78, 5.55],
  [2.02, 3.1],
  [2.26, 2.05],
  [2.6, 1.0],
];

/** Rows that get pushed down by one, in their initial order (top → bottom). */
export const PUSHED = ['Meta', 'Google', 'Moonshot', 'OpenAI', 'SpaceXAI', 'Z.ai', 'Baidu', 'Xiaomi'];
