import { LINKS } from '../site';

const insta = (id: string) => `https://www.instagram.com/sunmoon_41th/p/${id}/`;

type Tone = 'done' | 'progress' | 'plan';

export type Pledge = {
  no: string;
  title: string;
  summary: string;
  art: string;
  artSelected?: string;
  works: { name: string; status: string; tone: Tone; note: string }[];
  records: { date: string; title: string; href: string }[];
  emptyNote?: string;
};

export const PLEDGES: Pledge[] = [
  {
    no: '공약 01',
    title: '선문대동제 및 미니 축제',
    summary: '일정 미공개',
    art: '/images/art/festival.svg',
    artSelected: '/images/art/festival-on.svg',
    works: [
      { name: '선문대동제', status: '일정 미공개', tone: 'plan', note: '공개된 개최 일정이 없습니다.' },
      { name: '미니 축제', status: '일정 미공개', tone: 'plan', note: '공개된 개최 일정이 없습니다.' },
    ],
    records: [],
    emptyNote: '아직 공개된 축제 진행 기록이 없습니다.',
  },
  {
    no: '공약 02',
    title: '전산 시스템 개선',
    summary: '와이파이 · 학사 시스템',
    art: '/images/art/wifi.svg',
    works: [
      { name: '교내 와이파이 증설', status: '예산 신청', tone: 'progress', note: '2027학년도 증설 예산을 신청했습니다.' },
      { name: '학사 시스템 개선', status: '설문 종료', tone: 'done', note: '수강신청·e-강의동 개선 의견을 모았습니다.' },
    ],
    records: [
      { date: '11.30', title: '와이파이 증설 예산 신청에 대한 학교 답변', href: '/notices/assembly-1' },
      { date: '09.28', title: '설문 이벤트 당첨자 25명 발표', href: insta('Dd1W_8lE3x8') },
      { date: '09.03', title: '전산 시스템 개선 설문 시작', href: insta('Dc0sWBPk3HP') },
    ],
  },
  {
    no: '공약 03',
    title: '교내 시설 환경 개선',
    summary: '강의동 · 운동장 · 기숙사',
    art: '/images/art/campus.svg',
    works: [
      { name: '자연관 방역', status: '완료', tone: 'done', note: '자연관 방역을 마쳤습니다.' },
      { name: '충전기 점검·보수', status: '예정', tone: 'plan', note: '산학협력단 1층 충전기를 점검할 예정입니다.' },
      { name: '보건관 의자 교체', status: '예정', tone: 'plan', note: '4층 로비 의자 일부를 교체할 예정입니다.' },
      { name: '운동장 조명 개선', status: '예정', tone: 'plan', note: '조명을 가리는 나뭇가지를 정리할 예정입니다.' },
      { name: '기숙사 생활 개선', status: '협의 중', tone: 'progress', note: '기숙사 측과 공용시설·안전 문제를 논의했습니다.' },
    ],
    records: [
      { date: '11.30', title: '자연관 방역 결과와 시설 정비 계획', href: '/notices/assembly-1' },
      { date: '11.15', title: '기숙사 운영과장과의 회의 결과', href: '/notices/dormitory' },
      { date: '10.11', title: '기숙사 생활 의견 접수 일정 안내', href: insta('DeYYbMzE7s2') },
      { date: '09.04', title: '학습·휴게 공간 개선 설문 시작', href: insta('Dc0tCFsk24T') },
    ],
  },
];

/** 이행률 집계 (산정 예시). 완료·진행·기록 없음 순서 */
export const PLEDGE_COUNT = { done: 1, progress: 6, none: 2 };

export const ACTIVITIES = [
  {
    name: '전학대회',
    art: '/images/art/reply.svg',
    note: '학과 대표들이 전달한 건의 7건과 학교 답변',
    links: [
      { label: '학교 답변', href: '/notices/assembly-1' },
      { label: '회의 결과', href: insta('DgWM-NWk5ll') },
      { label: '회장 인터뷰', href: LINKS.interview },
    ],
  },
  {
    name: '학생 제휴',
    art: '/images/art/coupon.svg',
    note: '제휴 매장별 혜택과 이용 조건 안내',
    links: [
      { label: '사업 보고', href: insta('DgWM-NWk5ll') },
      { label: '제휴 혜택', href: '/partners' },
    ],
  },
  {
    name: '굿즈 공모전',
    art: '/images/art/goods.svg',
    note: '해달 프렌즈 굿즈 공모전 수상작 발표',
    links: [
      { label: '수상작 발표', href: insta('DgWMvL_k-qS') },
      { label: '모집 요강', href: '/events/goods-contest' },
    ],
  },
];
