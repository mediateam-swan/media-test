export interface EpisodeConfig {
  number: number;
  title: string;
  subtitle: string;
  narrationFile: string;
  /**
   * 나레이션 종료 절대 시각(초)
   * = 9(인트로4s + 타이틀5s) + 나레이션 길이(초)
   */
  contentEndSec: number;
  slides: Slide[];
}

/**
 * 슬라이드 위에 올라오는 요소 하나.
 * sec: 슬라이드 시작 기준, 몇 초 후에 팝인할지.
 */
export interface SlideElement {
  /** title: 대형 제목 / subtitle: 중형 부제목 / body: 본문 / box: 사각 박스 팝업
   *  badge: 소형 뱃지 / highlight: 강조 문구 / divider: 금색 구분선 */
  type: 'title' | 'subtitle' | 'body' | 'box' | 'badge' | 'highlight' | 'divider';
  text?: string;
  color?: 'navy' | 'gold' | 'sky' | 'white' | 'red';
  /** 슬라이드 시작 후 팝인 시각(초) */
  sec: number;
  align?: 'left' | 'center' | 'right';
}

export interface Slide {
  durationSec: number;
  bg?: 'navy' | 'white';   // 기본값: navy
  elements: SlideElement[];
}
