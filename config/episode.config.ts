import type {EpisodeConfig} from '../src/types';

const episode: EpisodeConfig = {
  number:        2,
  title:         '질병은 왜 발생하는가',
  subtitle:      '과불균형의 원리와 맞춤형 섭생법',
  narrationFile: 'narration.wav',
  contentEndSec: 195,   // 9 + 186

  // durationSec 합계 = 186
  slides: [

    // ① 9–15s (6s) — 복습: 적절한 불균형 = 건강
    {
      durationSec: 6,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '지난 강의 복습',        color: 'gold', sec: 0},
        {type: 'highlight', text: '적절한 불균형 = 건강',                  sec: 1},
      ],
    },

    // ② 15–20s (5s) — 이번 강의 핵심
    {
      durationSec: 5,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '이번 강의 핵심',        color: 'gold', sec: 0},
        {type: 'highlight', text: '질병은 왜 발생하는가?',                 sec: 0.5},
      ],
    },

    // ③ 20–32s (12s) — 과불균형 메커니즘
    {
      durationSec: 12,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '과불균형 (過不均衡)',    color: 'gold', sec: 0},
        {type: 'body',      text: '체질에 맞지 않는 음식을 반복하면',       sec: 1},
        {type: 'box',       text: '강한 장기 → 더욱 강해짐', color: 'sky', sec: 4},
        {type: 'box',       text: '약한 장기 → 더욱 약해짐', color: 'gold', sec: 8},
      ],
    },

    // ④ 32–46s (14s) — 막대그래프 애니메이션
    {
      type: 'bar-chart-anim',
      durationSec: 14,
      transitionSec: 5,
    },

    // ⑤ 46–55s (9s) — 사람+바이러스 아이콘씬
    {
      type: 'icon-scene',
      durationSec: 9,
      elements: [
        {type: 'badge',     text: '질병의 근본원인',        color: 'gold', sec: 1.5},
        {type: 'highlight', text: '몸 안의 질서가\n먼저 무너진다',           sec: 4},
      ],
    },

    // ⑥ 55–65s (10s) — 질서를 무너뜨리는 가장 큰 원인
    {
      durationSec: 10,
      bg: 'navy',
      elements: [
        {type: 'body',      text: '질서를 무너뜨리는 가장 큰 원인',         sec: 0},
        {type: 'highlight', text: '매일 먹는 음식',                         sec: 3},
      ],
    },

    // ⑦ 65–80s (15s) — 현대영양학 vs 8체질의학 비교박스
    {
      type: 'compare-boxes',
      durationSec: 15,
      badge: '맞춤형 섭생',
    },

    // ⑧ 80–101s (21s) — 목양·목음체질 식이
    {
      durationSec: 21,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '목양 · 목음체질',        color: 'sky',  sec: 0},
        {type: 'title',     text: '육식을 꼭 먹어야 합니다',                sec: 0.5},
        {type: 'box',       text: '담즙 생산이 왕성합니다',  color: 'sky',  sec: 5},
        {type: 'box',       text: '고기로 약한 폐를 보강합니다', color: 'sky', sec: 12},
      ],
    },

    // ⑨ 101–126s (25s) — 금양·금음체질 식이
    {
      durationSec: 25,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '금양 · 금음체질',        color: 'gold', sec: 0},
        {type: 'title',     text: '육식을 끊어야 합니다',                   sec: 0.5},
        {type: 'box',       text: '강한 장기가 더 강해집니다', color: 'gold', sec: 5},
        {type: 'box',       text: '알레르기 · 근육 질환 위험', color: 'red', sec: 10},
        {type: 'body',      text: '생선과 채소를 주식으로',                  sec: 15},
      ],
    },

    // ⑩ 126–133s (7s) — 교감신경 / 부교감신경 비교 (화이트 배경)
    {
      type: 'nerve-compare',
      durationSec: 7,
      bg: 'white',
    },

    // ⑪ 133–149s (16s) — 부교감신경 그룹 (목양·목음·토양·토음)
    {
      durationSec: 16,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '목양 · 목음 · 토양 · 토음', color: 'sky', sec: 0},
        {type: 'subtitle', text: '속열이 많은 체질',           color: 'sky', sec: 0.5},
        {type: 'box',      text: '사우나 · 온수욕으로 땀 배출', color: 'sky', sec: 4},
        {type: 'body',     text: '속열이 빠지며 몸이 회복됩니다',             sec: 9},
      ],
    },

    // ⑫ 149–171s (22s) — 교감신경 그룹 (금양·금음·수양·수음)
    {
      durationSec: 22,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '금양 · 금음 · 수양 · 수음', color: 'gold', sec: 0},
        {type: 'subtitle', text: '겉열이 많은 체질',           color: 'gold', sec: 0.5},
        {type: 'box',      text: '냉수마찰 · 수영이 맞습니다', color: 'gold', sec: 4},
        {type: 'body',     text: '사우나는 오히려 독이 됩니다',               sec: 9},
      ],
    },

    // ⑬ 171–195s (24s) — 마무리 결론 (나레이션 끝까지)
    {
      durationSec: 24,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '8체질의학의 치료',          color: 'gold', sec: 0},
        {type: 'divider',                                                      sec: 0.5},
        {type: 'title',     text: '증상 제거가 아닙니다',                      sec: 1},
        {type: 'highlight', text: '무너진 질서를 되돌리는 것',                  sec: 5},
        {type: 'box',       text: '예방이자 원인 치료입니다',   color: 'gold', sec: 12},
      ],
    },

  ],
};

export default episode;
