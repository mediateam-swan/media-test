import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import episode from '../config/episode.config';

const NAVY  = '#0C2461';
const NAVY2 = '#0A1D4E';
const WHITE = '#FFFFFF';
const GOLD  = '#C9A227';
const SKY   = '#4A90D9';
const FONT  = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const fadeIn  = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const opacity   = Math.min(fadeIn, fadeOut);
  const episodeY  = interpolate(frame, [0, 18], [30, 0],  {extrapolateRight: 'clamp'});
  const titleY    = interpolate(frame, [8,  26], [40, 0],  {extrapolateRight: 'clamp'});
  const titleOp   = interpolate(frame, [8,  26], [0,  1],  {extrapolateRight: 'clamp'});
  const lineScale = interpolate(frame, [14, 30], [0,  1],  {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${NAVY2} 0%, ${NAVY} 60%, #1A3E8A 100%)`,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>
      {/* 배경 광택 */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 70% 50%, rgba(74,144,217,0.12) 0%, transparent 60%)`,
      }} />

      {/* 강 번호 */}
      <div style={{
        fontFamily: FONT, color: GOLD, fontSize: 44, fontWeight: 700,
        letterSpacing: 6, marginBottom: 28,
        transform: `translateY(${episodeY}px)`, opacity,
      }}>
        제 {episode.number} 강
      </div>

      {/* 구분선 */}
      <div style={{
        width: 160 * lineScale, height: 3,
        backgroundColor: GOLD, marginBottom: 36, borderRadius: 2,
      }} />

      {/* 메인 제목 */}
      <div style={{
        fontFamily: FONT, color: WHITE,
        fontSize: 68, fontWeight: 800,
        textAlign: 'center', lineHeight: 1.45, maxWidth: 1300,
        transform: `translateY(${titleY}px)`,
        opacity: Math.min(titleOp, fadeOut),
        textShadow: '0 2px 20px rgba(0,0,0,0.3)',
      }}>
        {episode.title}
        <br />
        <span style={{color: SKY, fontSize: 60}}>{episode.subtitle}</span>
      </div>

      {/* 하단 바 */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 6,
        background: `linear-gradient(90deg, ${GOLD} 0%, ${SKY} 50%, ${GOLD} 100%)`,
        opacity: lineScale,
      }} />
    </AbsoluteFill>
  );
};
