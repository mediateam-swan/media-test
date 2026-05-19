import React from 'react';
import {
  AbsoluteFill, Img, Series, staticFile,
  interpolate, useCurrentFrame, useVideoConfig,
} from 'remotion';
import episode from '../config/episode.config';
import type {
  Slide, DefaultSlide, SlideElement,
  BarChartAnimSlide, IconSceneSlide,
  NerveCompareSlide, CompareBoxesSlide,
} from './types';

const FPS      = 30;
const NAVY     = '#0C2461';
const NAVY2    = '#0A1D4E';
const WHITE    = '#FFFFFF';
const BG_LIGHT = '#F0F4FC';
const GOLD     = '#C9A227';
const SKY      = '#4A90D9';
const RED      = '#E53E3E';
const FONT     = "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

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

// ── 공통 페이드 헬퍼 ────────────────────────────────────────────────────────────
const useSlideFade = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeIn  = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
};

// ── 하단 공통 장식 (로고 + 그라디언트 바) ─────────────────────────────────────
const SlideDecorations: React.FC<{isDark: boolean}> = ({isDark}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Img
        src={staticFile('IMG_8951.PNG')}
        style={{
          position: 'absolute', bottom: 28, right: 36,
          width: 130, opacity: isDark ? 0.78 : 0.55,
        }}
      />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 5,
        background: `linear-gradient(90deg, ${GOLD} 0%, ${SKY} 50%, ${GOLD} 100%)`,
        opacity: interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'}),
      }} />
    </>
  );
};

