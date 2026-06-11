import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {IntroScene}   from '../src/IntroScene';
import {OutroScene}   from '../src/OutroScene';
import {TitleScene}   from './TitleScene';
import {ContentScene} from './ContentScene';
import episode from './episode.config';

const FPS = 30;
const INTRO_FRAMES   = 4  * FPS;
const TITLE_FRAMES   = 5  * FPS;
const CONTENT_FRAMES = (episode.contentEndSec - 9) * FPS;
const OUTRO_FRAMES   = 10 * FPS;

export const QnaMainVideo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#064E3B'}}>

    {/* 인트로 (0–4s) */}
    <Sequence from={0} durationInFrames={INTRO_FRAMES}>
      <IntroScene />
      <Audio src={staticFile('long-way.wav')} startFrom={0} volume={0.4} />
    </Sequence>

    {/* 타이틀 (4–9s) */}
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
