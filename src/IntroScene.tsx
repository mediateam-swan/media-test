import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const NAVY = '#0C2461';
const BG   = '#F8FAFF';
const FONT = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Background circle — quicker for 4s clip
  const bgCircle = spring({frame, fps, config: {damping: 80, stiffness: 40}, from: 0, to: 1});

  // Logo entrance
  const logoScale   = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 55, stiffness: 45}, from: 0.82, to: 1});
  const logoOpacity = interpolate(frame, [6, 28], [0, 1], {extrapolateRight: 'clamp'});

  // Tagline
  const taglineOpacity = interpolate(frame, [35, 55], [0, 1], {extrapolateRight: 'clamp'});
  const taglineY       = interpolate(frame, [35, 55], [18, 0], {extrapolateRight: 'clamp'});

  // Exit fade
  const exitOpacity = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const masterOpacity = exitOpacity;

  return (
    <AbsoluteFill style={{backgroundColor: BG, overflow: 'hidden', opacity: masterOpacity}}>
      {/* Decorative circle */}
      <div style={{
        position: 'absolute',
        width: 820, height: 820, borderRadius: '50%',
        backgroundColor: NAVY,
        opacity: 0.06 * bgCircle,
        top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${bgCircle})`,
      }} />
      <div style={{
        position: 'absolute',
        width: 580, height: 580, borderRadius: '50%',
        border: `4px solid ${NAVY}`,
        opacity: 0.07 * bgCircle,
        top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${bgCircle})`,
      }} />

      {/* IMG_8950 — 정중앙 배경 마크, 원과 함께 확대, 반투명 */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${bgCircle})`,
        opacity: 0.13 * bgCircle,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <Img
          src={staticFile('IMG_8950.PNG')}
          style={{width: 500, height: 500, objectFit: 'contain'}}
        />
      </div>

      {/* Top / bottom accent bars */}
      {[0, 1].map(i => (
        <div key={i} style={{
          position: 'absolute',
          [i === 0 ? 'top' : 'bottom']: 0,
          left: 0, right: 0, height: 8,
          backgroundColor: NAVY,
          opacity: interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'}),
        }} />
      ))}

      {/* Logo — IMG_8952 */}
      <AbsoluteFill style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 36,
      }}>
        <div style={{opacity: logoOpacity, transform: `scale(${logoScale})`}}>
          <Img
            src={staticFile('IMG_8952.PNG')}
            style={{width: 820, height: 'auto', objectFit: 'contain'}}
          />
        </div>

        {/* Tagline */}
        <div style={{
          opacity: taglineOpacity * masterOpacity,
          transform: `translateY(${taglineY}px)`,
          fontFamily: FONT,
          color: NAVY,
          fontSize: 30,
          fontWeight: 300,
          letterSpacing: 8,
        }}>
          8 C O N S T I T U T I O N &nbsp; M E D I C I N E
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
