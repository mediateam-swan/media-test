export interface QnaEpisodeConfig {
  number: number;
  title: string;
  subtitle: string;
  narrationFile: string;
  contentEndSec: number;
  slides: QnaSlide[];
}

export interface QnaSlideElement {
  type: 'title' | 'subtitle' | 'body' | 'box' | 'badge' | 'highlight' | 'divider';
  text?: string;
  color?: 'dark' | 'gold' | 'emerald' | 'white' | 'red';
  sec: number;
  align?: 'left' | 'center' | 'right';
}

export interface DefaultSlide {
  type?: 'default';
  durationSec: number;
  bg?: 'dark' | 'white';
  elements: QnaSlideElement[];
}

export interface CuriosityIntroSlide {
  type: 'curiosity-intro';
  durationSec: number;
}

export interface QaOpeningSlide {
  type: 'qa-opening';
  durationSec: number;
  mainQuestion: string;
  subtext: string;
}

export interface MythBubblesSlide {
  type: 'myth-bubbles';
  durationSec: number;
  myths: [string, string];
  conclusion: string;
}

export interface SectionHeaderSlide {
  type: 'section-header';
  durationSec: number;
  badge: string;
  headline: string;
}

export interface OrganChartStaticSlide {
  type: 'organ-chart-static';
  durationSec: number;
}

export interface AnalogyFlipSlide {
  type: 'analogy-flip';
  durationSec: number;
  transitionSec: number;
}

export interface CaseStudySlide {
  type: 'case-study';
  durationSec: number;
}

export interface OrganOverloadWithFoodSlide {
  type: 'organ-overload-food';
  durationSec: number;
  meatPopSec: number;
  overloadSec: number;
}

export interface KumeumConstitutionSlide {
  type: 'kumeum-constitution';
  durationSec: number;
}

export interface ToyangConstitutionSlide {
  type: 'toyang-constitution';
  durationSec: number;
}

export interface SummaryCardsSlide {
  type: 'summary-cards';
  durationSec: number;
}

export type QnaSlide =
  | DefaultSlide
  | CuriosityIntroSlide
  | QaOpeningSlide
  | MythBubblesSlide
  | SectionHeaderSlide
  | OrganChartStaticSlide
  | AnalogyFlipSlide
  | CaseStudySlide
  | OrganOverloadWithFoodSlide
  | KumeumConstitutionSlide
  | ToyangConstitutionSlide
  | SummaryCardsSlide;
