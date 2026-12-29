import { LINKS } from '../site';

export const NOTICE_FILTERS = ['공지', '보고·결과'] as const;

export type Notice = {
  tag: string;
  filter: (typeof NOTICE_FILTERS)[number];
  title: string;
  month: string;
  /** 사이트 안 화면이면 /로 시작, 아니면 원문 링크 */
  href: string;
};

export const NOTICES: Notice[] = [
  { tag: '공지', filter: '공지', title: '제41대 총학생회 채움 시국선언문', month: '12월', href: '/notices/declaration' },
  { tag: '보고', filter: '보고·결과', title: '제1차 전체학생대표자회의 결과 보고', month: '11월', href: '/notices/assembly-1' },
  { tag: '결과', filter: '보고·결과', title: '해달 프렌즈 굿즈 공모전 수상작 발표', month: '11월', href: '/notices/goods-result' },
  { tag: '복지', filter: '공지', title: '기숙사 생활 개선 회의 결과 안내', month: '11월', href: '/notices/dormitory' },
  { tag: '안내', filter: '공지', title: '2026학년도 2학기 학생회비 추가 납부 안내', month: '9월', href: '/notices/student-fee' },
  { tag: '인터뷰', filter: '보고·결과', title: '김민주 총학생회장이 밝힌 채움의 공약과 목표', month: '8월', href: LINKS.interview },
];

export const SCHEDULE = [
  { date: '11. 09', title: '기숙사 생활 개선 회의', href: '/notices/dormitory' },
  { date: '11. 22', title: '굿즈 디자인 공모 접수 마감', href: '/events/goods-contest' },
  { date: '11. 25', title: '취업 특강 및 네트워킹', href: '/events/career-talk' },
  { date: '12. 31', title: '제휴 업체 9곳 혜택 종료 예정', href: '/partners' },
];

/** 상세 화면이 있는 공지. 사진 설명은 화면 낭독기와 검색을 위한 글이다. */
export const NOTICE_ALTS: Record<string, string[]> = {
  declaration: ['시국선언문 전문. 내용은 아래 글과 같습니다'],
  'assembly-1': [
    '26-2 전학대회 결과 보고 표지',
    '2026-2 전체학생대표자회의 개최. 회의 사진과 주요 논의 내용',
    '건의사항 회신. 안건 1 학과 학생회 봉사시간 및 운영 지원: 부서 협의 완료, 학기당 기본 5시간, 최대 10시간 인정. 안건 2 와이파이 개선: 2027학년도 증설 예산 신청',
    '건의사항 회신. 안건 3 산학협력단 1층 라운지 충전기 수리: 점검 후 보수 예정. 안건 4 보건관 4층 로비 책상 및 의자 교체: 노후 비품 12월 중 교체 예정. 안건 5 공대 운동장 앞 서치라이트 조명 개선: 방학 중 나무 전지 작업 예정',
    '건의사항 회신. 안건 6 자연관 강의실 방충 및 방역: 방충망 교체 검토 중, 연 5회 법정 소독. 안건 7 방학 중 공용 공간 정리정돈: 유학생 오리엔테이션과 간담회에서 안내 예정',
    '함께 해주신 모든 대표자분들께 감사드립니다',
  ],
  'goods-result': [
    '해달프렌즈 굿즈 디자인 공모전 순위 발표 표지',
    '1등 해달이 동전지갑, 275표',
    '2등 해달이 프렌즈 피규어 키링, 255표',
    '3등 해달이 바른자세 응원 인형, 210표',
    '많은 관심과 참여 감사드립니다. 현장 투표판 사진',
  ],
  dormitory: [
    '기숙사 생활 개선 의견 수렴 안내 및 회의 결과 안내 표지',
    '10월 의견 수렴과 11월 9일 기숙사 운영과장 회의 결과 안내',
    '구관 회의 결과. 냉장고 추가 배치, 에어컨 사용 기간 연장, 비상 대응 체계, 방역 강화, 소음 문제, 전자레인지 추가 배치, 온수 공급 개선',
    '신관 회의 결과. 엘리베이터 운행 방식, 유학생 소음과 청결, 여학생동 남성 사감 출입 최소화, 출입 카메라 인식 오류, 기숙사 홈페이지 접속 오류, 택배와 공용 냉장고 도난 방지',
    '신관 회의 결과. 조리실 공간과 전열기구 관리, 곰팡이와 누수, 무단 흡연 단속, 전기요금과 냉난방 사용',
    '학우 여러분의 의견을 기숙사 측에 계속 전달하겠다는 총학생회 복지국 인사',
  ],
  'student-fee': [
    '2026-2 선문대학교 학생회비 추가 납부 안내 표지',
    '추가 납부 기간과 절차, 제출 서류. 등록 기간이 지나도 상시 납부할 수 있습니다',
    '학생경비납입증명서 발급 방법: 포털, 학사종합, 등록/장학, 학생경비납입증명서, 출력, 캡처 후 제출. 추가 납부 문의용 오픈채팅 QR 코드',
  ],
};

export const MINUTES = [
  { title: '제1차 전체학생대표자회의 결과 보고', month: '11월', href: '/notices/assembly-1' },
  { title: '기숙사 생활 개선 회의 결과와 추가 의견 접수', month: '11월', href: '/notices/dormitory' },
];
