import React from 'react';
import {
  AbsoluteFill, Img, Series, staticFile,
  interpolate, useCurrentFrame, useVideoConfig,
} from 'remotion';
import episode from '../config/episode.config';
import type {Slide, SlideElement} from './types';

const FPS   = 30;
const NAVY  = '#0C2461';
const NAVY2 = '#0A1D4E';
const WHITE = '#FFFFFF';
const BG_LIGHT = '#F0F4FC';   // 밝은 배경 (순백보다 부드러운 네이비 계열 연청)
const GOLD  = '#C9A227';
const SKY   = '#4A90D9';
const RED   = '#E53E3E';
const FONT  = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

function resolveColor(color?: string, onDark = true): string {
  switch (color) {
    case 'gold':  return GOLD;
    case 'sky':   return SKY;
    case 'red':   return RED;
    case 'white': return WHITE;
    case 'navy':  return NAVY;
    default:      return onDark ? WHITE : NAVY;
  }
}

// ── 요소 렌더러 ─────────────────────────────────────────────────────────────
// null을 반환하지 않고 항상 DOM에 존재 → 레이아웃 고정, 투명도만 변화

const El: React.FC<{el: SlideElement; frame: number; onDark: boolean}> = ({el, frame, onDark}) => {
  const sf = Math.round(el.sec * FPS);
  const f  = frame - sf;

  // f < 0 이면 완전 투명, 공간은 유지
  const op = f < 0 ? 0 : interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const c  = resolveColor(el.color, onDark);
  const ta = el.align ?? 'center';

  const base: React.CSSProperties = {
    opacity: op,
    fontFamily: FONT,
    width: '100%',
    maxWidth: 1440,
    textAlign: ta,
    transition: 'none',
  };

  // ── 콘텐츠 글자 크기 규칙 (인트로·아웃트로 미적용) ──────────────────
  // title·highlight : 44pt  /  그 외 모든 요소 : 24pt 이상

  switch (el.type) {

    case 'title':
      return (
        <div style={{
          ...base, fontSize: 82, fontWeight: 800,
          color: c, lineHeight: 1.4, whiteSpace: 'pre-line',
          textShadow: onDark ? '0 2px 16px rgba(0,0,0,0.25)' : 'none',
        }}>{el.text}</div>
      );

    case 'subtitle':
      return (
        <div style={{
          ...base, fontSize: 58, fontWeight: 600,
          color: c, lineHeight: 1.5, whiteSpace: 'pre-line',
        }}>{el.text}</div>
      );

    case 'body':
      return (
        <div style={{
          ...base, fontSize: 48, fontWeight: 400, lineHeight: 1.85,
          whiteSpace: 'pre-line',
          color: onDark ? 'rgba(255,255,255,0.88)' : 'rgba(12,36,97,0.80)',
        }}>{el.text}</div>
      );

    case 'highlight':
      return (
        <div style={{
          ...base, fontSize: 60, fontWeight: 700,
          color: el.color ? c : GOLD,
          lineHeight: 1.55, whiteSpace: 'pre-line',
        }}>{el.text}</div>
      );

    case 'badge':
      return (
        <div style={{
          ...base, display: 'flex',
          justifyContent: ta === 'right' ? 'flex-end' : ta === 'left' ? 'flex-start' : 'center',
        }}>
          <span style={{
            display: 'inline-block', fontFamily: FONT,
            backgroundColor: c,
            color: c === GOLD ? NAVY : WHITE,
            fontSize: 36, fontWeight: 700, letterSpacing: 2,
            padding: '8px 32px', borderRadius: 100,
          }}>{el.text}</span>
        </div>
      );

    case 'box':
      return (
        <div style={{
          ...base,
          border: `2.5px solid ${c}`,
          borderRadius: 14,
          padding: '22px 48px',
          backgroundColor: `${c}18`,
          // 밝은 배경에서는 텍스트를 네이비로, 어두운 배경에서는 강조색으로
          color: onDark ? c : NAVY,
          fontSize: 46, fontWeight: 600,
          lineHeight: 1.75, whiteSpace: 'pre-line',
        }}>{el.text}</div>
      );

    case 'divider':
      return (
        <div style={{
          ...base, display: 'flex',
          justifyContent: ta === 'right' ? 'flex-end' : ta === 'left' ? 'flex-start' : 'center',
        }}>
          <div style={{width: 160, height: 3, backgroundColor: GOLD, borderRadius: 2}} />
        </div>
      );

    default:
      return null;
  }
};

// ── 슬라이드 렌더러 ──────────────────────────────────────────────────────────

const SlideView: React.FC<{slide: Slide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const fadeIn  = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  const isNavy = (slide.bg ?? 'white') === 'navy';

  return (
    <AbsoluteFill style={{
      background: isNavy
        ? `linear-gradient(135deg, ${NAVY2} 0%, ${NAVY} 60%, #1A3E8A 100%)`
        : BG_LIGHT,
      opacity,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 160px',
      gap: 28,
    }}>
      {isNavy && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 70% 50%, rgba(74,144,217,0.10) 0%, transparent 60%)',
        }} />
      )}

      {slide.elements.map((el, i) => (
        <El key={i} el={el} frame={frame} onDark={isNavy} />
      ))}

      {/* 학회 로고 — 우측 하단 */}
      <Img
        src={staticFile('IMG_8951.PNG')}
        style={{
          position: 'absolute',
          bottom: 28, right: 36,
          width: 130,
          opacity: isNavy ? 0.78 : 0.55,
        }}
      />

      {/* 하단 금-하늘 그라디언트 바 */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0, height: 5,
        background: `linear-gradient(90deg, ${GOLD} 0%, ${SKY} 50%, ${GOLD} 100%)`,
        opacity: interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'}),
      }} />
    </AbsoluteFill>
  );
};

// ── ContentScene ─────────────────────────────────────────────────────────────

export const ContentScene: React.FC = () => (
  <AbsoluteFill>
    <Series>
      {episode.slides.map((slide, i) => (
        <Series.Sequence key={i} durationInFrames={slide.durationSec * FPS}>
          <SlideView slide={slide} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
