import React from 'react';
import {Composition} from 'remotion';
import {MainVideo} from './MainVideo';
import {QnaMainVideo} from '../qna/MainVideo';
import episode from '../config/episode.config';
import qnaEpisode from '../qna/episode.config';

const FPS = 30;

export const Root: React.FC = () => (
  <>
    <Composition
      id="MainVideo"
      component={MainVideo}
      durationInFrames={(episode.contentEndSec + 10) * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="QnaVideo"
      component={QnaMainVideo}
      durationInFrames={(qnaEpisode.contentEndSec + 10) * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
