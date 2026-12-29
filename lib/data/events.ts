export const EVENT_FILTERS = ['모집 중', '결과 발표', '종료'] as const;

export type EventItem = {
  type: string;
  title: string;
  meta: string;
  badge: string;
  filter: (typeof EVENT_FILTERS)[number];
  image: string;
  imageAlt: string;
  href: string;
};

export const EVENTS: EventItem[] = [
  {
    type: '공모전',
    title: '해달 프렌즈 굿즈 디자인 공모전',
    meta: '11. 01 – 11. 22 · 재학생 누구나',
    badge: '결과 발표',
    filter: '결과 발표',
    image: '/images/events/goods.webp',
    imageAlt: '해달프렌즈 굿즈 디자인 공모전 포스터',
    href: '/events/goods-contest',
  },
  {
    type: '설문조사',
    title: '기숙사 생활 개선 의견 수렴',
    meta: '11. 16 – 11. 22 · 기숙사 거주 학생',
    badge: '접수 종료',
    filter: '종료',
    image: '/images/events/dorm.webp',
    imageAlt: '기숙사 생활 개선 의견 수렴 안내 포스터',
    href: '/notices/dormitory',
  },
  {
    type: '특강',
    title: '선배와 함께하는 취업 특강',
    meta: '11. 25 · 원화관 434호 · 선착순 70명',
    badge: '행사 종료',
    filter: '종료',
    image: '/images/events/career.webp',
    imageAlt: '2026-2 취업특강 참여자 모집 안내 포스터',
    href: '/events/career-talk',
  },
];

export type EventDetail = {
  slug: string;
  title: string;
  description: string;
  badge: string;
  /** 모집 중일 때만 신청 버튼이 보인다 */
  open: boolean;
  applyUrl?: string;
  period: string;
  image: string;
  imageAlt: string;
  winners?: { rank: string; name: string }[];
  winnersNote?: string;
  infoTitle: string;
  info: [label: string, value: string][];
  note?: string;
  source: { label: string; href: string };
};

export const EVENT_DETAILS: EventDetail[] = [
  {
    slug: 'goods-contest',
    title: '해달 프렌즈 굿즈 디자인 공모전',
    description: '학생 현장 투표로 선정된 수상작 세 점을 소개합니다.',
    badge: '결과 발표',
    open: false,
    period: '접수 11. 01 – 11. 22 / 현장 투표 11. 24 – 11. 26',
    image: '/images/events/goods-result.webp',
    imageAlt: '해달프렌즈 굿즈 디자인 공모전 순위 발표 포스터',
    winners: [
      { rank: '1등', name: '해달이 동전지갑' },
      { rank: '2등', name: '해달이 프렌즈 피규어 키링' },
      { rank: '3등', name: '해달이 바른자세 응원 인형' },
    ],
    winnersNote: '1등 작품은 수상자와 협의를 거쳐 실제 굿즈로 제작할 예정입니다.',
    infoTitle: '모집 요강',
    info: [
      ['주제', '해달 프렌즈 굿즈 디자인 (텀블러, 야구 유니폼, 키링, 말랑이 등)'],
      ['대상', '재학생 누구나'],
      ['접수 기간', '2026. 11. 01 (일) 13:00 – 11. 22 (일) 18:00'],
      ['심사', '100% 학생 현장 투표 (11. 24 – 11. 26, 해달 프렌즈샵 앞)'],
      ['시상', '선정작은 실제 해달샵 굿즈로 제작해 배포·판매'],
    ],
    source: { label: '수상작 발표 원문', href: 'https://www.instagram.com/sunmoon_41th/p/DgWMvL_k-qS/' },
  },
  {
    slug: 'career-talk',
    title: '선배와 함께하는 취업 특강',
    description: '총학생회와 총동문회가 함께 준비한 취업 특강과 네트워킹입니다.',
    badge: '행사 종료',
    open: false,
    applyUrl: 'https://naver.me/xcgtFhE4',
    period: '모집 공지 11. 10 / 행사 11. 25',
    image: '/images/events/career.webp',
    imageAlt: '2026-2 취업특강 참여자 모집 안내 포스터',
    infoTitle: '행사 안내',
    info: [
      ['일시', '2026. 11. 25 (수) 12:30 – 14:00'],
      ['장소', '원화관 434호'],
      ['대상', '선문대학교 재학생'],
      ['모집 인원', '선착순 70명'],
      ['구성', '선문대 졸업 선배의 취업·창업 특강과 네트워킹'],
    ],
    note: '선착순 70명으로 진행합니다. 시작 시간에 맞춰 입실해 주시고, 개인 일정이나 수업이 있으면 중간에 퇴실해도 됩니다.',
    source: { label: '인스타그램 원문', href: 'https://www.instagram.com/sunmoon_41th/p/Dfi-E5Ok-SI/' },
  },
];
