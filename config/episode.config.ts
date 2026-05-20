import type {EpisodeConfig} from '../src/types';

const episode: EpisodeConfig = {
  number:        3,
  title:         '8가지 체질의 특징과 확인법',
  subtitle:      '체질별 특성과 8체질 맥진법',
  narrationFile: 'narration3.mp3',
  contentEndSec: 290,   // 9 + 281

  // durationSec 합계 = 281
  // ★ 나레이션 흐름에 맞게 durationSec 조정 필요
  slides: [

    // ① 9–19s (10s) — 오프닝
    {
      durationSec: 10,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '제 3 강',                  color: 'gold', sec: 0},
        {type: 'highlight', text: '8가지 체질의 특징과\n체질 확인법',          sec: 0.8},
      ],
    },

    // ② 19–47s (28s) — 목양체질
    {
      durationSec: 28,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '① 목양체질 (Hepatonia)',     color: 'sky',  sec: 0},
        {type: 'title',    text: '간 最强  ·  폐 最弱',                        sec: 0.5},
        {type: 'body',     text: '어깨 좁고 허리 굵은 체형\n풍채 좋고 과묵한 편', sec: 6},
        {type: 'box',      text: '땀을 충분히 흘려야 건강\n혈압이 다소 높아도 이 체질의 정상', color: 'sky', sec: 14},
      ],
    },

    // ③ 47–70s (23s) — 목음체질
    {
      durationSec: 23,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '② 목음체질 (Cholecystonia)', color: 'sky',  sec: 0},
        {type: 'title',    text: '담낭 最强  ·  대장 最弱',                    sec: 0.5},
        {type: 'body',     text: '감수성 예민하고 성품이 부드러운 편',           sec: 5},
        {type: 'box',      text: '찬 음식 → 하복부 불편 · 잦은 배변', color: 'gold', sec: 12},
      ],
    },

    // ④ 70–95s (25s) — 토양체질
    {
      durationSec: 25,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '③ 토양체질 (Pancreotonia)',  color: 'gold', sec: 0},
        {type: 'title',    text: '췌장 最强  ·  신장 最弱',                    sec: 0.5},
        {type: 'body',     text: '성격이 급하고 활동적\n소화력 뛰어남',          sec: 5},
        {type: 'box',      text: '매운 음식 · 닭고기 주의',    color: 'red',  sec: 13},
      ],
    },

    // ⑤ 95–116s (21s) — 토음체질
    {
      durationSec: 21,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '④ 토음체질 (Gastrotonia)',   color: 'gold', sec: 0},
        {type: 'title',    text: '위장 最强  ·  방광 最弱',                    sec: 0.5},
        {type: 'body',     text: '8체질 중 가장 드문 체질',                    sec: 5},
        {type: 'box',      text: '페니실린 · 항생제 부작용 각별히 주의', color: 'red', sec: 11},
      ],
    },

    // ⑥ 116–143s (27s) — 금양체질
    {
      durationSec: 27,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '⑤ 금양체질 (Pulmotonia)',    color: 'sky',  sec: 0},
        {type: 'title',    text: '폐 最强  ·  간 最弱',                        sec: 0.5},
        {type: 'body',     text: '창의적이고 주관이 뚜렷함\n비현실적인 상상 즐김', sec: 5},
        {type: 'box',      text: '육식 → 피부 트러블\n약물 부작용 잦음',       color: 'gold', sec: 14},
      ],
    },

    // ⑦ 143–167s (24s) — 금음체질
    {
      durationSec: 24,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '⑥ 금음체질 (Colonotonia)',   color: 'sky',  sec: 0},
        {type: 'title',    text: '대장 最强  ·  담낭 最弱',                    sec: 0.5},
        {type: 'body',     text: '직관력과 전문성이 뛰어남',                    sec: 5},
        {type: 'box',      text: '과도한 육식 → 파킨슨병 · 분노 조절 장애', color: 'red', sec: 12},
      ],
    },

    // ⑧ 167–190s (23s) — 수양체질
    {
      durationSec: 23,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '⑦ 수양체질 (Renotonia)',     color: 'gold', sec: 0},
        {type: 'title',    text: '신장 最强  ·  췌장 最弱',                    sec: 0.5},
        {type: 'body',     text: '완벽주의적 · 꼼꼼 · 의심 많음',              sec: 5},
        {type: 'box',      text: '며칠 변 못봐도 불편함 없음 (독특한 특징)', color: 'sky', sec: 12},
      ],
    },

    // ⑨ 190–212s (22s) — 수음체질
    {
      durationSec: 22,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '⑧ 수음체질 (Vesicotonia)',   color: 'gold', sec: 0},
        {type: 'title',    text: '방광 最强  ·  위장 最弱',                    sec: 0.5},
        {type: 'body',     text: '부드럽고 차분한 성품',                        sec: 5},
        {type: 'box',      text: '소식 · 따뜻한 음식\n폭식 · 찬 음식 금물',   color: 'sky', sec: 11},
      ],
    },

    // ⑩ 212–242s (30s) — 경고
    {
      durationSec: 30,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '주의',                       color: 'red',  sec: 0},
        {type: 'highlight', text: '겉모습만으로 체질을\n단정 짓는 건 위험해요',  sec: 0.8},
        {type: 'body',      text: '"나는 과묵하니까 목양체질?"\n→ 절대 안돼요', sec: 8},
        {type: 'box',       text: '잘못된 체질 판단 → 건강을 해칠 수 있어요', color: 'red', sec: 18},
      ],
    },

    // ⑪ 242–277s (35s) — 맥진법
    {
      durationSec: 35,
      bg: 'white',
      elements: [
        {type: 'badge',    text: '유일한 확진 방법',             color: 'gold', sec: 0},
        {type: 'title',    text: '8체질 맥진법',                                sec: 0.8},
        {type: 'body',     text: '양쪽 손목 요골동맥\n8쌍의 고유한 파동 감별',  sec: 6},
        {type: 'box',      text: '숙련된 한의사 → 체질 진단 → 8체질침 치료', color: 'sky', sec: 16},
        {type: 'highlight', text: '평생 변하지 않는 고도의 진단 기술',           sec: 26},
      ],
    },

    // ⑫ 277–290s (13s) — 결론
    {
      durationSec: 13,
      bg: 'navy',
      elements: [
        {type: 'badge',     text: '8체질의학',                   color: 'gold', sec: 0},
        {type: 'divider',                                                        sec: 0.5},
        {type: 'highlight', text: '명확한 이론\n정밀한 진단\n체계적인 치료',    sec: 1},
      ],
    },

  ],
};

export default episode;
