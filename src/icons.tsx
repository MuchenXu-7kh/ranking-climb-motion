import React from 'react';

type P = {size?: number};

const A = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M4 20 12 4l8 16" fill="none" stroke="#1b1a19" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 20 8 8" stroke="#1b1a19" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Alibaba = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <g fill="#2f6bff">
      <rect x="10.4" y="2.5" width="3.2" height="3.2" rx="1.6" />
      <rect x="10.4" y="18.3" width="3.2" height="3.2" rx="1.6" />
      <rect x="2.5" y="10.4" width="3.2" height="3.2" rx="1.6" />
      <rect x="18.3" y="10.4" width="3.2" height="3.2" rx="1.6" />
      <rect x="5.8" y="5.8" width="3.4" height="3.4" rx="1.7" />
      <rect x="14.8" y="5.8" width="3.4" height="3.4" rx="1.7" />
      <rect x="5.8" y="14.8" width="3.4" height="3.4" rx="1.7" />
      <rect x="14.8" y="14.8" width="3.4" height="3.4" rx="1.7" />
    </g>
  </svg>
);

const Meta = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M3.5 14.8c0-4.6 2.2-8 4.8-8 2.2 0 3.6 2 4.9 4.6 1.4 2.8 2.6 4.6 4.6 4.6 1.9 0 3-1.6 3-4.2 0-3.4-1.3-5.6-3.5-5.6-1.7 0-2.9 1.3-4 3.2" fill="none" stroke="#1877f2" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const Google = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <text x="12" y="18" textAnchor="middle" fontSize="19" fontWeight="700" fill="#2f6bff" fontFamily="Inter, sans-serif">G</text>
  </svg>
);

const K = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <text x="12" y="19" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1b1a19" fontFamily="Inter, sans-serif">K</text>
  </svg>
);

const OpenAI = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="8.4" fill="none" stroke="#1b1a19" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" fill="#1b1a19" />
  </svg>
);

const SpaceX = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M5 19 19 5" stroke="#1b1a19" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M5 5l4 5M15 14l4 5" stroke="#1b1a19" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const Zai = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <text x="12" y="19" textAnchor="middle" fontSize="21" fontWeight="700" fill="#1b1a19" fontFamily="Inter, sans-serif">Z</text>
  </svg>
);

const Baidu = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 3.5 20.5 12 12 20.5 3.5 12z" fill="none" stroke="#3d7cf4" strokeWidth="2.2" />
  </svg>
);

const Xiaomi = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1b1a19" fontFamily="Inter, sans-serif">mi</text>
  </svg>
);

const DeepSeek = ({size = 18}: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M4 12.5c1.5-4 5.4-6.4 9.4-5.4 2.6.7 4.4 2.6 5.6 4.9-1.6.3-2.8 1.3-3.6 2.7-1.4-.9-3-1.3-4.6-1-2.3.5-4.1 2.2-4.7 4.3" fill="#3f7bf6" />
    <circle cx="14.6" cy="9.8" r="1" fill="#eaf2ff" />
  </svg>
);

const MAP: Record<string, React.FC<P>> = {
  anthropic: A,
  alibaba: Alibaba,
  meta: Meta,
  google: Google,
  moonshot: K,
  openai: OpenAI,
  spacex: SpaceX,
  zai: Zai,
  baidu: Baidu,
  xiaomi: Xiaomi,
  deepseek: DeepSeek,
};

export const LabIcon: React.FC<{kind: string; size?: number}> = ({kind, size = 18}) => {
  const Cmp = MAP[kind] ?? A;
  return <Cmp size={size} />;
};
