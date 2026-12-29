/**
 * 학생자치단체 회칙 원문. 총학생회가 준 PDF(public/files/student-bylaws.pdf)를 글자 그대로 옮겼다.
 * 원문의 오탈자도 고치지 않는다. 회칙이 개정되면 bylaws.json의 해당 조문과 PDF를 함께 바꾼다.
 */
import data from './bylaws.json';

export type Article = { id: string; title: string; section?: string; text: string };
export type Chapter = { label: string; title: string; articles: Article[] };
export type Bylaw = { slug: string; title: string; chapters: Chapter[] };

export const BYLAWS: Bylaw[] = data;

export const BYLAW_GROUPS = [
  { label: '총학생회', slugs: ['council'] },
  { label: '자치기구와 세칙', slugs: ['delegates', 'audit', 'election', 'clubs'] },
  { label: '단과대학', slugs: ['theology', 'humanities', 'social', 'law', 'peace', 'health', 'engineering'] },
];
