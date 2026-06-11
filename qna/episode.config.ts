import type {QnaEpisodeConfig} from './types';

// 나레이션: qnanarration1.mp3 (219s)
// slides 합계 219s → contentEndSec = 9 + 219 = 228

const episode: QnaEpisodeConfig = {
  number:        1,
  title:         '강한 장기는 병 안 걸리나요?',
  subtitle:      '최강·최약 장기에 대한 오해 풀기',
  narrationFile: 'qnanarration1.mp3',
  contentEndSec: 228,

  slides: [

    // ①  abs  9–17s  (8s)
    { type: 'curiosity-intro', durationSec: 8 },

    // ②  abs 17–24s  (7s)
    {
      type: 'qa-opening',
      durationSec: 7,
      mainQuestion: '강한 장기는\n병 안 걸리나요?',
      subtext: '최강·최약 장기에 대한 오해 풀기',
    },

    // ③  abs 24–40s (16s)
    {
      type: 'myth-bubbles',
      durationSec: 16,
      myths: ['강한 장기는\n병에 안 걸리나요?', '약한 장기면\n이미 망가진 건가요?'],
      conclusion: '결론 : 둘 다 아니에요',
    },

    // ④  abs 40–45s  (5s)
    { type: 'section-header', durationSec: 5, badge: '오해 ①', headline: '강하다 = 무조건 건강하다?' },

    // ⑤  abs 45–55s (10s)
    { type: 'organ-chart-static', durationSec: 10 },

    // ⑥  abs 55–70s (15s)
    { type: 'analogy-flip', durationSec: 15, transitionSec: 8 },

    // ⑦  abs 70–91s (21s)
    { type: 'case-study', durationSec: 21 },

    // ⑧  abs 91–107s (16s) — 🥩 팝업(+9s), 과열 전환(+13s)
    {
      type: 'organ-overload-food',
      durationSec: 16,
      meatPopSec:  9,
      overloadSec: 13,
    },

    // ⑨  abs 107–110s (3s) — 강한 장기도 병든다
    {
      durationSec: 3,
      bg: 'dark',
      elements: [
        {type: 'highlight', text: '강한 장기도\n충분히 병들 수 있어요', color: 'red', sec: 0.3},
      ],
    },

    // ⑩  abs 110–117s (7s) — 오해 ② 헤더 + ❌
    { type: 'section-header', durationSec: 7, badge: '오해 ②', headline: '약하다 = 이미 망가졌다?' },

    // ⑪  abs 117–138s (21s) — 약하다 개념 설명
    {
      durationSec: 21,
      bg: 'white',
      elements: [
        {type: 'badge',     text: '진실',                                          color: 'emerald', sec: 0},
        {type: 'highlight', text: '선천적으로 기능 에너지가\n작게 설정된 것',      color: 'dark',    sec: 0.8},
        {type: 'body',      text: "그 체질에게 가장 자연스럽고\n건강한 상태예요",  sec: 6},
        {type: 'box',       text: "이것이 '적불균형(適不均衡)'",                   color: 'emerald', sec: 10},
      ],
    },

    // ⑫  abs 138–164s (26s) — 금음체질 인포그래픽
    { type: 'kumeum-constitution', durationSec: 26 },

    // ⑬  abs 164–180s (16s) — 토양체질 인포그래픽
    { type: 'toyang-constitution', durationSec: 16 },

    // ⑭  abs 180–199s (19s) — 정리 카드
    { type: 'summary-cards', durationSec: 19 },

    // ⑮  abs 199–213s (14s) — 질병 발생 조건
    {
      durationSec: 14,
      bg: 'dark',
      elements: [
        {type: 'badge',     text: '질병 발생 조건',                                     color: 'gold',    sec: 0},
        {type: 'divider',                                                                sec: 0.5},
        {type: 'highlight', text: '장기가 강하거나 약해서가 아니에요',                  color: 'white',   sec: 1},
        {type: 'body',      text: '불균형이 정상 범위를 넘어\n너무 심하게 벌어질 때\n그때 병이 오는 거예요', sec: 6},
      ],
    },

    // ⑯  abs 213–228s (15s) — 마무리
    {
      durationSec: 15,
      bg: 'dark',
      elements: [
        {type: 'badge',     text: 'Q&A',                              color: 'emerald', sec: 0},
        {type: 'highlight', text: '궁금한 점은 댓글로 남겨주세요',   color: 'white',   sec: 0.5},
        {type: 'body',      text: '다음 시간에 만나요!',              sec: 5},
      ],
    },

  ],
};

export default episode;