// ── 요소 렌더러 ─────────────────────────────────────────────────────────────────
const El: React.FC<{el: SlideElement; frame: number; onDark: boolean}> = ({el, frame, onDark}) => {
  const sf = Math.round(el.sec * FPS);
  const f  = frame - sf;
  const op = f < 0 ? 0 : interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const c  = resolveColor(el.color, onDark);
  const ta = el.align ?? 'center';

  const base: React.CSSProperties = {
    opacity: op, fontFamily: FONT,
    width: '100%', maxWidth: 1440, textAlign: ta,
  };

  switch (el.type) {
    case 'title':
      return <div style={{...base, fontSize: 82, fontWeight: 800, color: c, lineHeight: 1.4, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'subtitle':
      return <div style={{...base, fontSize: 58, fontWeight: 600, color: c, lineHeight: 1.5, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'body':
      return <div style={{...base, fontSize: 48, fontWeight: 400, lineHeight: 1.85, whiteSpace: 'pre-line', color: onDark ? 'rgba(255,255,255,0.88)' : 'rgba(12,36,97,0.80)'}}>{el.text}</div>;
    case 'highlight':
      return <div style={{...base, fontSize: 60, fontWeight: 700, color: el.color ? c : GOLD, lineHeight: 1.55, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'badge':
      return (
        <div style={{...base, display: 'flex', justifyContent: ta === 'right' ? 'flex-end' : ta === 'left' ? 'flex-start' : 'center'}}>
          <span style={{display: 'inline-block', fontFamily: FONT, backgroundColor: c, color: c === GOLD ? NAVY : WHITE, fontSize: 36, fontWeight: 700, letterSpacing: 2, padding: '8px 32px', borderRadius: 100}}>{el.text}</span>
        </div>
      );
    case 'box':
      return <div style={{...base, border: `2.5px solid ${c}`, borderRadius: 14, padding: '22px 48px', backgroundColor: `${c}18`, color: onDark ? c : NAVY, fontSize: 46, fontWeight: 600, lineHeight: 1.75, whiteSpace: 'pre-line'}}>{el.text}</div>;
    case 'divider':
      return (
        <div style={{...base, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 160, height: 3, backgroundColor: GOLD, borderRadius: 2}} />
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
  const isNavy  = (slide.bg ?? 'white') === 'navy';

  return (
    <AbsoluteFill style={{
      background: isNavy ? `linear-gradient(135deg, ${NAVY2} 0%, ${NAVY} 60%, #1A3E8A 100%)` : BG_LIGHT,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 160px', gap: 28,
    }}>
      {isNavy && (
        <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 70% 50%, rgba(74,144,217,0.10) 0%, transparent 60%)'}} />
      )}
      {slide.elements.map((el, i) => <El key={i} el={el} frame={frame} onDark={isNavy} />)}
      <SlideDecorations isDark={isNavy} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  BarChartAnimSlide — 막대그래프 (적절한 불균형 → 과한 불균형)
// ═══════════════════════════════════════════════════════════════════════════════
const ORGANS = [
  {label: '간',   init: 240, fin: 310, color: SKY},
  {label: '신장', init: 185, fin: 180, color: NAVY},
  {label: '심장', init: 140, fin: 140, color: NAVY},
  {label: '췌장', init: 95,  fin: 95,  color: NAVY},
  {label: '폐',   init: 50,  fin: 18,  color: RED},
];

const BarChartAnimSlideView: React.FC<{slide: BarChartAnimSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = useSlideFade();

  const tf = slide.transitionSec * fps;
  const transProgress = interpolate(frame, [tf, tf + 50], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 라벨 크로스페이드
  const label1Op = interpolate(frame, [5, 20, tf - 8, tf + 5], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const label2Op = interpolate(frame, [tf, tf + 20], [0, 1], {extrapolateRight: 'clamp'});

  // 막대 초기 등장
  const barEntryDone = interpolate(frame, [0, 40], [0, 1], {extrapolateRight: 'clamp'});

  // GAP 브라켓 라인 투명도
  const gapOp = interpolate(frame, [30, 50], [0, 1], {extrapolateRight: 'clamp'});

  const barW = 110;
  const chartH = 340;

  return (
    <AbsoluteFill style={{
      backgroundColor: BG_LIGHT, opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '60px 100px', gap: 16,
    }}>
      {/* 라벨 */}
      <div style={{position: 'relative', height: 80, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', opacity: label1Op, fontFamily: FONT, color: NAVY, fontSize: 50, fontWeight: 700}}>
          적절한 불균형
        </div>
        <div style={{position: 'absolute', display: 'flex', alignItems: 'center', gap: 20, opacity: label2Op}}>
          <span style={{fontFamily: FONT, color: NAVY, fontSize: 44, fontWeight: 600}}>적절한 불균형</span>
          <span style={{fontFamily: FONT, color: GOLD, fontSize: 48, fontWeight: 800}}>→</span>
          <span style={{fontFamily: FONT, color: RED, fontSize: 54, fontWeight: 900}}>과한 불균형</span>
        </div>
      </div>

      {/* 차트 영역 */}
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 40, height: chartH + 60, position: 'relative'}}>
        {ORGANS.map(({label, init, fin, color}, i) => {
          const entryH = init * interpolate(Math.max(0, frame - i * 4), [0, 30], [0, 1], {extrapolateRight: 'clamp'});
          const animH  = interpolate(transProgress, [0, 1], [init, fin]);
          const h      = frame < 10 ? entryH : animH * barEntryDone;

          const isGan = i === 0;
          const isPye = i === 4;

          return (
            <div key={label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
              {/* 수치 라벨 (간·폐만) */}
              {(isGan || isPye) && (
                <div style={{
                  fontFamily: FONT, fontSize: 26, fontWeight: 700,
                  color: color,
                  opacity: gapOp,
                  height: 32,
                }}>
                  {isGan ? '最强' : '最弱'}
                </div>
              )}
              {!isGan && !isPye && <div style={{height: 32}} />}

              <div style={{
                width: barW, height: h,
                background: isGan
                  ? `linear-gradient(180deg, #6AB8F7 0%, ${SKY} 50%, #1A5FAD 100%)`
                  : isPye
                  ? `linear-gradient(180deg, #FF8080 0%, ${RED} 100%)`
                  : `linear-gradient(180deg, #5070B0 0%, ${NAVY} 100%)`,
                borderRadius: '10px 10px 0 0',
                boxShadow: (isGan || isPye) ? `0 0 16px ${color}55` : 'none',
              }} />
              <div style={{fontFamily: FONT, color: NAVY, fontSize: 32, fontWeight: 700}}>{label}</div>
            </div>
          );
        })}

      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  IconSceneSlide — 사람 + 바이러스 아이콘
// ═══════════════════════════════════════════════════════════════════════════════
const VIRUS_POSITIONS = [
  {x:   0, y: -195},
  {x: 138, y: -138},
  {x: 195, y:    0},
  {x: 138, y:  138},
  {x:   0, y:  195},
  {x:-138, y:  138},
  {x:-195, y:    0},
  {x:-138, y: -138},
];
const VIRUS_ICONS = ['🦠', '🔴', '🦠', '⚡', '🦠', '🔴', '⚡', '🦠'];

const IconSceneSlideView: React.FC<{slide: IconSceneSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const opacity = useSlideFade();

  const personOp = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const personScale = interpolate(frame, [0, 20], [0.6, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{
      backgroundColor: BG_LIGHT, opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 160px', gap: 32,
    }}>
      {/* 아이콘 씬 */}
      <div style={{position: 'relative', width: 460, height: 460, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {/* 바이러스·세균 아이콘 */}
        {VIRUS_POSITIONS.map((pos, i) => {
          const delay = 15 + i * 5;
          const virusOp = interpolate(Math.max(0, frame - delay), [0, 12], [0, 1], {extrapolateRight: 'clamp'});
          const virusScale = interpolate(Math.max(0, frame - delay), [0, 14], [0.3, 1], {extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{
              position: 'absolute',
              fontSize: 48,
              opacity: virusOp,
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${virusScale})`,
            }}>
              {VIRUS_ICONS[i]}
            </div>
          );
        })}

        {/* 사람 아이콘 (중앙) */}
        <div style={{
          fontSize: 110,
          opacity: personOp,
          transform: `scale(${personScale})`,
          zIndex: 2,
          filter: 'drop-shadow(0 4px 20px rgba(12,36,97,0.25))',
        }}>
          🧍
        </div>
      </div>

      {/* 텍스트 요소 */}
      {slide.elements.map((el, i) => <El key={i} el={el} frame={frame} onDark={false} />)}

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  NerveCompareSlide — 교감신경 / 부교감신경 비교
// ═══════════════════════════════════════════════════════════════════════════════
const NerveCompareSlideView: React.FC<{slide: NerveCompareSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const opacity = useSlideFade();
  const isNavy = (slide.bg ?? 'navy') === 'navy';

  const titleOp = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const leftOp  = interpolate(Math.max(0, frame - 15), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const rightOp = interpolate(Math.max(0, frame - 30), [0, 18], [0, 1], {extrapolateRight: 'clamp'});

  const BoxItem: React.FC<{hanja: string; korean: string; color: string}> = ({hanja, korean, color}) => (
    <div style={{display: 'flex', alignItems: 'baseline', gap: 8, justifyContent: 'center'}}>
      <span style={{fontFamily: FONT, fontSize: 80, fontWeight: 900, color}}>{hanja}</span>
      <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 500, color: isNavy ? 'rgba(255,255,255,0.7)' : 'rgba(12,36,97,0.65)'}}>({korean})</span>
    </div>
  );

  return (
    <AbsoluteFill style={{
      background: isNavy
        ? `linear-gradient(135deg, ${NAVY2} 0%, ${NAVY} 60%, #1A3E8A 100%)`
        : BG_LIGHT,
      opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '60px 100px', gap: 36,
    }}>
      {isNavy && (
        <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 70% 50%, rgba(74,144,217,0.10) 0%, transparent 60%)'}} />
      )}

      {/* 제목 */}
      <div style={{
        opacity: titleOp,
        fontFamily: FONT,
        color: isNavy ? GOLD : NAVY,
        fontSize: 52,
        fontWeight: 800,
        letterSpacing: 4,
      }}>
        운동 · 목욕 방식
      </div>

      {/* 두 박스 */}
      <div style={{display: 'flex', gap: 40, width: '100%'}}>

        {/* 교감신경 항진형 */}
        <div style={{
          flex: 1, opacity: leftOp,
          border: `3px solid ${SKY}`,
          borderRadius: 20, padding: '36px 32px',
          backgroundColor: isNavy ? `${SKY}18` : WHITE,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
          boxShadow: isNavy ? 'none' : '0 6px 24px rgba(74,144,217,0.12)',
        }}>
          <div style={{fontFamily: FONT, color: SKY, fontSize: 34, fontWeight: 700, letterSpacing: 2}}>
            교감신경 항진형
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center'}}>
            <BoxItem hanja="金" korean="금" color={SKY} />
            <BoxItem hanja="水" korean="수" color={SKY} />
          </div>
        </div>

        {/* 부교감신경 항진형 */}
        <div style={{
          flex: 1, opacity: rightOp,
          border: `3px solid ${GOLD}`,
          borderRadius: 20, padding: '36px 32px',
          backgroundColor: isNavy ? `${GOLD}18` : WHITE,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
          boxShadow: isNavy ? 'none' : '0 6px 24px rgba(201,162,39,0.12)',
        }}>
          <div style={{fontFamily: FONT, color: GOLD, fontSize: 34, fontWeight: 700, letterSpacing: 2}}>
            부교감신경 항진형
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center'}}>
            <BoxItem hanja="木" korean="목" color={GOLD} />
            <BoxItem hanja="土" korean="토" color={GOLD} />
          </div>
        </div>
      </div>

      <SlideDecorations isDark={isNavy} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  CompareBoxesSlide — 현대영양학 vs 8체질의학 비교
// ═══════════════════════════════════════════════════════════════════════════════
const CompareBoxesSlideView: React.FC<{slide: CompareBoxesSlide}> = ({slide}) => {
  const frame = useCurrentFrame();
  const opacity = useSlideFade();

  const badgeOp = interpolate(frame, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const leftOp  = interpolate(Math.max(0, frame - 12), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const rightOp = interpolate(Math.max(0, frame - 24), [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const vsOp    = interpolate(Math.max(0, frame - 36), [0, 14], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{
      backgroundColor: BG_LIGHT, opacity,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '72px 120px', gap: 32,
    }}>
      {/* 뱃지 */}
      {slide.badge && (
        <div style={{opacity: badgeOp, display: 'flex', justifyContent: 'center'}}>
          <span style={{fontFamily: FONT, backgroundColor: GOLD, color: NAVY, fontSize: 36, fontWeight: 700, letterSpacing: 2, padding: '8px 32px', borderRadius: 100}}>
            {slide.badge}
          </span>
        </div>
      )}

      {/* 비교 박스 */}
      <div style={{display: 'flex', gap: 36, width: '100%', alignItems: 'stretch', position: 'relative'}}>

        {/* 현대영양학 */}
        <div style={{
          flex: 1, opacity: leftOp,
          border: `3px solid ${NAVY}`,
          borderRadius: 20, padding: '40px 48px',
          backgroundColor: WHITE,
          display: 'flex', flexDirection: 'column', gap: 20,
          boxShadow: '0 8px 30px rgba(12,36,97,0.08)',
        }}>
          <div style={{fontFamily: FONT, color: NAVY, fontSize: 50, fontWeight: 800, textAlign: 'center', borderBottom: `2px solid ${NAVY}20`, paddingBottom: 16}}>
            현대 영양학
          </div>
          <div style={{fontFamily: FONT, color: NAVY, fontSize: 46, fontWeight: 500, lineHeight: 1.8, textAlign: 'center', opacity: 0.8}}>
            &ldquo;골고루 먹어라&rdquo;
          </div>
          <div style={{fontFamily: FONT, color: 'rgba(12,36,97,0.55)', fontSize: 38, lineHeight: 1.7, textAlign: 'center'}}>
            모든 사람에게<br />동일한 기준 적용
          </div>
        </div>

        {/* VS */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: vsOp, width: 72, flexShrink: 0,
        }}>
          <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 900, color: GOLD}}>VS</span>
        </div>

        {/* 8체질의학 */}
        <div style={{
          flex: 1, opacity: rightOp,
          border: `3px solid ${SKY}`,
          borderRadius: 20, padding: '40px 48px',
          backgroundColor: WHITE,
          display: 'flex', flexDirection: 'column', gap: 20,
          boxShadow: '0 8px 30px rgba(74,144,217,0.12)',
        }}>
          <div style={{fontFamily: FONT, color: SKY, fontSize: 50, fontWeight: 800, textAlign: 'center', borderBottom: `2px solid ${SKY}40`, paddingBottom: 16}}>
            8체질의학
          </div>
          <div style={{fontFamily: FONT, color: NAVY, fontSize: 46, fontWeight: 500, lineHeight: 1.8, textAlign: 'center', opacity: 0.8}}>
            &ldquo;체질마다 다르다&rdquo;
          </div>
          <div style={{fontFamily: FONT, color: 'rgba(12,36,97,0.55)', fontSize: 38, lineHeight: 1.7, textAlign: 'center'}}>
            개인의 장기 구조에<br />맞는 음식이 따로 있음
          </div>
        </div>
      </div>

      <SlideDecorations isDark={false} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  슬라이드 라우터
// ═══════════════════════════════════════════════════════════════════════════════
const SlideRouter: React.FC<{slide: Slide}> = ({slide}) => {
  switch (slide.type) {
    case 'bar-chart-anim': return <BarChartAnimSlideView slide={slide} />;
    case 'icon-scene':     return <IconSceneSlideView    slide={slide} />;
    case 'nerve-compare':  return <NerveCompareSlideView slide={slide} />;
    case 'compare-boxes':  return <CompareBoxesSlideView slide={slide} />;
    default:               return <SlideView slide={slide as DefaultSlide} />;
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
