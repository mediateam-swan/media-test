import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const NAVY = '#0C2461';
const NAVY2 = '#061438';
const SKY = '#4A90D9';
const GOLD = '#C9A227';
const WHITE = '#FFFFFF';
const FONT = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

const ap = (frame: number, delay: number) =>
  interpolate(Math.max(0, frame - delay), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
const su = (frame: number, delay: number, dist = 24) =>
  interpolate(Math.max(0, frame - delay), [0, 20], [dist, 0], {extrapolateRight: 'clamp'});

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const fadeIn  = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const masterOpacity = Math.min(fadeIn, fadeOut);

  const lineW = interpolate(frame, [30, 60], [0, 340], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: masterOpacity}}>
      <Audio src={staticFile('long-way.mp3')} />

      {/* Background — 화이트 */}
      <AbsoluteFill style={{backgroundColor: WHITE}} />
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 18% 50%, rgba(12,36,97,0.04) 0%, transparent 60%)`,
      }} />

      {/* ── RIGHT BRANDING (화면 오른쪽 절반) ──────────────────────────── */}
      <div style={{
        position: 'absolute',
        right: 0, top: 0, bottom: 0, width: '50%',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', gap: 28,
        padding: '0 80px',
      }}>
        <div style={{opacity: ap(frame, 8), transform: `translateY(${su(frame, 8)}px)`}}>
          <Img
            src={staticFile('IMG_8952.PNG')}
            style={{width: 520, height: 'auto', objectFit: 'contain'}}
          />
        </div>

        <div style={{opacity: ap(frame, 22), transform: `translateY(${su(frame, 22)}px)`}}>
          <div style={{fontFamily: FONT, color: NAVY, fontSize: 27, lineHeight: 1.8}}>
            다음 영상도 함께해주세요 :)
          </div>
          <div style={{fontFamily: FONT, color: GOLD, fontSize: 30, fontWeight: 700, marginTop: 6}}>
            구독 · 좋아요 · 알림설정 ♥
          </div>
        </div>

        {/* Gold line */}
        <div style={{
          width: lineW, height: 4,
          background: `linear-gradient(90deg, ${GOLD}, ${SKY})`,
          borderRadius: 2, marginTop: 4,
        }} />

        <div style={{
          opacity: ap(frame, 50),
          fontFamily: FONT,
          color: 'rgba(12,36,97,0.5)',
          fontSize: 19,
          lineHeight: 1.7,
        }}>
          © 사단법인 8체질의학회<br />The Society of Eight Constitutional Medicine
        </div>
      </div>

      {/* ── LEFT HALF: 완전 빈 공간 (YouTube 엔드카드 영역) ───────────── */}

      {/* Bottom bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 6,
        background: `linear-gradient(90deg, ${GOLD} 0%, ${SKY} 50%, ${GOLD} 100%)`,
        opacity: ap(frame, 60),
      }} />
    </AbsoluteFill>
  );
};
