import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Page} from './Page';
import {CAM_KEYS, CamKey} from './camera';
import {PAGE_H} from './theme';
import {curve} from './utils';

const NUM_KEYS = ['s', 'rz', 'rx', 'ry', 'fx', 'fy', 'sx', 'sy', 'blur'] as const;

const camAt = (t: number): CamKey => {
  const pick = (k: (typeof NUM_KEYS)[number]) => curve(CAM_KEYS.map((c) => [c.t, c[k]] as [number, number]), t);
  return {
    t,
    s: pick('s'),
    rz: pick('rz'),
    rx: pick('rx'),
    ry: pick('ry'),
    fx: pick('fx'),
    fy: pick('fy'),
    sx: pick('sx'),
    sy: pick('sy'),
    blur: pick('blur'),
  };
};

/** White glare that drifts over the monitor (gives the soft "shot screen" feel). */
const GLARE_KEYS: Array<[number, number]> = [
  [0.0, 0.5],
  [0.4, 0.26],
  [1.0, 0.16],
  [2.0, 0.06],
  [3.0, 0.04],
  [4.2, 0.04],
  [5.2, 0.08],
  [5.9, 0.14],
  [6.6, 0.1],
  [7.3, 0.04],
  [8.0, 0.02],
];

export const RankingClimbMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  const cam = camAt(t);

  const opacity = Math.min(1, Math.max(0, (t - 0.03) / 0.12));
  const glare = curve(GLARE_KEYS, t);

  const sceneTransform = `translate(${cam.sx}px, ${cam.sy}px) scale(${cam.s}) rotateZ(${cam.rz}deg) rotateX(${cam.rx}deg) rotateY(${cam.ry}deg) translate(${-cam.fx}px, ${-cam.fy}px)`;

  return (
    <AbsoluteFill style={{background: '#dcd8d0', overflow: 'hidden'}}>
      {/* backdrop: soft studio wall + light pool */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(120% 80% at 50% 22%, #efebe4 0%, #e3dfd7 38%, #d3cfc6 72%, #c3bfb6 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(55% 42% at 46% 36%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)',
          opacity: 0.7,
        }}
      />
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(190,186,178,0.35) 0%, rgba(222,218,210,0) 26%, rgba(190,186,178,0.45) 100%)',
        }}
      />

      {/* the page, on a tilted plane */}
      <AbsoluteFill style={{perspective: 2000, perspectiveOrigin: '50% 46%'}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1080,
            height: PAGE_H,
            transformOrigin: '0 0',
            transform: sceneTransform,
            opacity,
          }}
        >
          <div style={{filter: `blur(${cam.blur.toFixed(2)}px)`, width: 1080, height: PAGE_H}}>
            <Page />
          </div>
        </div>
      </AbsoluteFill>

      {/* glare / haze over everything */}
      <AbsoluteFill style={{background: '#fffdf9', opacity: glare * 0.6, pointerEvents: 'none'}} />
      <AbsoluteFill
        style={{
          background: 'linear-gradient(125deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 28%, rgba(255,255,255,0) 52%)',
          opacity: 0.3 + 0.25 * glare,
          mixBlendMode: 'screen',
        }}
      />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 190px 30px rgba(120,112,100,0.35)'}} />

      {/* grain */}
      <AbsoluteFill style={{opacity: 0.07, mixBlendMode: 'multiply'}}>
        <img src={staticFile('grain.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      {frame >= durationInFrames - 1 ? null : null}
    </AbsoluteFill>
  );
};
