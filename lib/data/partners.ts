export const PARTNER_CATEGORIES = ['카페', '외식', '운동', '뷰티'] as const;

export type Partner = {
  slug: string;
  name: string;
  category: (typeof PARTNER_CATEGORIES)[number];
  address: string;
  /** 목록 카드 */
  benefit: string;
  summary: string;
  /** 혜택이 끝나는 날 */
  to: string;
};

const TO = '2026. 12. 31';

export const PARTNERS: Partner[] = [
  {
    slug: 'paikdabang',
    name: '빽다방 아산선문대점',
    category: '카페',
    address: '충남 아산시 탕정면 탕정면로 117',
    benefit: '전 메뉴 10% 할인',
    summary: '10명 이상 단체 이용 · 구성원 인증',
    to: TO,
  },
  {
    slug: 'isaac',
    name: '이삭토스트 지중해마을점',
    category: '외식',
    address: '충남 아산시 탕정면로 46',
    benefit: '단체 주문 10% 할인',
    summary: '메뉴 30개 이상 · 사전 예약 필수',
    to: TO,
  },
  {
    slug: 'nicegym',
    name: '나이스짐 탕정역점',
    category: '운동',
    address: '충남 아산시 탕정면 한들물빛5로 5, 8층',
    benefit: '동반 등록 시 가입비 면제',
    summary: '2인 이상 · 운동복 이용료 면제',
    to: TO,
  },
  {
    slug: 'shinhwajeong',
    name: '신화정 선문대점',
    category: '외식',
    address: '충남 아산시 탕정면 갈산리 150-1 1층',
    benefit: '메뉴당 1,000원 할인',
    summary: '매장 이용 · 현금 또는 계좌이체',
    to: TO,
  },
  {
    slug: 'seogyeong',
    name: '서경 선문대점',
    category: '외식',
    address: '충남 아산시 탕정면 탕정면로 93',
    benefit: '배달비 무료 + 음료 증정',
    summary: '교내 주변 2만 원 이상 전화 주문 등',
    to: TO,
  },
  {
    slug: 'lalajay',
    name: '라라제이네일 탕정점',
    category: '뷰티',
    address: '충남 아산시 탕정면 길산리 48-12',
    benefit: '기본 손젤 33,000원',
    summary: '시술별 혜택가 · 일부 추가 비용 별도',
    to: TO,
  },
  {
    slug: 'dakbal',
    name: '저세상닭발 탕정점',
    category: '외식',
    address: '충남 아산시 탕정면 탕정면로109번길 6 1층',
    benefit: '테이블당 3,000원 할인',
    summary: '결제 시 선문대 구성원 인증',
    to: TO,
  },
  {
    slug: 'kkuseokji',
    name: '꾸석지돌판한우 아산탕정점',
    category: '외식',
    address: '충남 아산시 탕정면 명암리 952-3 1층',
    benefit: '2인 이용 시 음료 1개 제공',
    summary: '학생증 또는 교직원증 제시',
    to: TO,
  },
  {
    slug: 'daedongjip',
    name: '대동집 아산탕정점',
    category: '외식',
    address: '충남 아산시 탕정면 탕정면로8번길 10-11 1동',
    benefit: '인원별 서비스 메뉴 제공',
    summary: '일행 중 선문대 구성원 80% 이상',
    to: TO,
  },
];
