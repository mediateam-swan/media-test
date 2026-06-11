import React from 'react';
import {
  AbsoluteFill, Img, Series, staticFile,
  interpolate, spring, useCurrentFrame, useVideoConfig,
} from 'remotion';
import episode from './episode.config';
import type {
  QnaSlide, DefaultSlide, QnaSlideElement,
  CuriosityIntroSlide, QaOpeningSlide, MythBubblesSlide,
  SectionHeaderSlide, OrganChartStaticSlide,
  AnalogyFlipSlide, CaseStudySlide, OrganOverloadWithFoodSlide,
  KumeumConstitutionSlide, ToyangConstitutionSlide, SummaryCardsSlide,
} from './types';

const FPS      = 30;
const DARK     = '#064E3B';
const DARK2    = '#022C22';
const EMERALD  = '#34D399';   // 소프트 에메랄드 (기존 #10B981보다 부드러움)
const TEAL     = '#0D9488';
const GOLD     = '#C9A227';
const RED      = '#E53E3E';
const BG_LIGHT = '#F0FDF4';
const WHITE    = '#FFFFFF';
const FONT     = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

function resolveColor(color?: string, onDark = true): string {
  switch (color) {
    case 'gold':    return GOLD;
    case 'emerald': return EMERALD;
    case 'red':     return RED;
    case 'white':   return WHITE;
    case 'dark':    return DARK;
    default:        return onDark ? WHITE : DARK;
  }
}

const useSlideFade = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeIn  = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
};

// ── 하단 공통 장식 ──────────────────────────────────────────────────────────────
const SlideDecorations: React.FC<{isDark: boolean}> = ({isDark}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Img
        src={staticFile('IMG_8951.PNG')}
        style={{position: 'absolute', bottom: 28, right: 36, width: 130, opacity: isDark ? 0.78 : 0.55}}
      />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 5,
        background: `linear-gradient(90deg, ${GOLD} 0%, ${EMERALD} 50%, ${GOLD} 100%)`,
        opacity: interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'}),
      }} />
    </>
  );
};

