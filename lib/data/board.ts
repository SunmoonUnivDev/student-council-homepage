export const BOARD_CATEGORIES = ['시설', '전산', '기숙사', '생활', '학사', '기타'] as const;
/** 접수 폼에서만 고를 수 있는 분류까지 포함 */
export const FORM_CATEGORIES = ['시설', '전산', '기숙사', '생활', '학사', '제휴', '기타'] as const;

export type BoardStatus = '답변 완료' | '처리 중' | '답변 대기';

export type BoardPost = {
  no: number;
  category: (typeof BOARD_CATEGORIES)[number];
  title: string;
  author: string;
  date: string;
  views: number;
  status: BoardStatus;
  locked?: boolean;
  body?: string;
  answer?: { date: string; intro: string; school: string; next: string };
};

const INTRO = '제1차 전체학생대표자회의 안건으로 학교에 전달했고, 담당 부서에서 아래와 같이 회신했습니다.';

/** 화면 확인용 예시 글. 백엔드를 붙이면 CMS 데이터로 바뀐다. */
export const POSTS: BoardPost[] = [
  {
    no: 44,
    category: '전산',
    title: '강의실 와이파이가 수업 중에 자꾸 끊겨요',
    author: '이*현',
    date: '2026.12.18',
    views: 312,
    status: '답변 완료',
    body: '전공 수업과 과제 때문에 강의실에서 노트북을 자주 쓰는데, 와이파이가 수업 중에 자꾸 끊겨서 수업을 따라가기 어렵습니다. 자연관과 본관 강의실 와이파이 상태를 점검해 주세요.',
    answer: {
      date: '2026.12.20',
      intro:
        '제1차 전체학생대표자회의 안건으로 학교에 전달했고, 정보통신처에서 아래와 같이 회신했습니다.',
      school: '2027학년도 교내 와이파이 증설을 위해 예산을 신청했습니다.',
      next: '예산 확정 여부와 설치 대상 건물, 설치 일정을 확인할 예정입니다.',
    },
  },
  {
    no: 43,
    category: '기숙사',
    title: '기숙사 공용 세탁실 건조기 고장',
    author: '박*진',
    date: '2026.12.17',
    views: 41,
    status: '처리 중',
    locked: true,
  },
  {
    no: 42,
    category: '시설',
    title: '산학협력단 1층 라운지 충전기 수리 요청',
    author: '최*아',
    date: '2026.12.15',
    views: 96,
    status: '답변 완료',
    body: '산학협력단 1층 라운지에 있는 충전기가 작동하지 않습니다. 쉬는 시간에 많이 쓰는 곳이라 점검과 수리를 부탁드립니다.',
    answer: {
      date: '2026.12.17',
      intro: INTRO,
      school: '시설을 점검한 뒤 보수할 예정입니다.',
      next: '점검 결과와 보수 일정을 확인할 예정입니다.',
    },
  },
  {
    no: 41,
    category: '시설',
    title: '보건관 4층 로비 책상과 의자 교체',
    author: '정*우',
    date: '2026.12.12',
    views: 73,
    status: '처리 중',
    body: '보건관 4층 로비의 책상과 의자가 낡아서 오래 앉아 있기 불편합니다. 교체를 검토해 주세요.',
  },
  {
    no: 40,
    category: '시설',
    title: '공대 운동장 앞 밤길 조명이 너무 어두워요',
    author: '김*린',
    date: '2026.12.10',
    views: 18,
    status: '답변 완료',
    locked: true,
  },
  {
    no: 39,
    category: '생활',
    title: '자연관 강의실 방충과 방역 요청',
    author: '한*수',
    date: '2026.12.08',
    views: 134,
    status: '답변 완료',
    body: '자연관 강의실에 벌레가 자주 들어옵니다. 방충망 점검과 방역을 부탁드립니다.',
    answer: {
      date: '2026.12.10',
      intro: INTRO,
      school: '방충망 교체 사업과 방역 소독을 마쳤습니다.',
      next: '같은 불편이 다시 생기면 건의 게시판에 알려 주세요.',
    },
  },
  {
    no: 38,
    category: '학사',
    title: '계절학기 수강 신청 기간 문의',
    author: '윤*희',
    date: '2026.12.05',
    views: 9,
    status: '답변 대기',
    locked: true,
  },
  {
    no: 37,
    category: '기타',
    title: '학과 학생회 봉사시간 인정 기준 문의',
    author: '강*민',
    date: '2026.12.03',
    views: 27,
    status: '답변 대기',
    body: '학과 학생회 활동도 봉사시간으로 인정되는지, 인정된다면 기준이 무엇인지 궁금합니다.',
  },
];
