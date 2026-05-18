/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  8체질의학회 유튜브 영상 템플릿 — 에피소드 설정                      ║
 * ║  새 영상을 만들 때는 이 파일과 public/narration.wav 만 교체하세요.   ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * ┌─ 콘텐츠 작성 법칙 ─────────────────────────────────────────────┐
 * │  [텍스트]                                                       │
 * │  ① 한 문장(한 줄)에 최대 6단어 이하                              │
 * │  ② 한 슬라이드에 텍스트 6줄 이하                                 │
 * │  ③ 한 슬라이드에 핵심 메시지 하나                                 │
 * │  ④ 텍스트가 많으면 다음 슬라이드로 분리                            │
 * │                                                                 │
 * │  [글자 크기] ※ 인트로·아웃트로에는 미적용                          │
 * │  ⑤ 슬라이드 제목(title·highlight) : 44pt                        │
 * │  ⑥ 그 외 모든 텍스트 : 24pt 이상                                 │
 * │                                                                 │
 * │  [나레이션 싱크]                                                  │
 * │  ⑦ durationSec : 해당 구간 나레이션 길이에 맞춤                   │
 * │  ⑧ sec : 나레이션에서 해당 내용이 언급되는 시각에 맞춤              │
 * └────────────────────────────────────────────────────────────────┘
 *
 * [슬라이드 구성]
 *  slides 배열에 슬라이드를 추가합니다.
 *  elements 배열에 요소를 추가하고, sec로 팝인 시각을 지정합니다.
 *
 * [요소 타입]
 *  title     — 대형 제목 (72px)
 *  subtitle  — 중형 부제목 (48px)
 *  body      — 본문 텍스트 (38px, \n 줄바꿈)
 *  box       — 사각 박스 팝업 (테두리 + 연한 배경)
 *  badge     — 소형 뱃지 (pill 형태)
 *  highlight — 강조 문구 (50px, 기본 금색)
 *  divider   — 금색 구분선
 *
 * [색상]  'gold' | 'sky' | 'white' | 'navy' | 'red'
 *
 * [bg]  'white'(기본, 밝은 배경) | 'navy'(강조·전환·결론에만 사용)
 *
 * [contentEndSec]  인트로4s + 타이틀5s + 나레이션(초) = contentEndSec
 */

import type {EpisodeConfig} from '../src/types';

