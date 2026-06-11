import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import episode from './episode.config';

const DARK    = '#064E3B';
const DARK2   = '#022C22';
const WHITE   = '#FFFFFF';
const GOLD    = '#C9A227';
const EMERALD = '#10B981';
const FONT    = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const fadeIn  = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const opacity  = Math.min(fadeIn, fadeOut);
  const badgeY   = interpolate(frame, [0, 18], [30, 0],  {extrapolateRight: 'clamp'});
  const titleY   = interpolate(frame, [8, 26], [40, 0],  {extrapolateRight: 'clamp'});
  const titleOp  = interpolate(frame, [8, 26], [0,  1],  {extrapolateRight: 'clamp'});
  const lineScale = interpolate(frame, [14, 30], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${DARK2} 0%, ${DARK} 60%, #0A6640 100%)`,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>
      {/* 배경 광택 */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 70% 50%, rgba(16,185,129,0.12) 0%, transparent 60%)`,
      }} />

      {/* Q&A 배지 */}
      <div style={{
        fontFamily: FONT, color: GOLD, fontSize: 44, fontWeight: 700,
        letterSpacing: 8, marginBottom: 28,
        transform: `translateY(${badgeY}px)`, opacity,
      }}>
        Q &amp; A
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
        <span style={{color: EMERALD, fontSize: 52}}>{episode.subtitle}</span>
      </div>

      {/* 하단 바 */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 6,
        background: `linear-gradient(90deg, ${GOLD} 0%, ${EMERALD} 50%, ${GOLD} 100%)`,
        opacity: lineScale,
      }} />
    </AbsoluteFill>
  );
};
