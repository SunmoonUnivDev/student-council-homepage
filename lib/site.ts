export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;

export const LINKS = {
  instagram: 'https://www.instagram.com/sunmoon_41th/',
  partnerInstagram: 'https://www.instagram.com/sunmoon_41th_partnership/',
  kakao: 'https://pf.kakao.com/_CxeJBX',
  linktree: 'https://linktr.ee/chaeum41th',
  partnerMap: 'https://naver.me/FiPIiSvH',
  interview: 'https://press.sunmoon.ac.kr/news/articleView.html?idxno=50474',
  school: 'https://www.sunmoon.ac.kr/',
  portal: 'https://lily.sunmoon.ac.kr/MainPortal2.aspx',
};

export type NavGroup = { label: string; items: { label: string; href: string }[] };

export const NAV: NavGroup[] = [
  {
    label: '총학생회 소개',
    items: [
      { label: '총학생회 소개', href: '/about' },
      { label: '공약 이행', href: '/about/pledges' },
    ],
  },
  { label: '공지사항', items: [{ label: '공지사항', href: '/notices' }] },
  { label: '학생 복지', items: [{ label: '제휴 혜택', href: '/partners' }] },
  {
    label: '참여·건의',
    items: [
      { label: '건의 게시판', href: '/board' },
      { label: '행사와 설문', href: '/events' },
      { label: '자주 묻는 질문', href: '/faq' },
    ],
  },
  {
    label: '자료실',
    items: [
      { label: '회의록', href: '/minutes' },
      { label: '학생회칙', href: '/bylaws' },
    ],
  },
];
