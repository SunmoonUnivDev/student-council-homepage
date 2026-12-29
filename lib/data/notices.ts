import { LINKS } from '../site';

const insta = (id: string) => `https://www.instagram.com/sunmoon_41th/p/${id}/`;

export const NOTICE_FILTERS = ['공지', '보고·결과', '행사·모집'] as const;

export type Notice = {
  tag: string;
  filter: (typeof NOTICE_FILTERS)[number];
  title: string;
  month: string;
  /** 사이트 안 화면이면 /로 시작, 아니면 원문 링크 */
  href: string;
};

export const NOTICES: Notice[] = [
  { tag: '공지', filter: '공지', title: '제41대 총학생회 채움 시국선언문', month: '12월', href: insta('Dg4mi_3zEc0') },
  { tag: '보고', filter: '보고·결과', title: '제1차 전체학생대표자회의 결과 보고', month: '11월', href: '/notices/assembly-1' },
  { tag: '결과', filter: '보고·결과', title: '해달 프렌즈 굿즈 공모전 수상작 발표', month: '11월', href: '/events/goods-contest' },
  { tag: '복지', filter: '공지', title: '기숙사 생활 개선 회의 결과 안내', month: '11월', href: '/notices/dormitory' },
  { tag: '모집', filter: '행사·모집', title: '총학생회 × 총동문회 취업 특강 참여자 모집', month: '11월', href: '/events/career-talk' },
  { tag: '행사', filter: '행사·모집', title: '해달 프렌즈 굿즈 디자인 공모전 안내', month: '11월', href: '/events/goods-contest' },
  { tag: '안내', filter: '공지', title: '2026학년도 2학기 학생회비 추가 납부 안내', month: '8월', href: insta('Dcu4db0k9Te') },
  { tag: '인터뷰', filter: '보고·결과', title: '김민주 총학생회장이 밝힌 채움의 공약과 목표', month: '8월', href: LINKS.interview },
];

export const SCHEDULE = [
  { date: '11. 09', title: '기숙사 생활 개선 회의', href: '/notices/dormitory' },
  { date: '11. 22', title: '굿즈 디자인 공모 접수 마감', href: '/events/goods-contest' },
  { date: '11. 25', title: '취업 특강 및 네트워킹', href: '/events/career-talk' },
  { date: '12. 31', title: '제휴 업체 9곳 혜택 종료 예정', href: '/partners' },
];

export type NoticeDetail = {
  slug: string;
  tag: string;
  title: string;
  date: string;
  body: string[];
  table?: {
    title: string;
    rows: { category: string; title: string; note: string; status: string; done?: boolean }[];
    after: string;
  };
  source: string;
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
};

export const NOTICE_DETAILS: NoticeDetail[] = [
  {
    slug: 'assembly-1',
    tag: '보고',
    title: '제1차 전체학생대표자회의 결과 보고',
    date: '2026.11.30',
    body: [
      '2026학년도 2학기 제1차 전체학생대표자회의에서 학과 대표들이 모은 건의 7건을 학교 담당 부서에 전달했고, 부서별 회신을 받았습니다. 안건별 답변과 앞으로 확인할 일정을 정리해 알려드립니다.',
    ],
    table: {
      title: '안건별 학교 회신',
      rows: [
        { category: '전산', title: '교내 와이파이 연결 개선', note: '2027학년도 증설 예산 신청', status: '예산 신청' },
        { category: '시설', title: '산학협력단 1층 라운지 충전기 수리', note: '시설 점검 후 보수 예정', status: '조치 예정' },
        { category: '시설', title: '보건관 4층 로비 책상과 의자 교체', note: '노후 의자 교체 예정, 책상은 추후 검토', status: '검토 중' },
        { category: '시설', title: '공대 운동장 앞 조명 개선', note: '조명을 가리는 나무 확인 후 가지치기 예정', status: '조치 예정' },
        { category: '생활', title: '자연관 강의실 방충 및 방역', note: '방충망 교체 사업과 방역 소독 완료', status: '조치 완료', done: true },
        { category: '생활', title: '방학 중 공용 공간 정리정돈', note: '오리엔테이션과 간담회에서 이용 수칙 안내 예정', status: '안내 예정' },
        { category: '학생자치', title: '학과 학생회 봉사시간 지원', note: '담당 부서 협의 완료, 학기 말 최종 확인 예정', status: '협의 완료', done: true },
      ],
      after:
        '기숙사 공용시설과 생활환경 개선 건은 기숙사 생활 개선 회의에서 따로 다루고 있습니다. 진행 상황은 건의 게시판에서 계속 업데이트합니다.',
    },
    source: insta('DgWM-NWk5ll'),
    prev: { title: '해달 프렌즈 굿즈 공모전 수상작 발표', href: '/events/goods-contest' },
    next: { title: '제41대 총학생회 채움 시국선언문', href: insta('Dg4mi_3zEc0') },
  },
  {
    slug: 'dormitory',
    tag: '복지',
    title: '기숙사 생활 개선 회의 결과 안내',
    date: '2026.11.15',
    body: [
      '기숙사 생활 개선을 위해 학우 여러분께서 전달해 주신 의견과 11월 9일 기숙사 운영과장님과 진행한 회의 결과를 안내드립니다.',
      '지난 10월 12일부터 24일까지 진행한 기숙사 생활 관련 의견 수렴을 통해 구관과 신관의 다양한 불편 사항과 개선 요청을 접수하였습니다. 접수된 의견을 바탕으로 기숙사 측과 논의를 진행하였으며, 건물별 주요 건의 사항에 대한 검토 결과와 향후 조치 계획을 정리하였습니다.',
      '주요 회의 결과 및 개선 계획\n구관과 신관의 시설 및 생활환경 개선, 공용시설 이용 문제, 안전관리 및 생활지도 등 학우 여러분께서 전달해 주신 의견에 대한 논의 결과를 카드뉴스에 담았습니다.',
      '모든 사항이 즉각적으로 개선되기는 어렵지만, 개선이 필요한 부분은 지속적으로 기숙사 측과 협의하며 실질적인 변화로 이어질 수 있도록 노력하겠습니다.',
      '기숙사 생활 중 불편 사항이나 추가로 개선이 필요한 부분이 있다면 2차 의견 접수 폼을 통해 전달해 주세요.',
    ],
    source: insta('DfyUdzcE6yq'),
    prev: { title: '총학생회 × 총동문회 취업 특강 참여자 모집', href: '/events/career-talk' },
    next: { title: '해달 프렌즈 굿즈 공모전 수상작 발표', href: '/events/goods-contest' },
  },
];

export const MINUTES = [
  { title: '제1차 전체학생대표자회의 결과 보고', month: '11월', href: '/notices/assembly-1' },
  { title: '기숙사 생활 개선 회의 결과와 추가 의견 접수', month: '11월', href: '/notices/dormitory' },
];