// ── 공통 요소 렌더러 ─────────────────────────────────────────────────────────────
const El: React.FC<{el: QnaSlideElement; frame: number; onDark: boolean}> = ({el, frame, onDark}) => {
  const sf = Math.round(el.sec * FPS);
  const f  = frame - sf;
  const op = f < 0 ? 0 : interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const c  = resolveColor(el.color, onDark);
  const ta = el.align ?? 'center';
  const base: React.CSSProperties = {opacity: op, fontFamily: FONT, width: '100%', maxWidth: 1440, textAlign: ta};
  switch (el.type) {
    case 'title':
      return <div style={{...base, fontSize: 82, fontWeight: 800, color: c, lineHeight: 1.4, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'body':
      return <div style={{...base, fontSize: 46, fontWeight: 400, lineHeight: 1.85, whiteSpace: 'pre-line', color: onDark ? 'rgba(255,255,255,0.88)' : 'rgba(6,78,59,0.80)'}}>{el.text}</div>;
    case 'highlight':
      return <div style={{...base, fontSize: 60, fontWeight: 700, color: el.color ? c : (onDark ? WHITE : DARK), lineHeight: 1.55, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'badge':
      return (
        <div style={{...base, display: 'flex', justifyContent: ta === 'right' ? 'flex-end' : ta === 'left' ? 'flex-start' : 'center'}}>
          <span style={{display: 'inline-block', fontFamily: FONT, backgroundColor: c, color: c === GOLD ? DARK : WHITE, fontSize: 36, fontWeight: 700, letterSpacing: 2, padding: '8px 32px', borderRadius: 100}}>{el.text}</span>
        </div>
      );
    case 'box':
      return <div style={{...base, border: `2.5px solid ${c}`, borderRadius: 14, padding: '22px 48px', backgroundColor: `${c}18`, color: onDark ? c : DARK, fontSize: 46, fontWeight: 600, lineHeight: 1.75, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'divider':
      return (
        <div style={{...base, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 160, height: 3, background: `linear-gradient(90deg, ${GOLD}, ${EMERALD})`, borderRadius: 2}} />
        </div>
      );
    default: return null;
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
//  SlideView — 기본 슬라이드
// ═══════════════════════════════════════════════════════════════════════════════
const SlideView: React.FC<{slide: DefaultSlide}> = ({slide}) => {
  const frame   = useCurrentFrame();
  const opacity = useSlideFade();
  const isDark  = (slide.bg ?? 'white') === 'dark';
  return (
    <AbsoluteFill style={{
      background: isDark
        ? `linear-gradient(135deg, ${DARK2} 0%, ${DARK} 60%, #0A6640 100%)`
        : BG_LIGHT,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 160px', gap: 28,
    }}>
      {isDark && <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(ellipse at 70% 50%, rgba(52,211,153,0.08) 0%, transparent 60%)`}} />}
      {slide.elements.map((el, i) => <El key={i} el={el} frame={frame} onDark={isDark} />)}
      <SlideDecorations isDark={isDark} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  공유: 3D 막대그래프 (폐 신장 췌장 심장 간)
// ═══════════════════════════════════════════════════════════════════════════════
const ORGAN_DATA: Array<{label: string; base: number; isStrong?: boolean; isWeak?: boolean}> = [
  {label: '폐',   base: 300, isStrong: true},
  {label: '신장', base: 225},
  {label: '췌장', base: 165},
  {label: '심장', base: 110},
  {label: '간',   base:  55, isWeak: true},
];

interface BarChart3DProps {
  frame: number;
  fps: number;
  showLeader?: boolean;
  overloadProgress?: number; // 0=균형, 1=폐 과열
}

const BarChart3D: React.FC<BarChart3DProps> = ({frame, fps, showLeader = false, overloadProgress = 0}) => {
  const barW = 100;
  const chartH = 360;

  return (
    <div style={{perspective: 700, perspectiveOrigin: '50% 65%'}}>
      <div style={{
        transform: 'rotateX(-18deg)',
        display: 'flex', alignItems: 'flex-end', gap: 48,
        height: chartH + 60, paddingBottom: 20,
        borderBottom: `3px solid ${EMERALD}30`,
        paddingLeft: 24, paddingRight: 24,
      }}>
        {ORGAN_DATA.map(({label, base, isStrong, isWeak}, i) => {
          const isWeakOrgan = (isWeak as boolean | undefined) ?? false;
          const entryH = base * interpolate(Math.max(0, frame - i * 5), [0, 25], [0, 1], {extrapolateRight: 'clamp'});
          const overloadH = isStrong ? base + 140 : base - 10;
          const h = interpolate(overloadProgress, [0, 1], [entryH, overloadH]);
          const isHot = isStrong && overloadProgress > 0.3;

          const barGrad = isHot
            ? `linear-gradient(180deg, #FF8C42 0%, ${RED} 55%, #9B1A1A 100%)`
            : isStrong
            ? `linear-gradient(180deg, #86EFCC 0%, ${EMERALD} 50%, #059669 100%)`
            : isWeakOrgan
            ? `linear-gradient(180deg, #99D6BE 0%, ${TEAL} 100%)`
            : `linear-gradient(180deg, #6DCCA2 0%, #1A7A55 100%)`;

          const glowR = isHot
            ? interpolate(overloadProgress, [0.3, 1], [0, 30], {extrapolateRight: 'clamp'})
            : 0;

          return (
            <div key={label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
              {/* 리더 크라운 (폐 최강일 때) */}
              {isStrong && showLeader && (
                <div style={{
                  fontSize: 36, lineHeight: 1,
                  opacity: interpolate(frame, [18, 32], [0, 1], {extrapolateRight: 'clamp'}),
                  filter: `drop-shadow(0 0 8px ${GOLD}88)`,
                  transform: `translateY(${Math.sin(frame / fps * Math.PI * 1.2) * 4}px)`,
                }}>👑</div>
              )}
              {/* 最强/最弱 라벨 */}
              {(isStrong || isWeakOrgan) && !showLeader && (
                <div style={{
                  fontFamily: FONT, fontSize: 26, fontWeight: 700,
                  color: isStrong ? EMERALD : TEAL,
                  opacity: interpolate(frame, [20, 36], [0, 1], {extrapolateRight: 'clamp'}),
                  height: 32,
                }}>
                  {isStrong ? '最强' : '最弱'}
                </div>
              )}
              {!(isStrong || isWeakOrgan) && <div style={{height: showLeader ? 46 : 32}} />}

              {/* 막대 본체 */}
              <div style={{
                position: 'relative', width: barW, height: h,
                background: barGrad,
                borderRadius: '8px 8px 0 0',
                boxShadow: isHot
                  ? `0 0 ${glowR}px ${RED}66, 0 0 ${glowR * 1.8}px ${RED}22`
                  : `0 4px 16px rgba(6,78,59,0.20)`,
              }}>
                {/* 3D 오른쪽 면 */}
                <div style={{
                  position: 'absolute', top: 6, left: barW, width: 14, height: '100%',
                  background: isHot ? 'rgba(160,24,0,0.45)' : 'rgba(0,0,0,0.15)',
                  transform: 'skewY(-45deg)', transformOrigin: 'top left',
                  borderRadius: '0 3px 0 0',
                }} />
              </div>

              {/* 장기 라벨 */}
              <div style={{
                fontFamily: FONT, color: DARK, fontSize: 32, fontWeight: 700,
                ...(isStrong && showLeader ? {color: EMERALD, fontSize: 34} : {}),
              }}>
                {label}
                {isStrong && showLeader && (
                  <span style={{fontFamily: FONT, color: GOLD, fontSize: 22, fontWeight: 600, marginLeft: 6}}>리더</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  CuriosityIntroSlideView — 궁금해하는 사람 이모지
// ═══════════════════════════════════════════════════════════════════════════════
const CuriosityIntroSlideView: React.FC<{slide: CuriosityIntroSlide}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const emojiScale = spring({frame, fps, config: {damping: 50, stiffness: 45}, from: 0.3, to: 1});
  const emojiOp   = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const textOp    = interpolate(Math.max(0, frame - 22), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const textY     = interpolate(Math.max(0, frame - 22), [0, 18], [20, 0], {extrapolateRight: 'clamp'});
  const floatY    = Math.sin(frame / fps * Math.PI * 0.9) * 7;

  const qMarks = [
    {delay: 32, x: -390, y: -70, size: 52, color: `${GOLD}CC`},
    {delay: 38, x: 410, y: -50, size: 38, color: `${EMERALD}CC`},
    {delay: 44, x: -350, y: 110, size: 44, color: `${GOLD}99`},
    {delay: 50, x: 370, y: 100, size: 32, color: `${EMERALD}88`},
  ];

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${DARK2} 0%, ${DARK} 60%, #0A6640 100%)`,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 36,
    }}>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at 50% 50%, rgba(52,211,153,0.07) 0%, transparent 60%)`}} />

      {/* 큰 🤔 이모지 */}
      <div style={{
        fontSize: 140, lineHeight: 1,
        opacity: emojiOp,
        transform: `scale(${emojiScale}) translateY(${floatY}px)`,
        filter: 'drop-shadow(0 12px 44px rgba(52,211,153,0.28))',
      }}>🤔</div>

      {/* 텍스트 */}
      <div style={{
        opacity: textOp, transform: `translateY(${textY}px)`,
        fontFamily: FONT, color: WHITE,
        fontSize: 46, fontWeight: 600,
        textAlign: 'center', lineHeight: 1.65,
      }}>
        8체질의학을 처음 접하면<br />
        <span style={{color: EMERALD}}>거의 모든 분이 헷갈려 하는 부분</span>이 있어요
      </div>

      {/* 떠다니는 ? 들 */}
      {qMarks.map(({delay, x, y, size, color}, i) => (
        <div key={i} style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y + Math.sin((frame + i * 16) / fps * Math.PI * 0.75) * 9}px))`,
          opacity: interpolate(Math.max(0, frame - delay), [0, 14], [0, 1], {extrapolateRight: 'clamp'}),
          fontFamily: FONT, fontSize: size, fontWeight: 900, color,
        }}>?</div>
      ))}

      <SlideDecorations isDark />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  QaOpeningSlideView — Q&A 오프닝 (양옆 강함/약함 이모지)
// ═══════════════════════════════════════════════════════════════════════════════
const QaOpeningSlideView: React.FC<{slide: QaOpeningSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const badgeOp    = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const badgeScale = spring({frame, fps, config: {damping: 60, stiffness: 50}, from: 0.6, to: 1});
  const questionOp = interpolate(Math.max(0, frame - 16), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const questionY  = interpolate(Math.max(0, frame - 16), [0, 18], [24, 0], {extrapolateRight: 'clamp'});
  const subtextOp  = interpolate(Math.max(0, frame - 34), [0, 16], [0, 1], {extrapolateRight: 'clamp'});

  // 양쪽 이모지
  const sideOp     = interpolate(Math.max(0, frame - 28), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const sideScaleL = spring({frame: Math.max(0, frame - 28), fps, config: {damping: 55, stiffness: 55}, from: 0.4, to: 1});
  const sideScaleR = spring({frame: Math.max(0, frame - 36), fps, config: {damping: 55, stiffness: 55}, from: 0.4, to: 1});

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${DARK2} 0%, ${DARK} 55%, #0A7040 100%)`,
      opacity,
      overflow: 'hidden',
    }}>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at 50% 50%, rgba(52,211,153,0.07) 0%, transparent 60%)`}} />

      {/* 좌측: 강함 이모지 — 텍스트 가깝게 */}
      <div style={{
        position: 'absolute', left: 190, top: '50%',
        transform: `translateY(-50%) scale(${sideScaleL})`,
        opacity: sideOp,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      }}>
        <div style={{fontSize: 80, filter: `drop-shadow(0 0 16px ${EMERALD}88)`}}>💪</div>
        <div style={{fontFamily: FONT, color: EMERALD, fontSize: 28, fontWeight: 700, letterSpacing: 2}}>강함</div>
      </div>

      {/* 우측: 약함 이모지 — 텍스트 가깝게 */}
      <div style={{
        position: 'absolute', right: 190, top: '50%',
        transform: `translateY(-50%) scale(${sideScaleR})`,
        opacity: interpolate(Math.max(0, frame - 36), [0, 18], [0, 1], {extrapolateRight: 'clamp'}),
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      }}>
        <div style={{fontSize: 80, filter: `drop-shadow(0 0 16px ${GOLD}88)`}}>🌿</div>
        <div style={{fontFamily: FONT, color: GOLD, fontSize: 28, fontWeight: 700, letterSpacing: 2}}>약함</div>
      </div>

      {/* 중앙 콘텐츠 */}
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28}}>
        {/* Q&A 배지 */}
        <div style={{opacity: badgeOp, transform: `scale(${badgeScale})`}}>
          <span style={{fontFamily: FONT, backgroundColor: GOLD, color: DARK, fontSize: 38, fontWeight: 800, letterSpacing: 4, padding: '10px 40px', borderRadius: 100, boxShadow: `0 0 28px ${GOLD}44`}}>
            Q &amp; A
          </span>
        </div>

        {/* 메인 질문 */}
        <div style={{
          opacity: questionOp, transform: `translateY(${questionY}px)`,
          fontFamily: FONT, color: WHITE,
          fontSize: 72, fontWeight: 900,
          textAlign: 'center', lineHeight: 1.4, whiteSpace: 'pre-line',
          textShadow: `0 0 40px ${EMERALD}55, 0 4px 20px rgba(0,0,0,0.4)`,
        }}>
          {slide.mainQuestion}
        </div>

        {/* 서브텍스트 */}
        <div style={{opacity: subtextOp, display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{width: 50, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD})`}} />
          <span style={{fontFamily: FONT, color: EMERALD, fontSize: 36, fontWeight: 500, letterSpacing: 1}}>{slide.subtext}</span>
          <div style={{width: 50, height: 2, background: `linear-gradient(90deg, ${GOLD}, transparent)`}} />
        </div>
      </AbsoluteFill>

      <SlideDecorations isDark />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  MythBubblesSlideView — 두 가지 오해 버블
// ═══════════════════════════════════════════════════════════════════════════════
const MythBubblesSlideView: React.FC<{slide: MythBubblesSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const b1Scale = spring({frame: Math.max(0, frame - 5), fps, config: {damping: 55, stiffness: 60}, from: 0.5, to: 1});
  const b1Op    = interpolate(Math.max(0, frame - 5), [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const b2Scale = spring({frame: Math.max(0, frame - 18), fps, config: {damping: 55, stiffness: 60}, from: 0.5, to: 1});
  const b2Op    = interpolate(Math.max(0, frame - 18), [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const concOp  = interpolate(Math.max(0, frame - 34), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const concY   = interpolate(Math.max(0, frame - 34), [0, 18], [20, 0], {extrapolateRight: 'clamp'});

  const Bubble: React.FC<{text: string; scaleV: number; opV: number; side: 'left' | 'right'}> = ({text, scaleV, opV, side}) => (
    <div style={{
      opacity: opV, transform: `scale(${scaleV})`, flex: 1,
      background: `linear-gradient(135deg, ${DARK} 0%, #0A6640 100%)`,
      border: `2.5px solid ${EMERALD}55`,
      borderRadius: 24, padding: '36px 44px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
      boxShadow: `0 8px 40px rgba(52,211,153,0.14)`,
      position: 'relative',
    }}>
      <div style={{fontSize: 50, filter: `drop-shadow(0 0 10px ${GOLD}88)`}}>❓</div>
      <div style={{fontFamily: FONT, color: WHITE, fontSize: 40, fontWeight: 600, textAlign: 'center', lineHeight: 1.6, whiteSpace: 'pre-line'}}>{text}</div>
      <div style={{
        position: 'absolute',
        [side === 'left' ? 'right' : 'left']: -18, top: '50%', transform: 'translateY(-50%)',
        width: 0, height: 0,
        borderTop: '14px solid transparent', borderBottom: '14px solid transparent',
        [side === 'left' ? 'borderLeft' : 'borderRight']: `18px solid ${DARK}`,
      }} />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: BG_LIGHT, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 100px', gap: 40}}>
      <div style={{display: 'flex', gap: 60, width: '100%', alignItems: 'stretch'}}>
        <Bubble text={slide.myths[0]} scaleV={b1Scale} opV={b1Op} side="left" />
        <Bubble text={slide.myths[1]} scaleV={b2Scale} opV={b2Op} side="right" />
      </div>
      <div style={{opacity: concOp, transform: `translateY(${concY}px)`, fontFamily: FONT, color: DARK, fontSize: 52, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{backgroundColor: EMERALD, color: WHITE, fontSize: 38, fontWeight: 700, letterSpacing: 2, padding: '8px 32px', borderRadius: 100, boxShadow: `0 4px 20px ${EMERALD}44`}}>결론</span>
        <span>{slide.conclusion.replace('결론 : ', '')}</span>
      </div>
      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  SectionHeaderSlideView — 한 줄 헤더 + ❌ 팝업
// ═══════════════════════════════════════════════════════════════════════════════
const SectionHeaderSlideView: React.FC<{slide: SectionHeaderSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const opacity = useSlideFade();

  const badgeOp   = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
  const headlineOp = interpolate(Math.max(0, frame - 10), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const headlineY  = interpolate(Math.max(0, frame - 10), [0, 16], [20, 0], {extrapolateRight: 'clamp'});

  // ❌ — 슬라이드 길이에 따라 등장 시점 조정 (짧은 슬라이드는 빠르게)
  const xDelay = durationInFrames > 120 ? 60 : 40;
  const xScale = spring({frame: Math.max(0, frame - xDelay), fps, config: {damping: 38, stiffness: 90}, from: 0.2, to: 1});
  const xOp    = frame < xDelay ? 0 : 1;

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${DARK2} 0%, ${DARK} 60%, #0A6640 100%)`,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 28,
    }}>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at 70% 50%, rgba(52,211,153,0.08) 0%, transparent 60%)`}} />

      {/* 배지 */}
      <div style={{opacity: badgeOp}}>
        <span style={{fontFamily: FONT, backgroundColor: GOLD, color: DARK, fontSize: 36, fontWeight: 700, letterSpacing: 2, padding: '8px 32px', borderRadius: 100}}>
          {slide.badge}
        </span>
      </div>

      {/* 한 줄 헤더 */}
      <div style={{
        opacity: headlineOp,
        transform: `translateY(${headlineY}px)`,
        fontFamily: FONT, color: WHITE,
        fontSize: 64, fontWeight: 800, letterSpacing: 1,
      }}>
        {slide.headline}
      </div>

      {/* ❌ 팝업 */}
      <div style={{
        opacity: xOp,
        transform: `scale(${xScale})`,
        fontSize: 96,
        filter: 'drop-shadow(0 0 22px rgba(229,62,62,0.65))',
      }}>❌</div>

      <SlideDecorations isDark />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  OrganChartStaticSlideView — 정적 막대그래프 (폐가 리더)
// ═══════════════════════════════════════════════════════════════════════════════
const OrganChartStaticSlideView: React.FC<{slide: OrganChartStaticSlide}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const titleOp = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BG_LIGHT, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 80px', gap: 20}}>
      <div style={{opacity: titleOp, fontFamily: FONT, color: DARK, fontSize: 48, fontWeight: 800}}>
        강하다 = 기능 에너지가 <span style={{color: EMERALD, fontWeight: 900}}>많은</span> 상태
      </div>
      <BarChart3D frame={frame} fps={fps} showLeader overloadProgress={0} />
      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  AnalogyFlipSlideView — 리더→독재자 (밝은 배경, 폐 연계 참조)
// ═══════════════════════════════════════════════════════════════════════════════
const AnalogyFlipSlideView: React.FC<{slide: AnalogyFlipSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const tf = Math.round(slide.transitionSec * fps);

  const refOp    = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const leftOp   = interpolate(Math.max(0, frame - 10), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const leftScale = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 60, stiffness: 50}, from: 0.88, to: 1});

  const arrowOp  = interpolate(Math.max(0, frame - tf + 6), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const rightFlip = interpolate(Math.max(0, frame - tf), [0, 20], [90, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rightOp  = frame < tf ? 0 : 1;

  const pulsePhase = ((frame - tf) / fps) * Math.PI * 1.4;
  const pulseGlow  = frame > tf ? interpolate(Math.sin(pulsePhase), [-1, 1], [8, 26], {extrapolateRight: 'clamp'}) : 0;

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(160deg, #E8FFF4 0%, #D1FAE5 50%, #ECFDF5 100%)`,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '44px 80px', gap: 28,
    }}>
      {/* 이전 슬라이드 연계 참조 */}
      <div style={{
        opacity: refOp,
        display: 'flex', alignItems: 'center', gap: 14,
        backgroundColor: `${EMERALD}20`,
        border: `1.5px solid ${EMERALD}55`,
        borderRadius: 14, padding: '10px 28px',
        alignSelf: 'flex-start',
      }}>
        <span style={{fontSize: 22}}>👑</span>
        {/* 미니 폐 막대 */}
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2}}>
          <div style={{width: 18, height: 38, background: `linear-gradient(180deg, #86EFCC, ${EMERALD})`, borderRadius: '3px 3px 0 0'}} />
          <span style={{fontFamily: FONT, color: DARK, fontSize: 16, fontWeight: 700}}>폐</span>
        </div>
        <span style={{fontFamily: FONT, color: DARK, fontSize: 24}}>→</span>
        <span style={{fontFamily: FONT, color: DARK, fontSize: 26, fontWeight: 600}}>
          앞에서 본 <span style={{color: EMERALD, fontWeight: 800}}>리더(最强)</span> 장기
        </span>
      </div>

      {/* 두 카드 */}
      <div style={{display: 'flex', alignItems: 'stretch', width: '100%', gap: 0}}>

        {/* 리더 카드 */}
        <div style={{
          flex: 1, opacity: leftOp, transform: `scale(${leftScale})`,
          background: `linear-gradient(135deg, ${DARK} 0%, #086644 100%)`,
          border: `2.5px solid ${EMERALD}55`,
          borderRadius: 24, padding: '40px 44px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
          boxShadow: `0 12px 50px ${EMERALD}22`,
        }}>
          <div style={{fontSize: 78, filter: `drop-shadow(0 0 14px ${EMERALD}88)`}}>👑</div>
          <div style={{fontFamily: FONT, color: WHITE, fontSize: 46, fontWeight: 800}}>리더 (Leader)</div>
          <div style={{width: '70%', height: 2, background: `linear-gradient(90deg, transparent, ${EMERALD}, transparent)`}} />
          <div style={{fontFamily: FONT, color: 'rgba(255,255,255,0.82)', fontSize: 40, textAlign: 'center', lineHeight: 1.65, marginTop: 24}}>
            리더십 있는 장기
          </div>
        </div>

        {/* 화살표 — 더 크게 */}
        <div style={{
          opacity: arrowOp,
          width: 120, flexShrink: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 72, fontWeight: 900, lineHeight: 1}}>→</div>
          <div style={{fontFamily: FONT, color: 'rgba(6,78,59,0.55)', fontSize: 22, textAlign: 'center', lineHeight: 1.4}}>
            너무 강해지면
          </div>
        </div>

        {/* 독재자 카드 (3D 플립 등장) */}
        <div style={{
          flex: 1,
          opacity: rightOp,
          transform: `perspective(900px) rotateY(${rightFlip}deg)`,
          transformOrigin: 'left center',
          background: `linear-gradient(135deg, #5C1010 0%, #7A2020 100%)`,
          border: `2.5px solid ${RED}66`,
          borderRadius: 24, padding: '40px 44px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
          boxShadow: `0 0 ${pulseGlow}px ${RED}66, 0 12px 50px ${RED}22`,
        }}>
          <div style={{fontSize: 78, filter: `drop-shadow(0 0 16px rgba(229,62,62,0.8))`}}>😤</div>
          <div style={{fontFamily: FONT, color: WHITE, fontSize: 46, fontWeight: 800}}>독재자 (Dictator)</div>
          <div style={{width: '70%', height: 2, background: `linear-gradient(90deg, transparent, ${RED}, transparent)`}} />
          <div style={{fontFamily: FONT, color: 'rgba(255,255,255,0.82)', fontSize: 36, textAlign: 'center', lineHeight: 1.65}}>
            과도하게 강해지면
          </div>
          <div style={{fontFamily: FONT, color: RED, fontSize: 32, fontWeight: 600}}>전체 질서를 무너뜨려요</div>
        </div>
      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  CaseStudySlideView — 금음체질 폐결핵 사례 (🫁 크게, 간·담낭 最弱)
// ═══════════════════════════════════════════════════════════════════════════════
const CaseStudySlideView: React.FC<{slide: CaseStudySlide}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const headerOp  = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const lungScale = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 52, stiffness: 46}, from: 0.5, to: 1});
  const lungOp    = interpolate(Math.max(0, frame - 8), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const cardOp    = interpolate(Math.max(0, frame - 22), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const qOp       = interpolate(Math.max(0, frame - 38), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const qScale    = spring({frame: Math.max(0, frame - 38), fps, config: {damping: 50, stiffness: 62}, from: 0.7, to: 1});

  return (
    <AbsoluteFill style={{backgroundColor: BG_LIGHT, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '44px 120px', gap: 26}}>

      {/* 헤더 */}
      <div style={{opacity: headerOp, display: 'flex', alignItems: 'center', gap: 16}}>
        <span style={{fontFamily: FONT, backgroundColor: DARK, color: WHITE, fontSize: 36, fontWeight: 700, padding: '8px 30px', borderRadius: 100}}>
          실제 사례
        </span>
        <span style={{fontFamily: FONT, color: DARK, fontSize: 40, fontWeight: 700}}>금음체질 (Colonotonia)</span>
      </div>

      {/* 장기 카드들 — 크게 */}
      <div style={{opacity: cardOp, display: 'flex', gap: 22, width: '100%'}}>
        <div style={{
          flex: 1, padding: '32px 44px',
          background: `linear-gradient(135deg, ${DARK} 0%, #0A6640 100%)`,
          borderRadius: 20,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
          boxShadow: `0 0 30px ${EMERALD}33`,
        }}>
          <div style={{fontFamily: FONT, color: EMERALD, fontSize: 34, fontWeight: 700}}>강한 장기 (最强)</div>
          <div style={{fontFamily: FONT, color: WHITE, fontSize: 66, fontWeight: 900}}>폐 · 대장</div>
          <div style={{fontFamily: FONT, color: 'rgba(255,255,255,0.5)', fontSize: 28}}>Lung &amp; Large Intestine</div>
        </div>
        <div style={{
          flex: 1, padding: '32px 44px',
          backgroundColor: WHITE, border: `2.5px solid ${TEAL}44`,
          borderRadius: 20,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
          boxShadow: '0 4px 22px rgba(6,78,59,0.07)',
        }}>
          <div style={{fontFamily: FONT, color: TEAL, fontSize: 34, fontWeight: 700}}>약한 장기 (最弱)</div>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 66, fontWeight: 900}}>간 · 담낭</div>
          <div style={{fontFamily: FONT, color: 'rgba(6,78,59,0.5)', fontSize: 28}}>Liver &amp; Gallbladder</div>
        </div>
      </div>

      {/* 질문 버블 — 크게 */}
      <div style={{
        opacity: qOp, transform: `scale(${qScale})`,
        display: 'flex', alignItems: 'center', gap: 20,
        background: `${RED}14`, border: `2px solid ${RED}44`,
        borderRadius: 16, padding: '26px 44px',
        width: '100%',
      }}>
        <span style={{fontSize: 48}}>🤔</span>
        <div style={{fontFamily: FONT, color: DARK, fontSize: 44, fontWeight: 700, lineHeight: 1.5}}>
          폐가 강한데 왜 어릴 때 <span style={{color: RED}}>폐결핵</span>을 앓았을까요?
        </div>
      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  OrganOverloadWithFoodSlideView — 적불균형 → 🥩 팝업 → 과열 전환
// ═══════════════════════════════════════════════════════════════════════════════
const OrganOverloadWithFoodSlideView: React.FC<{slide: OrganOverloadWithFoodSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const mf = Math.round(slide.meatPopSec * fps);
  const of = Math.round(slide.overloadSec * fps);

  const titleOp = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});

  // 🥩🍖 팝업
  const meatOp    = interpolate(Math.max(0, frame - mf), [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const meatScale = spring({frame: Math.max(0, frame - mf), fps, config: {damping: 45, stiffness: 75}, from: 0.3, to: 1});

  // 화살표 (고기 → 폐)
  const arrowOp = interpolate(Math.max(0, frame - mf - 8), [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  // 과열 진행도
  const overloadProgress = interpolate(frame, [of, of + 40], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const labelOp1 = interpolate(frame, [5, 20, mf - 5, mf + 5], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const labelOp2 = interpolate(Math.max(0, frame - of), [0, 18], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BG_LIGHT, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 80px', gap: 16}}>
      {/* 상단 레이블 */}
      <div style={{position: 'relative', height: 64, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', opacity: titleOp * labelOp1, fontFamily: FONT, color: DARK, fontSize: 46, fontWeight: 800}}>
          적불균형 (자연스러운 상태)
        </div>
        <div style={{position: 'absolute', opacity: labelOp2, display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{fontFamily: FONT, color: DARK, fontSize: 40, fontWeight: 600}}>체질 안 맞는 음식</span>
          <span style={{fontFamily: FONT, color: GOLD, fontSize: 44, fontWeight: 900}}>→</span>
          <span style={{fontFamily: FONT, color: RED, fontSize: 50, fontWeight: 900}}>폐 과열!</span>
        </div>
      </div>

      {/* 고기 이모지 + SVG 사선 화살표 — 고기 중심 → 폐 막대 */}
      <div style={{position: 'relative', width: '100%', height: 130, overflow: 'visible'}}>

        {/* 🥩🍖 이모지 */}
        <div style={{
          position: 'absolute', left: '9%', top: 0,
          opacity: meatOp,
          transform: `scale(${meatScale})`,
          display: 'flex', gap: 6,
        }}>
          <span style={{fontSize: 84}}>🥩</span>
          <span style={{fontSize: 84}}>🍖</span>
        </div>

        {/* SVG 화살표: 고기 중심 하단 → 폐 바 상단 */}
        <svg
          style={{
            position: 'absolute', left: 0, top: 0,
            width: '100%', height: '100%',
            overflow: 'visible', pointerEvents: 'none',
            opacity: arrowOp,
          }}
        >
          <defs>
            <marker
              id="lung-arrowhead"
              markerWidth="14" markerHeight="10"
              refX="13" refY="5"
              orient="auto"
            >
              <polygon points="0 0, 14 5, 0 10" fill={RED} />
            </marker>
          </defs>
          {/* x1/y1 = 고기에서 떨어진 지점,  x2/y2 = 폐 바 직전 */}
          <line
            x1="362" y1="84"
            x2="478" y2="122"
            stroke={RED}
            strokeWidth="5"
            strokeLinecap="round"
            markerEnd="url(#lung-arrowhead)"
          />
        </svg>

      </div>

      {/* 3D 막대그래프 */}
      <BarChart3D frame={frame} fps={fps} showLeader={false} overloadProgress={overloadProgress} />

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  KumeumConstitutionSlideView — 금음체질 인포그래픽
// ═══════════════════════════════════════════════════════════════════════════════
const KumeumConstitutionSlideView: React.FC<{slide: KumeumConstitutionSlide}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const headerOp   = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const liverScale = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 52, stiffness: 46}, from: 0.5, to: 1});
  const liverOp    = interpolate(Math.max(0, frame - 10), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const badOp      = interpolate(Math.max(0, frame - 26), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const goodOp     = interpolate(Math.max(0, frame - 42), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const footerOp   = interpolate(Math.max(0, frame - 58), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const footerY    = interpolate(Math.max(0, frame - 58), [0, 18], [16, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BG_LIGHT, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '44px 100px', gap: 24}}>
      {/* 헤더 */}
      <div style={{opacity: headerOp}}>
        <span style={{fontFamily: FONT, backgroundColor: DARK, color: WHITE, fontSize: 48, fontWeight: 700, padding: '10px 40px', borderRadius: 100}}>금음체질</span>
      </div>

      {/* 간 이미지 + ⬇️ */}
      <div style={{opacity: liverOp, transform: `scale(${liverScale})`, display: 'flex', alignItems: 'center', gap: 18}}>
        <Img src={staticFile('간.png')} style={{width: 160, height: 160, objectFit: 'contain', filter: 'drop-shadow(0 0 24px rgba(13,148,136,0.5))'}} />
        <span style={{fontSize: 72, filter: 'drop-shadow(0 0 10px rgba(13,148,136,0.4))'}}>⬇️</span>
      </div>

      {/* 세 개 정사각형 카드 */}
      <div style={{display: 'flex', gap: 24, width: '100%', alignItems: 'stretch'}}>

        {/* ❌ 간이 병들었다 */}
        <div style={{
          flex: 1, opacity: badOp,
          background: '#FFF5F5', border: `2.5px solid ${RED}55`,
          borderRadius: 22, padding: '36px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
          boxShadow: `0 6px 24px rgba(229,62,62,0.09)`, minHeight: 280,
        }}>
          <span style={{fontSize: 60}}>❌</span>
          <div style={{fontFamily: FONT, color: RED, fontSize: 38, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
            간이<br/>병들었다
          </div>
        </div>

        {/* 🍺💊 간에 부담이 되기 쉬움 */}
        <div style={{
          flex: 1, opacity: goodOp,
          background: '#FFF8F0', border: `2.5px solid ${GOLD}55`,
          borderRadius: 22, padding: '36px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
          boxShadow: `0 6px 24px rgba(201,162,39,0.09)`, minHeight: 280,
        }}>
          <div style={{display: 'flex', gap: 12}}>
            <span style={{fontSize: 56}}>🍺</span>
            <span style={{fontSize: 56}}>💊</span>
          </div>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
            간에 부담이<br/>되기 쉬움
          </div>
        </div>

        {/* 🥬🐟 채소나 생선으로 간을 도와주기 */}
        <div style={{
          flex: 1, opacity: footerOp,
          background: '#F0FDF4', border: `2.5px solid ${EMERALD}55`,
          borderRadius: 22, padding: '36px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
          boxShadow: `0 6px 24px rgba(52,211,153,0.09)`, minHeight: 280,
        }}>
          <div style={{display: 'flex', gap: 12}}>
            <span style={{fontSize: 56}}>🥬</span>
            <span style={{fontSize: 56}}>🐟</span>
          </div>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
            채소나 생선으로<br/>간을 도와주기
          </div>
        </div>

      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  ToyangConstitutionSlideView — 토양체질 인포그래픽
// ═══════════════════════════════════════════════════════════════════════════════
const ToyangConstitutionSlideView: React.FC<{slide: ToyangConstitutionSlide}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const headerOp    = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const kidneyScale = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 52, stiffness: 46}, from: 0.5, to: 1});
  const kidneyOp    = interpolate(Math.max(0, frame - 10), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const box1Scale   = spring({frame: Math.max(0, frame - 26), fps, config: {damping: 55, stiffness: 52}, from: 0.7, to: 1});
  const box1Op      = interpolate(Math.max(0, frame - 26), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const box2Scale   = spring({frame: Math.max(0, frame - 38), fps, config: {damping: 55, stiffness: 52}, from: 0.7, to: 1});
  const box2Op      = interpolate(Math.max(0, frame - 38), [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const box3Scale   = spring({frame: Math.max(0, frame - 50), fps, config: {damping: 55, stiffness: 52}, from: 0.7, to: 1});
  const box3Op      = interpolate(Math.max(0, frame - 50), [0, 16], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BG_LIGHT, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '36px 80px', gap: 24}}>

      {/* 헤더 */}
      <div style={{opacity: headerOp}}>
        <span style={{fontFamily: FONT, backgroundColor: DARK, color: WHITE, fontSize: 48, fontWeight: 700, padding: '10px 40px', borderRadius: 100}}>토양체질</span>
      </div>

      {/* 신장 이미지 + ⬇️ */}
      <div style={{opacity: kidneyOp, transform: `scale(${kidneyScale})`, display: 'flex', alignItems: 'center', gap: 18}}>
        <Img src={staticFile('신장.png')} style={{width: 140, height: 140, objectFit: 'contain', filter: 'drop-shadow(0 0 22px rgba(13,148,136,0.5))'}} />
        <span style={{fontSize: 72, filter: 'drop-shadow(0 0 10px rgba(13,148,136,0.4))'}}>⬇️</span>
      </div>

      {/* 세 개 정사각형 카드 — 가로 나열 */}
      <div style={{display: 'flex', gap: 24, width: '100%', alignItems: 'stretch'}}>

        {/* ❌ 신장이 병들었다 */}
        <div style={{
          flex: 1,
          opacity: box1Op, transform: `scale(${box1Scale})`,
          background: '#FFF5F5', border: `2.5px solid ${RED}55`,
          borderRadius: 22, padding: '36px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
          boxShadow: `0 6px 24px rgba(229,62,62,0.09)`,
          minHeight: 280,
        }}>
          <span style={{fontSize: 60}}>❌</span>
          <div style={{fontFamily: FONT, color: RED, fontSize: 38, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
            신장이<br/>병들었다
          </div>
        </div>

        {/* 🅾️ 체질적 특징이다 */}
        <div style={{
          flex: 1,
          opacity: box2Op, transform: `scale(${box2Scale})`,
          background: '#F0FDF4', border: `2.5px solid ${EMERALD}55`,
          borderRadius: 22, padding: '36px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
          boxShadow: `0 6px 24px rgba(52,211,153,0.09)`,
          minHeight: 280,
        }}>
          <span style={{fontSize: 60}}>🅾️</span>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 38, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
            체질적<br/>특징이다
          </div>
        </div>

        {/* 🌶️ 🍗 매운음식 닭고기 자제 */}
        <div style={{
          flex: 1,
          opacity: box3Op, transform: `scale(${box3Scale})`,
          background: '#FFFBEB', border: `2.5px solid ${GOLD}55`,
          borderRadius: 22, padding: '36px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
          boxShadow: `0 6px 24px rgba(201,162,39,0.09)`,
          minHeight: 280,
        }}>
          {/* 이모지 동일 크기 */}
          <div style={{display: 'flex', gap: 12}}>
            <span style={{fontSize: 56}}>🌶️</span>
            <span style={{fontSize: 56}}>🍗</span>
          </div>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 36, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
            매운음식<br/>닭고기 자제
          </div>
        </div>

      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  SummaryCardsSlideView — 정리 카드 (부드러운 밝은 배경)
// ═══════════════════════════════════════════════════════════════════════════════
const SummaryCardsSlideView: React.FC<{slide: SummaryCardsSlide}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const titleOp = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const c1Scale = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 56, stiffness: 50}, from: 0.84, to: 1});
  const c1Op    = interpolate(Math.max(0, frame - 14), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const c2Scale = spring({frame: Math.max(0, frame - 28), fps, config: {damping: 56, stiffness: 50}, from: 0.84, to: 1});
  const c2Op    = interpolate(Math.max(0, frame - 28), [0, 18], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(160deg, #F0FDF4 0%, #DCFCE7 50%, #ECFDF5 100%)',
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 90px 60px', gap: 40,
    }}>
      {/* 제목 */}
      <div style={{opacity: titleOp, fontFamily: FONT, color: DARK, fontSize: 50, fontWeight: 800, letterSpacing: 3}}>
        정리
      </div>

      {/* 두 카드 — 결론 박스 제거로 여백 확보 */}
      <div style={{display: 'flex', gap: 36, width: '100%'}}>

        {/* 강한 장기 카드 */}
        <div style={{
          flex: 1, opacity: c1Op, transform: `scale(${c1Scale})`,
          background: WHITE, border: `2.5px solid ${RED}44`,
          borderRadius: 28, padding: '48px 50px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
          boxShadow: `0 10px 44px rgba(229,62,62,0.09)`,
        }}>
          <div style={{fontSize: 72, filter: `drop-shadow(0 0 12px rgba(229,62,62,0.5))`}}>🔥</div>
          <div style={{fontFamily: FONT, backgroundColor: RED, color: WHITE, fontSize: 30, fontWeight: 700, padding: '6px 28px', borderRadius: 100}}>강한 장기</div>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 48, fontWeight: 900, textAlign: 'center', lineHeight: 1.4}}>과열되기 쉬운 장기</div>
          <div style={{width: '60%', height: 2, background: `linear-gradient(90deg, transparent, ${RED}66, transparent)`}} />
          <div style={{fontFamily: FONT, color: 'rgba(6,78,59,0.68)', fontSize: 32, textAlign: 'center', lineHeight: 1.7}}>더 강해지지 않도록 주의하세요</div>
        </div>

        {/* 약한 장기 카드 */}
        <div style={{
          flex: 1, opacity: c2Op, transform: `scale(${c2Scale})`,
          background: WHITE, border: `2.5px solid ${EMERALD}55`,
          borderRadius: 28, padding: '48px 50px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
          boxShadow: `0 10px 44px rgba(52,211,153,0.09)`,
        }}>
          <div style={{fontSize: 72, filter: `drop-shadow(0 0 12px rgba(52,211,153,0.5))`}}>🙌</div>
          <div style={{fontFamily: FONT, backgroundColor: EMERALD, color: DARK, fontSize: 30, fontWeight: 700, padding: '6px 28px', borderRadius: 100}}>약한 장기</div>
          <div style={{fontFamily: FONT, color: DARK, fontSize: 48, fontWeight: 900, textAlign: 'center', lineHeight: 1.4}}>보(補)가 필요한 장기</div>
          <div style={{width: '60%', height: 2, background: `linear-gradient(90deg, transparent, ${EMERALD}88, transparent)`}} />
          <div style={{fontFamily: FONT, color: 'rgba(6,78,59,0.68)', fontSize: 32, textAlign: 'center', lineHeight: 1.7}}>적절히 도와주면 됩니다</div>
        </div>
      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  슬라이드 라우터
// ═══════════════════════════════════════════════════════════════════════════════
const SlideRouter: React.FC<{slide: QnaSlide}> = ({slide}) => {
  switch (slide.type) {
    case 'curiosity-intro':     return <CuriosityIntroSlideView       slide={slide} />;
    case 'qa-opening':          return <QaOpeningSlideView             slide={slide} />;
    case 'myth-bubbles':        return <MythBubblesSlideView           slide={slide} />;
    case 'section-header':      return <SectionHeaderSlideView         slide={slide} />;
    case 'organ-chart-static':  return <OrganChartStaticSlideView      slide={slide} />;
    case 'analogy-flip':        return <AnalogyFlipSlideView           slide={slide} />;
    case 'case-study':          return <CaseStudySlideView             slide={slide} />;
    case 'organ-overload-food': return <OrganOverloadWithFoodSlideView slide={slide} />;
    case 'kumeum-constitution': return <KumeumConstitutionSlideView    slide={slide} />;
    case 'toyang-constitution': return <ToyangConstitutionSlideView    slide={slide} />;
    case 'summary-cards':       return <SummaryCardsSlideView          slide={slide} />;
    default:                    return <SlideView slide={slide as DefaultSlide} />;
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
//  ContentScene
// ═══════════════════════════════════════════════════════════════════════════════
export const ContentScene: React.FC = () => (
  <AbsoluteFill>
    <Series>
      {episode.slides.map((slide, i) => (
        <Series.Sequence key={i} durationInFrames={slide.durationSec * FPS}>
          <SlideRouter slide={slide} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
