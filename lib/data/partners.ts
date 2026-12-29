export const PARTNER_CATEGORIES = ['카페', '외식', '운동', '뷰티'] as const;

export type Partner = {
  slug: string;
  name: string;
  category: (typeof PARTNER_CATEGORIES)[number];
  address: string;
  /** 목록 카드 */
  benefit: string;
  summary: string;
  /** 상세 왼쪽 카드 */
  condition: string;
  amount: string;
  amountNote: string;
  from: string;
  to: string;
  rows: [label: string, value: string][];
  source: string;
};

const WHO: [string, string] = ['이용 대상', '선문대학교 재학생, 휴학생, 대학원생, 교직원, 임직원'];
const PROOF: [string, string] = [
  '인증 방법',
  '결제 시 학생증, 모바일 학생증, 교직원증, 재직증명서 등 소속 증빙을 보여주세요.',
];
const post = (id: string) => `https://www.instagram.com/sunmoon_41th_partnership/p/${id}/`;
const TO = '2026. 12. 31';

export const PARTNERS: Partner[] = [
  {
    slug: 'paikdabang',
    name: '빽다방 아산선문대점',
    category: '카페',
    address: '충남 아산시 탕정면 탕정면로 117',
    benefit: '전 메뉴 10% 할인',
    summary: '10명 이상 단체 이용 · 구성원 인증',
    condition: '10명 이상 단체 이용',
    amount: '10%',
    amountNote: '전 메뉴 할인',
    from: '2026. 09. 21',
    to: TO,
    rows: [
      WHO,
      ['인원 조건', '10명 이상 단체로 이용할 때 적용됩니다.'],
      PROOF,
      ['문의', '빽다방 아산선문대점 041-541-4836'],
    ],
    source: post('DdjK0gVAXEB'),
  },
  {
    slug: 'isaac',
    name: '이삭토스트 지중해마을점',
    category: '외식',
    address: '충남 아산시 탕정면로 46',
    benefit: '단체 주문 10% 할인',
    summary: '메뉴 30개 이상 · 사전 예약 필수',
    condition: '메뉴 30개 이상 사전 예약',
    amount: '10%',
    amountNote: '단체 주문 할인',
    from: '2026. 09. 21',
    to: TO,
    rows: [
      WHO,
      ['혜택 조건', '메뉴 30개 이상 단체 주문 시 10% 할인 (매장 사정상 사전 예약 주문만 적용)'],
      ['추가 혜택', '세트 메뉴 주문 후 네이버 리뷰를 작성하면 10% 할인'],
      PROOF,
      ['문의', '이삭토스트 지중해마을점 041-534-5346'],
    ],
    source: post('DdjK6DbgcNm'),
  },
  {
    slug: 'nicegym',
    name: '나이스짐 탕정역점',
    category: '운동',
    address: '충남 아산시 탕정면 한들물빛5로 5, 8층',
    benefit: '동반 등록 시 가입비 면제',
    summary: '2인 이상 · 운동복 이용료 면제',
    condition: '선착순 60명',
    amount: '13만원',
    amountNote: '3개월 이용권 특별가',
    from: '2026. 09. 21',
    to: TO,
    rows: [
      WHO,
      ['특별가', '3개월 13만 원 · 6개월 26만 원 이용권, 각 30명 선착순 (총 60명)'],
      [
        '추가 혜택',
        '2인 이상 함께 등록 시 가입비·운동복 이용료 면제, 락커룸 이용료 50% 할인, 네이버 리뷰 작성 시 수건 3개월 무료 (직원 확인 후)',
      ],
      PROOF,
      ['문의', '나이스짐 탕정역점 010-7151-2804'],
    ],
    source: post('DdjK_rkATvg'),
  },
  {
    slug: 'shinhwajeong',
    name: '신화정 선문대점',
    category: '외식',
    address: '충남 아산시 탕정면 갈산리 150-1 1층',
    benefit: '메뉴당 1,000원 할인',
    summary: '매장 이용 · 현금 또는 계좌이체',
    condition: '현금 · 계좌이체 결제',
    amount: '1,000원',
    amountNote: '메뉴 1개당 할인',
    from: '2026. 10. 30',
    to: TO,
    rows: [
      WHO,
      [
        '매장 할인',
        '매장에서 현금 또는 계좌이체로 결제하면 메뉴 1개당 1,000원 할인 (예: 메뉴 2개면 2,000원 차감, 세트 메뉴 제외)',
      ],
      [
        '배달 혜택',
        '전화로 20,000원 이상 주문 시 무료 배달 + 500mL 음료 1종 증정 (선문대 주변, 현금·계좌이체 결제)',
      ],
      ['홀 서비스', '홀에서 40,000원 이상 주문 시 군만두 서비스'],
      ['문의', '신화정 선문대점 041-541-2263'],
    ],
    source: post('DfJ2KPboOzq'),
  },
  {
    slug: 'seogyeong',
    name: '서경 선문대점',
    category: '외식',
    address: '충남 아산시 탕정면 탕정면로 93',
    benefit: '배달비 무료 + 음료 증정',
    summary: '교내 주변 2만 원 이상 전화 주문 등',
    condition: '현금 · 계좌이체 결제',
    amount: '1,000원',
    amountNote: '메뉴 1개당 할인',
    from: '2026. 10. 28',
    to: TO,
    rows: [
      WHO,
      [
        '매장 할인',
        '매장에서 현금 또는 계좌이체로 한 명이 결제하면 메뉴 1개당 1,000원 할인 (세트 메뉴, 한그릇 두가지 메뉴 제외)',
      ],
      [
        '배달 혜택',
        '전화로 20,000원 이상 주문 시 무료 배달 + 500mL 음료 1종 증정 (선문대 주변, 현금·계좌이체 결제)',
      ],
      ['홀 서비스', '홀에서 40,000원 이상 주문 시 군만두 서비스'],
      ['문의', '서경 선문대점 041-532-2374'],
    ],
    source: post('DfI7dX0ATdc'),
  },
  {
    slug: 'lalajay',
    name: '라라제이네일 탕정점',
    category: '뷰티',
    address: '충남 아산시 탕정면 길산리 48-12',
    benefit: '기본 손젤 33,000원',
    summary: '시술별 혜택가 · 일부 추가 비용 별도',
    condition: '제휴 시술 혜택가',
    amount: '33,000원',
    amountNote: '기본 손젤',
    from: '2026. 11. 11',
    to: TO,
    rows: [
      ['혜택가', '기본 손젤 33,000원 · 발젤 43,000원 · 풀글리터 50,000원 · 자석젤·파우더 55,000원'],
      ['연장 할인', '디자이너 지정(연장) 원컬러 80,000원 · 자석젤 100,000원'],
      [
        '추가 혜택',
        '네이버 리뷰 작성 시 풀글리터·자석젤·파우더 5,000원 추가 할인. 신규 방문 고객은 타샵 젤 제거 5,000원 (파츠·연장 제거 별도)',
      ],
      ['중복 적용', '매장 자체 기본 프로모션과 혜택이 중복 적용될 수 있습니다.'],
      ['문의', '라라제이네일 탕정점 0507-1354-4812'],
    ],
    source: post('DfqlCgzAU-Y'),
  },
  {
    slug: 'dakbal',
    name: '저세상닭발 탕정점',
    category: '외식',
    address: '충남 아산시 탕정면 탕정면로109번길 6 1층',
    benefit: '테이블당 3,000원 할인',
    summary: '결제 시 선문대 구성원 인증',
    condition: '결제 시 구성원 인증',
    amount: '3,000원',
    amountNote: '테이블당 할인',
    from: '2026. 10. 27',
    to: TO,
    rows: [
      WHO,
      PROOF,
      [
        '추가 혜택',
        '인스타그램 팔로우·태그 후 스토리 게시 또는 네이버 플레이스 리뷰 작성 시 2인 이상 음료수 · 3인 이상 감자튀김 · 4인 이상 물만두계란탕',
      ],
      ['문의', '저세상닭발 탕정점 0507-1385-1477'],
    ],
    source: post('DfI7UGuAXwH'),
  },
  {
    slug: 'kkuseokji',
    name: '꾸석지돌판한우 아산탕정점',
    category: '외식',
    address: '충남 아산시 탕정면 명암리 952-3 1층',
    benefit: '2인 이용 시 음료 1개 제공',
    summary: '학생증 또는 교직원증 제시',
    condition: '3~4인 이상 방문',
    amount: '1인분',
    amountNote: '차돌박이 제공',
    from: '2026. 11. 05',
    to: TO,
    rows: [
      WHO,
      ['인원별 혜택', '2인 방문 시 테이블당 음료 1개 · 3~4인 이상 방문 시 차돌박이 1인분'],
      ['인증 방법', '결제 시 학생증 또는 교직원증을 보여주세요.'],
      ['중복 적용', '리뷰·SNS 이벤트 등 매장 자체 프로모션과 중복 적용 가능'],
      ['문의', '꾸석지돌판한우 아산탕정점 041-533-9291'],
    ],
    source: post('DfisAn-gWQi'),
  },
  {
    slug: 'daedongjip',
    name: '대동집 아산탕정점',
    category: '외식',
    address: '충남 아산시 탕정면 탕정면로8번길 10-11 1동',
    benefit: '인원별 서비스 메뉴 제공',
    summary: '일행 중 선문대 구성원 80% 이상',
    condition: '6인 이상 방문',
    amount: '1개',
    amountNote: '파전 · 김치전 서비스',
    from: '2026. 10. 30',
    to: TO,
    rows: [
      ['이용 조건', '일행 중 선문대 구성원이 80% 이상일 때 적용됩니다.'],
      ['인원별 혜택', '5인 이하 감자튀김 · 6인 이상 파전/김치전 중 1개 (6인 단위, 12인이면 2개)'],
      ['생일 할인', '생일자 테이블 10% 할인 (생일 전후 3일, 신분증 제시). 인원별 이벤트와 중복 불가'],
      ['문의', '대동집 아산탕정점 041-542-4488'],
    ],
    source: post('Df1sm3WIIIx'),
  },
];