const episode: EpisodeConfig = {

  number:        2,
  title:         '질병은 왜 발생하는가',
  subtitle:      '과불균형의 원리와 맞춤형 섭생법',
  narrationFile: 'narration.wav',
  contentEndSec: 194,   // 9 + 185

  // ── 슬라이드 목록 ─────────────────────────────────────────────────
  // durationSec 합계 = contentEndSec - 9 = 185
  // ★ navy = 전환·강조·결론 슬라이드만 사용
  slides: [

    // ① 전환 (6s) ★
    {
      durationSec: 6,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '지난 강의 복습',          color: 'gold', sec: 0},
        {type: 'title',     text: '질병은 왜 발생하는가?',                   sec: 0.5},
      ],
    },

    // ② 과불균형 — 메커니즘 (18s)
    {
      durationSec: 18,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '과불균형 (過不均衡)',       color: 'gold', sec: 0},
        {type: 'body',      text: '체질에 맞지 않는 음식을 반복하면',         sec: 1},
        {type: 'box',       text: '강한 장기 → 더욱 강해짐',  color: 'sky',  sec: 5},
        {type: 'box',       text: '약한 장기 → 더욱 약해짐',  color: 'gold', sec: 9},
      ],
    },

    // ③ 질병의 근본 원인 (10s) ★
    {
      durationSec: 10,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '질병의 시작',              color: 'gold', sec: 0},
        {type: 'highlight', text: '몸 안의 질서가\n먼저 무너진다',            sec: 0.5},
      ],
    },

    // ④ 음식이 핵심 원인 (15s)
    {
      durationSec: 15,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '맞춤형 섭생',              color: 'gold', sec: 0},
        {type: 'body',      text: '현대 영양학: "골고루 먹어라"',             sec: 1},
        {type: 'body',      text: '8체질의학: "체질마다 다르다"',             sec: 5},
      ],
    },

    // ⑤ 핵심 메시지 (10s) ★
    {
      durationSec: 10,
      bg: 'navy',
      elements: [
        {type: 'highlight', text: '내게 약인 음식이\n당신에겐 독이 된다',                      sec: 0},
      ],
    },

    // ⑥ 목양·목음체질 식이 (20s)
    {
      durationSec: 20,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '목양 · 목음체질',          color: 'sky',  sec: 0},
        {type: 'title',     text: '육식을 꼭 먹어야 합니다',                  sec: 0.5},
        {type: 'box',       text: '담즙 생산이 왕성합니다',    color: 'sky',  sec: 5},
        {type: 'box',       text: '고기로 약한 폐를 보강합니다', color: 'sky', sec: 10},
      ],
    },

    // ⑦ 금양·금음체질 식이 (20s)
    {
      durationSec: 20,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '금양 · 금음체질',          color: 'gold', sec: 0},
        {type: 'title',     text: '육식을 끊어야 합니다',                     sec: 0.5},
        {type: 'box',       text: '강한 장기가 더 팽창합니다', color: 'gold', sec: 5},
        {type: 'box',       text: '알레르기 · 근육 질환 위험', color: 'red',  sec: 10},
        {type: 'body',      text: '생선과 채소를 주식으로',                    sec: 14},
      ],
    },

    // ⑧ 음식 결론 (10s) ★
    {
      durationSec: 10,
      bg: 'navy',
      elements: [
        {type: 'highlight', text: '체질에 맞는 음식이 약이다',                sec: 0},
      ],
    },

    // ⑨ 두 그룹 소개 (12s)
    {
      durationSec: 12,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '운동 · 목욕 방식',         color: 'gold', sec: 0},
        {type: 'body',      text: '8체질은 두 그룹으로 나뉩니다',             sec: 1},
        {type: 'divider',                                                     sec: 4},
      ],
    },

    // ⑩ 부교감신경 그룹 (16s)
    {
      durationSec: 16,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '목양 · 목음 · 토양 · 토음', color: 'sky', sec: 0},
        {type: 'subtitle',  text: '속열이 많은 체질',          color: 'sky',  sec: 0.5},
        {type: 'box',       text: '사우나 · 온수욕으로 땀 배출', color: 'sky', sec: 4},
        {type: 'body',      text: '속열이 빠지며 몸이 회복됩니다',            sec: 9},
      ],
    },

    // ⑪ 교감신경 그룹 (16s)
    {
      durationSec: 16,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '금양 · 금음 · 수양 · 수음', color: 'gold', sec: 0},
        {type: 'subtitle',  text: '겉열이 많은 체질',          color: 'gold', sec: 0.5},
        {type: 'box',       text: '냉수마찰 · 수영이 맞습니다', color: 'gold', sec: 4},
        {type: 'body',      text: '사우나는 오히려 독이 됩니다',              sec: 9},
      ],
    },

    // ⑫ 운동·목욕 결론 (12s)
    {
      durationSec: 12,
      bg: 'white',
      elements: [
        {type: 'highlight', text: '체질에 맞지 않는 건강법은\n몸을 더 망가뜨립니다',           sec: 0},
      ],
    },

    // ⑬ 마무리 결론 (20s) ★
    {
      durationSec: 20,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '8체질의학의 치료',          color: 'gold', sec: 0},
        {type: 'divider',                                                     sec: 0.5},
        {type: 'title',     text: '증상 제거가 아닙니다',                      sec: 1},
        {type: 'highlight', text: '무너진 질서를 되돌리는 것',                  sec: 5},
        {type: 'box',       text: '예방이자 원인 치료입니다',   color: 'gold', sec: 12},
      ],
    },

  ],
};

export default episode;
