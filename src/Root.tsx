import React from 'react';
import {Composition} from 'remotion';
import {RankingClimbMotion} from './RankingClimbMotion';
import {DURATION, FPS, HEIGHT, WIDTH} from './theme';
import './fonts';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="RankingClimbMotion"
    component={RankingClimbMotion}
    durationInFrames={DURATION}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
