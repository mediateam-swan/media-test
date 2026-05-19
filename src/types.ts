export interface EpisodeConfig {
  number: number;
  title: string;
  subtitle: string;
  narrationFile: string;
  contentEndSec: number;
  slides: Slide[];
}

export interface SlideElement {
  type: 'title' | 'subtitle' | 'body' | 'box' | 'badge' | 'highlight' | 'divider';
  text?: string;
  color?: 'navy' | 'gold' | 'sky' | 'white' | 'red';
  sec: number;
  align?: 'left' | 'center' | 'right';
}

export interface DefaultSlide {
  type?: 'default';
  durationSec: number;
  bg?: 'navy' | 'white';
  elements: SlideElement[];
}

export interface BarChartAnimSlide {
  type: 'bar-chart-anim';
  durationSec: number;
  transitionSec: number;
}

export interface IconSceneSlide {
  type: 'icon-scene';
  durationSec: number;
  elements: SlideElement[];
}

export interface NerveCompareSlide {
  type: 'nerve-compare';
  durationSec: number;
  bg?: 'navy' | 'white';
}

export interface CompareBoxesSlide {
  type: 'compare-boxes';
  durationSec: number;
  badge?: string;
}

export type Slide =
  | DefaultSlide
  | BarChartAnimSlide
  | IconSceneSlide
  | NerveCompareSlide
  | CompareBoxesSlide;
