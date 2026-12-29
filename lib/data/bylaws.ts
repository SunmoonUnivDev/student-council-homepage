/**
 * 장과 조 제목은 모두 예시다. 회칙 원문을 받으면 이 배열만 바꾸면 된다.
 * text가 비어 있으면 화면에 "[조문 원문이 들어갈 자리]"로 나온다.
 */
export type Article = { id: string; title: string; text?: string };
export type Chapter = { label: string; title: string; articles: Article[] };

const OUTLINE: [string, string[]][] = [
  ['총칙', ['명칭', '목적', '적용 범위']],
  ['회원', ['회원의 자격', '회원의 권리', '회원의 의무']],
  ['학생총회', ['지위', '소집', '의결']],
  ['전체학생대표자회의', ['구성', '소집', '심의와 의결']],
  ['총학생회', ['구성', '임기', '집행부']],
  ['선거', ['선거 시기', '선거관리위원회', '당선']],
  ['재정', ['학생회비', '예산과 결산', '감사']],
];

let n = 0;
export const BYLAWS: Chapter[] = [
  ...OUTLINE.map(([title, articles], i) => ({
    label: `제${i + 1}장`,
    title,
    articles: articles.map((a) => ({ id: `article-${++n}`, title: `제${n}조 (${a})` })),
  })),
  {
    label: '',
    title: '부칙',
    articles: ['시행일', '경과 조치'].map((a, i) => ({
      id: `addendum-${i + 1}`,
      title: `부칙 제${i + 1}조 (${a})`,
    })),
  },
];
