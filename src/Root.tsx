import React from 'react';
import {Composition} from 'remotion';
import {MainVideo} from './MainVideo';
import episode from '../config/episode.config';

const FPS = 30;
// 전체 길이 = contentEndSec + 아웃트로 10s
const TOTAL_FRAMES = (episode.contentEndSec + 10) * FPS;

export const Root: React.FC = () => (
  <Composition
    id="MainVideo"
    component={MainVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
