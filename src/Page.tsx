import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ALIBABA_INDEX_KEYS, INITIAL_INDEX, ROWS, Row} from './data';
import {C, PAGE_H, PAGE_W, ROW_H, SANS, SERIF, TABLE_TOP} from './theme';
import {curve} from './utils';
import {LabIcon} from './icons';

const SortGlyph: React.FC<{size?: number}> = ({size = 11}) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 10 12" style={{marginLeft: 5, opacity: 0.75}}>
    <path d="M5 1 8.5 5H1.5z" fill="#242220" />
    <path d="M5 11 1.5 7h7z" fill="#242220" />
  </svg>
);

const InfoGlyph: React.FC<{size?: number}> = ({size = 13}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{marginLeft: 4, opacity: 0.7}}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="#2a2826" strokeWidth="2" />
    <rect x="10.8" y="10.5" width="2.4" height="7" rx="1" fill="#2a2826" />
    <circle cx="12" cy="7.4" r="1.4" fill="#2a2826" />
  </svg>
);

const RowCtx = () => null;

type RowPos = {row: Row; index: number; y: number; pop: number};

export const Page: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const alibaba = ROWS.find((r) => r.highlight)!;
  const aIdx = Math.max(1, curve(ALIBABA_INDEX_KEYS, t));
  const aIdxNext = Math.max(1, curve(ALIBABA_INDEX_KEYS, t + 0.04));
  const speed = Math.abs(aIdxNext - aIdx) / 0.04;

  // pass time for each pushed row (first t where aIdx <= k)
  const passTime = (k: number): number => {
    let lo = 0;
    let hi = 3.2;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (Math.max(1, curve(ALIBABA_INDEX_KEYS, mid)) > k + 0.45) lo = mid;
      else hi = mid;
    }
    return hi;
  };

  const positions: RowPos[] = ROWS.map((row) => {
    if (row.highlight) {
      return {row, index: aIdx, y: TABLE_TOP + aIdx * ROW_H, pop: 0};
    }
    const k = INITIAL_INDEX[row.lab];
    if (k === 0 || k === 10) {
      return {row, index: k, y: TABLE_TOP + k * ROW_H, pop: 0};
    }
    const pass = passTime(k);
    const p = spring({
      frame: frame - pass * fps,
      fps,
      config: {damping: 14, stiffness: 70, mass: 0.75},
      durationInFrames: 70,
    });
    return {row, index: k + p, y: TABLE_TOP + (k + p) * ROW_H, pop: p};
  });

  // highlight settles with a tiny bounce when arriving
  const arrived = spring({
    frame: frame - 2.78 * fps,
    fps,
    config: {damping: 11, stiffness: 120, mass: 0.7},
    durationInFrames: 45,
  });
  const settleSquash = t > 2.7 ? 1 + 0.012 * (1 - arrived) * Math.cos(arrived * Math.PI * 2) : 1;

  const glow = Math.min(1, 0.35 + speed * 0.9);

  return (
    <div
      style={{
        position: 'relative',
        width: PAGE_W,
        height: PAGE_H,
        background: C.page,
        overflow: 'hidden',
        fontFamily: SANS,
        color: C.ink,
      }}
    >
      {/* ---------------- top nav ---------------- */}
      <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: 44, borderBottom: `1px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: 20, top: 13, display: 'flex', alignItems: 'center', gap: 9, fontSize: 14.5, fontWeight: 400, letterSpacing: 0.1}}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1b1a19" strokeWidth="1.9">
          <path d="M9 3.5A2.5 2.5 0 1 0 9 8.5H6.5A2.5 2.5 0 1 0 9 11" />
          <path d="M15 3.5a2.5 2.5 0 1 1 0 5h2.5a2.5 2.5 0 1 1 0 2.5" />
          <path d="M9 15v2.5a2.5 2.5 0 1 1-2.5 0" />
          <path d="M15 15v2.5a2.5 2.5 0 1 0 2.5 0" />
        </svg>
        <span>Overview</span>
      </div>

      {[
        {label: 'Agent', left: 322, chip: false, caret: false},
        {label: 'Chat', left: 408, chip: true, caret: true},
        {label: 'Code', left: 508, chip: false, caret: true},
        {label: 'Image', left: 578, chip: false, caret: true},
        {label: 'Video', left: 652, chip: false, caret: true},
      ].map((tab) => (
        <div
          key={tab.label}
          style={{
            position: 'absolute',
            left: tab.left,
            top: 6,
            height: 32,
            padding: tab.chip ? '0 13px' : '0 2px',
            borderRadius: 7,
            background: tab.chip ? '#eeeae4' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 14.5,
            color: C.ink,
          }}
        >
          {tab.label}
          {tab.caret ? (
            <svg width="9" height="9" viewBox="0 0 10 10" style={{opacity: 0.8}}>
              <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="#1b1a19" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : null}
        </div>
      ))}

      <div
        style={{
          position: 'absolute',
          right: 12,
          top: 5,
          height: 34,
          padding: '0 16px',
          borderRadius: 7,
          background: '#1e1c1b',
          color: '#f5f2ef',
          fontSize: 14,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        Start Voting
      </div>

      {/* ---------------- title ---------------- */}
      <div style={{position: 'absolute', left: 8, top: 55, fontSize: 40, lineHeight: '40px', fontFamily: SERIF, fontWeight: 700, letterSpacing: -0.6}}>
        Text Arena
      </div>
      <div
        style={{
          position: 'absolute',
          left: 154,
          top: 60,
          height: 30,
          padding: '0 11px',
          borderRadius: 7,
          background: C.chip,
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path d="M7 4h10v3a5 5 0 0 1-10 0z" fill="#e6b64a" stroke="#8c6a16" strokeWidth="1" />
          <path d="M7 5H4v2c0 2 1.5 3 3 3M17 5h3v2c0 2-1.5 3-3 3" fill="none" stroke="#8c6a16" strokeWidth="1.4" />
          <path d="M11 12h2v4h-2z" fill="#8c6a16" />
          <path d="M8 19h8" stroke="#8c6a16" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Overall
      </div>

      <div style={{position: 'absolute', left: 8, top: 116, fontSize: 13.4, color: '#3e3c3a', letterSpacing: 0.05}}>
        View overall rankings across various AI models in text-to-text tasks across math, coding, creative writing, and other open-ended domains.
      </div>

      <div style={{position: 'absolute', left: 8, top: 146, display: 'flex', alignItems: 'center', gap: 26, fontSize: 11.6, color: '#4b4947'}}>
        <span style={{display: 'flex', alignItems: 'center', gap: 6}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#55524f" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          Aug 1, 2026
        </span>
        <span style={{display: 'flex', alignItems: 'center', gap: 6}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#55524f" strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M8 9h8M8 13h5" />
          </svg>
          7,571,037 votes
        </span>
        <span style={{display: 'flex', alignItems: 'center', gap: 6}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#55524f" strokeWidth="2" strokeLinecap="round">
            <path d="M12 4l7 14H5z" />
          </svg>
          27 labs
        </span>
        <span style={{display: 'flex', alignItems: 'center', gap: 6}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#55524f" strokeWidth="2" strokeLinejoin="round">
            <path d="M13 3 6 13h5l-1 8 8-11h-5z" />
          </svg>
          1 AutoEval
        </span>
      </div>

      <div style={{position: 'absolute', left: 0, top: 180, width: PAGE_W, height: 1, background: C.line}} />

      {/* ---------------- filter row ---------------- */}
      <div style={{position: 'absolute', left: 20, top: 236, display: 'flex', alignItems: 'center', gap: 9, fontSize: 13, color: '#2b2927'}}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1b1a19" strokeWidth="1.9">
          <path d="M9 3.5A2.5 2.5 0 1 0 9 8.5H6.5A2.5 2.5 0 1 0 9 11" />
          <path d="M15 3.5a2.5 2.5 0 1 1 0 5h2.5a2.5 2.5 0 1 1 0 2.5" />
          <path d="M9 15v2.5a2.5 2.5 0 1 1-2.5 0" />
          <path d="M15 15v2.5a2.5 2.5 0 1 0 2.5 0" />
        </svg>
        Show Filters
      </div>

      <div style={{position: 'absolute', right: 16, top: 231, display: 'flex', alignItems: 'center', gap: 10, fontSize: 13}}>
        <span>Models</span>
        <span style={{background: C.chip, borderRadius: 6, padding: '5px 12px', fontWeight: 700}}>Labs</span>
        <span style={{color: '#d6d2ce'}}>|</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1b1a19" strokeWidth="2">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" strokeLinecap="round" />
        </svg>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#1b1a19">
          <rect x="3" y="4" width="8" height="7" rx="1" />
          <rect x="13" y="4" width="8" height="7" rx="1" />
          <rect x="3" y="13" width="8" height="7" rx="1" />
          <rect x="13" y="13" width="8" height="7" rx="1" />
        </svg>
      </div>

      {/* ---------------- table header ---------------- */}
      <div style={{position: 'absolute', left: 0, top: 267, width: PAGE_W, height: 78, borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, background: '#f8f6f5'}} />
      <div style={{position: 'absolute', left: 0, top: 267, width: 1, height: PAGE_H - 267, background: C.line}} />
      <div style={{position: 'absolute', left: 166, top: 267, width: 1, height: PAGE_H - 267, background: C.line}} />
      <div style={{position: 'absolute', left: PAGE_W - 1, top: 267, width: 1, height: PAGE_H - 267, background: C.line}} />

      {[
        {label: 'Lab Rank', left: 47, sort: true},
        {label: 'Lab', left: 214, sort: true},
        {label: 'Model Score', left: 561, sort: true, info: true},
        {label: 'Model Rank', left: 768, sort: true},
        {label: 'Rank Spread', left: 940, sort: false, info: true},
      ].map((h) => (
        <div
          key={h.label}
          style={{
            position: 'absolute',
            left: h.left,
            top: 291,
            height: 24,
            display: 'flex',
            alignItems: 'center',
            fontSize: 15.5,
            fontWeight: 700,
            color: '#1b1a19',
            letterSpacing: -0.1,
          }}
        >
          {h.label}
          {h.info ? <InfoGlyph size={13} /> : null}
          {h.sort ? <SortGlyph /> : null}
        </div>
      ))}

      {/* ---------------- rows ---------------- */}
      {positions
        .slice()
        .sort((a, b) => (a.row.highlight ? 1 : 0) - (b.row.highlight ? 1 : 0))
        .map(({row, index, y, pop}) => {
          const isHL = Boolean(row.highlight);
          const rankLabel = isHL ? Math.max(1, Math.min(11, Math.round(index) + 1)) : Math.min(11, Math.round(index) + 1);
          const moving = isHL ? speed : 0;
          const base: React.CSSProperties = {
            position: 'absolute',
            left: 0,
            top: 0,
            width: PAGE_W,
            height: ROW_H,
            transform: `translateY(${y}px)`,
            borderBottom: `1px solid ${C.line2}`,
            background: '#fbfaf9',
            zIndex: isHL ? 6 : 1,
          };
          const rowBody = (
            <>
              <div style={{position: 'absolute', left: 0, top: 0, width: 166, height: ROW_H, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21, fontWeight: 700}}>
                {rankLabel}
              </div>
              <div style={{position: 'absolute', left: 186, top: 26, width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <LabIcon kind={row.icon} size={20} />
              </div>
              <div style={{position: 'absolute', left: 214, top: 12, fontSize: 25, fontWeight: 600, letterSpacing: -0.2}}>{row.lab}</div>
              <div style={{position: 'absolute', left: 214, top: 43, fontSize: 12.8, color: '#57544f'}}>{row.slug}</div>
              <div style={{position: 'absolute', left: 561, top: 20, display: 'flex', alignItems: 'baseline', fontSize: 21, fontWeight: isHL ? 700 : 500}}>
                {row.score}
                <span style={{fontSize: 11.5, marginLeft: 7, fontWeight: 400, color: '#4d4a47'}}>{row.pm}</span>
                {isHL ? <InfoGlyph size={13} /> : null}
              </div>
              {isHL ? (
                <div
                  style={{
                    position: 'absolute',
                    left: 561,
                    top: 50,
                    width: 142,
                    height: 4.5,
                    borderRadius: 4,
                    background: C.green,
                    opacity: 0.95,
                    transform: `scaleX(${0.55 + 0.45 * Math.min(1, Math.max(0, (t - 1.6) / 1.2))})`,
                    transformOrigin: '0 50%',
                  }}
                />
              ) : null}
              <div style={{position: 'absolute', left: 772, top: 20, width: 150, textAlign: 'center', fontSize: 17, fontWeight: 400}}>{row.modelRank}</div>
              <div style={{position: 'absolute', left: 940, top: 22, width: 136, textAlign: 'center', fontSize: 15}}>{row.spread}</div>
            </>
          );

          if (isHL) {
            return (
              <div
                key={row.lab}
                style={{
                  ...base,
                  left: 0,
                  width: PAGE_W,
                  background: 'linear-gradient(180deg, #f0faf4 0%, #e4f5eb 100%)',
                  borderRadius: 8,
                  borderBottom: 'none',
                  borderLeft: `3px solid ${C.greenEdge}`,
                  boxShadow: `0 ${8 + 8 * glow}px ${18 + 14 * glow}px rgba(46, 150, 96, ${0.14 + 0.1 * glow}), 0 0 0 1px rgba(255,255,255,0.55) inset`,
                  transform: `translateY(${y}px) scale(${settleSquash})`,
                  transformOrigin: '50% 50%',
                }}
              >
                <div style={{position: 'absolute', left: -14, top: 0, width: PAGE_W, height: ROW_H}}>{rowBody}</div>
              </div>
            );
          }

          return (
            <div
              key={row.lab}
              style={{
                ...base,
                opacity: pop > 0 && pop < 1 ? 1 : 1,
              }}
            >
              {rowBody}
            </div>
          );
        })}
    </div>
  );
};
