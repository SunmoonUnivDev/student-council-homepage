import { LINKS } from '../site';

export const FAQ_CATEGORIES = ['건의', '제휴', '행사', '총학생회'] as const;

export type Faq = {
  /** 주소 뒤에 붙는 이름 (/faq#board-write) */
  id: string;
  category: (typeof FAQ_CATEGORIES)[number];
  question: string;
  answer: string;
  link?: { label: string; href: string };
};

export const FAQS: Faq[] = [
  {
    id: 'board-write',
    category: '건의',
    question: '건의는 어떻게 하나요?',
    answer:
      '건의 게시판에서 [건의하기]를 누르고 분류, 제목, 내용을 적으면 됩니다. 지금은 화면 확인용 시안이라 홈페이지로는 접수되지 않으니, 실제 건의는 카카오톡 채널로 보내 주세요.',
    link: { label: '카카오톡 채널 열기', href: LINKS.kakao },
  },
  {
    id: 'board-private',
    category: '건의',
    question: '다른 학생에게 보이지 않게 건의할 수 있나요?',
    answer:
      '글을 쓸 때 공개 설정을 비공개로 고르면 작성자와 총학생회만 내용을 볼 수 있습니다. 공개 글도 이름은 가운데 글자를 가려서 보여 줍니다.',
    link: { label: '건의하기', href: '/board/new' },
  },
  {
    id: 'board-status',
    category: '건의',
    question: '건의가 어떻게 처리되고 있는지 어디서 보나요?',
    answer:
      '건의 게시판 목록에서 글마다 답변 대기, 처리 중, 답변 완료로 표시합니다. 글을 열면 학교 답변과 다음 계획도 볼 수 있습니다.',
    link: { label: '건의 게시판 보기', href: '/board' },
  },
  {
    id: 'partner-proof',
    category: '제휴',
    question: '제휴 혜택을 받으려면 무엇을 보여 줘야 하나요?',
    answer:
      '결제할 때 학생증이나 모바일 학생증처럼 선문대학교 소속을 확인할 수 있는 것을 보여 주세요. 인원이나 예약 조건이 있는 매장도 있으니 방문 전에 매장별 안내를 확인하세요.',
    link: { label: '제휴 혜택 보기', href: '/partners' },
  },
  {
    id: 'partner-who',
    category: '제휴',
    question: '휴학생이나 대학원생도 제휴 혜택을 받을 수 있나요?',
    answer: '네. 재학생뿐 아니라 휴학생, 대학원생, 교직원, 임직원도 이용할 수 있습니다. 매장마다 인원이나 결제 조건이 다르니 매장별 안내를 확인하세요.',
  },
  {
    id: 'partner-map',
    category: '제휴',
    question: '제휴 매장 위치를 한 번에 볼 수 있나요?',
    answer: '총학생회가 만든 네이버 지도에서 제휴 매장을 모아 볼 수 있습니다.',
    link: { label: '네이버 지도 열기', href: LINKS.partnerMap },
  },
  {
    id: 'event-apply',
    category: '행사',
    question: '행사 신청은 어디서 하나요?',
    answer: '행사와 설문에서 원하는 행사를 열어 주세요. 모집 중인 행사에는 신청 버튼이 보이고, 마감된 행사에는 보이지 않습니다.',
    link: { label: '행사와 설문 보기', href: '/events' },
  },
  {
    id: 'event-result',
    category: '행사',
    question: '공모전 결과는 어디서 확인하나요?',
    answer: '행사와 설문에서 해당 공모전을 열면 수상 결과를 볼 수 있습니다.',
    link: { label: '굿즈 공모전 결과 보기', href: '/events/goods-contest' },
  },
  {
    id: 'council-fee',
    category: '총학생회',
    question: '학생회비를 나중에 낼 수 있나요?',
    answer: '네. 등록 기간이 지나도 상시 납부할 수 있습니다. 2026학년도 2학기는 카카오톡 오픈채팅방 「선문대학교 26-2 학생회비 추가납입」에서 신청하며, 필요한 서류는 공지에서 확인해 주세요.',
    link: { label: '추가 납부 안내 보기', href: '/notices/student-fee' },
  },
  {
    id: 'council-minutes',
    category: '총학생회',
    question: '회의 결과를 볼 수 있나요?',
    answer: '전체학생대표자회의와 분야별 회의 결과를 자료실의 회의록에 올립니다.',
    link: { label: '회의록 보기', href: '/minutes' },
  },
  {
    id: 'council-visit',
    category: '총학생회',
    question: '총학생회 사무실은 어디에 있나요?',
    answer: '아산캠퍼스 학생회관 2층 210A호입니다.',
    link: { label: '연락처 보기', href: '/about#contact' },
  },
];
