import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {IntroScene}   from './IntroScene';
import {TitleScene}   from './TitleScene';
import {ContentScene} from './ContentScene';
import {OutroScene}   from './OutroScene';
import episode from '../config/episode.config';

const FPS = 30;
const INTRO_FRAMES   = 4  * FPS;                            // 0–4s   인트로
const TITLE_FRAMES   = 5  * FPS;                            // 4–9s   타이틀
const CONTENT_FRAMES = (episode.contentEndSec - 9) * FPS;  // 9s–끝  콘텐츠
const OUTRO_FRAMES   = 10 * FPS;                            // +10s   아웃트로

export const MainVideo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#0C2461'}}>

    {/* 인트로 (0–7s) */}
    <Sequence from={0} durationInFrames={INTRO_FRAMES}>
      <IntroScene />
      <Audio src={staticFile('long-way.wav')} startFrom={0} volume={0.4} />
    </Sequence>

    {/* 타이틀 (7–9s) */}
    <Sequence from={INTRO_FRAMES} durationInFrames={TITLE_FRAMES}>
      <TitleScene />
    </Sequence>

    {/* 콘텐츠 + 나레이션 (9s–contentEndSec) */}
    <Sequence from={INTRO_FRAMES + TITLE_FRAMES} durationInFrames={CONTENT_FRAMES}>
      <ContentScene />
      <Audio src={staticFile(episode.narrationFile)} startFrom={0} />
    </Sequence>

    {/* 아웃트로 (+10s) */}
    <Sequence from={INTRO_FRAMES + TITLE_FRAMES + CONTENT_FRAMES} durationInFrames={OUTRO_FRAMES}>
      <OutroScene />
    </Sequence>

  </AbsoluteFill>
);
