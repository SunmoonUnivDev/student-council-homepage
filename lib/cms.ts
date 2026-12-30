import { cache } from 'react';
import config from '@payload-config';
import { getPayload, type Where } from 'payload';
import type { Minute as MinuteDoc, Notice as NoticeDoc, Partner as PartnerDoc } from '@/payload-types';
import { parseBylaw, type Chapter } from './bylaws';
import { day, dots, isPast } from './date';
import { toEvent, toEventDetail, toMinutes, toMinutesDetail, toNotice, toNoticeDetail, toPartner, toPartnerDetail, type Partner } from './shape';

export type { EventItem, Minutes, Notice, Partner, Photo, Post } from './shape';

/**
 * 홈페이지가 운영자 화면의 글을 읽는 곳. 서버에서만 쓴다.
 * 여기서는 권한 검사 없이 읽으므로, 임시 저장이 있는 글은 반드시 PUBLISHED로 게시한 것만 고른다.
 */
const cms = () => getPayload({ config });
const PUBLISHED: Where = { _status: { equals: 'published' } };

/** 주소의 마지막 부분으로 글을 찾는다. 처음 옮긴 글은 영문 이름, 새 글은 번호다. */
const byKey = (key: string): Where => ({
  and: [PUBLISHED, /^\d{1,9}$/.test(key) ? { id: { equals: Number(key) } } : { slug: { equals: key } }],
});

/* 공지 ------------------------------------------------------------------ */

export const NOTICE_FILTERS = ['공지', '보고·결과'];
export const getNotices = cache(async () => {
  const { docs } = await (await cms()).find({
    collection: 'notices',
    where: PUBLISHED,
    sort: ['-publishedAt', '-createdAt'],
    depth: 0,
    pagination: false,
    select: { tag: true, title: true, publishedAt: true, externalUrl: true, slug: true },
  });
  return (docs as NoticeDoc[]).map(toNotice);
});

export const getNotice = cache(async (key: string) => {
  const { docs } = await (await cms()).find({ collection: 'notices', where: byKey(key), limit: 1, depth: 1 });
  const doc = docs[0];
  return doc && !doc.externalUrl ? toNoticeDetail(doc) : undefined;
});

/* 회의록 ----------------------------------------------------------------- */

/** 1학기는 3~8월, 2학기는 9월부터 다음 해 2월까지 */
const semester = (date: string) => {
  const [year, month] = day(date).split('-').map(Number);
  return month >= 3 && month <= 8 ? `${year}학년도 1학기` : `${month < 3 ? year - 1 : year}학년도 2학기`;
};

export const getMinutes = cache(async () => {
  const { docs } = await (await cms()).find({
    collection: 'minutes',
    where: PUBLISHED,
    sort: ['-date', '-createdAt'],
    depth: 0,
    pagination: false,
    select: { title: true, date: true },
  });
  return (docs as MinuteDoc[]).map(toMinutes);
});
export const getMinutesBySemester = async () => Object.entries(Object.groupBy(await getMinutes(), (m) => semester(m.date)));

export const getMinutesDetail = cache(async (key: string) => {
  if (!/^\d{1,9}$/.test(key)) return undefined;
  const { docs } = await (await cms()).find({ collection: 'minutes', where: { and: [PUBLISHED, { id: { equals: Number(key) } }] }, limit: 1, depth: 1 });
  return docs[0] && toMinutesDetail(docs[0]);
});

/* 제휴 ------------------------------------------------------------------ */

const PARTNER_CATEGORIES = ['카페', '외식', '운동', '뷰티', '기타'];
export const getPartners = cache(async (limit?: number) => {
  const { docs } = await (await cms()).find({
    collection: 'partners',
    where: PUBLISHED,
    sort: '_order',
    depth: 1,
    ...(limit ? { limit } : { pagination: false }),
    select: { name: true, category: true, address: true, benefit: true, summary: true, until: true, slug: true, thumbnail: true },
  });
  return (docs as PartnerDoc[]).map(toPartner);
});

/** 업체가 있는 업종만 탭으로 보인다 */
export const partnerCategories = (partners: Partner[]) => PARTNER_CATEGORIES.filter((c) => partners.some((p) => p.category === c));

export const getPartner = cache(async (key: string) => {
  const { docs } = await (await cms()).find({ collection: 'partners', where: byKey(key), limit: 1, depth: 1 });
  return docs[0] && toPartnerDetail(docs[0]);
});

/* 행사와 설문 ------------------------------------------------------------- */

export const EVENT_FILTERS = ['모집 중', '결과 발표', '종료'];
/** 모집 중인 행사가 먼저, 그다음은 최근 순서 */
export const getEvents = cache(async () => {
  const { docs } = await (await cms()).find({
    collection: 'events',
    where: PUBLISHED,
    sort: ['-until', '-createdAt'],
    depth: 1,
    pagination: false,
  });
  return docs.map(toEvent).sort((a, b) => Number(b.filter === '모집 중') - Number(a.filter === '모집 중'));
});

export const getEvent = cache(async (key: string) => {
  const { docs } = await (await cms()).find({ collection: 'events', where: byKey(key), limit: 1, depth: 1 });
  return docs[0] && toEventDetail(docs[0]);
});

/* 주요 일정 --------------------------------------------------------------- */

/** 다가오는 일정부터 4개. 모자라면 최근에 지난 일정으로 채운다. */
export const getSchedule = async () => {
  const { docs } = await (await cms()).find({ collection: 'schedules', sort: 'date', depth: 0, pagination: false });
  const upcoming = docs.filter((s) => !isPast(s.date)).slice(0, 4);
  const past = docs.filter((s) => isPast(s.date));
  return [...past.slice(Math.max(0, past.length - 4 + upcoming.length)), ...upcoming].map((s) => ({
    id: s.id,
    title: s.title,
    date: dots(s.date, '. ').slice(6),
    href: s.href || undefined,
  }));
};

/* 자주 묻는 질문 ------------------------------------------------------------ */

const FAQ_CATEGORIES = ['건의', '제휴', '행사', '총학생회'];
export type Faq = { id: string; category: string; question: string; answer: string; link?: { label: string; href: string } };

export const getFaqs = cache(async (): Promise<Faq[]> => {
  const { docs } = await (await cms()).find({ collection: 'faqs', sort: '_order', depth: 0, pagination: false });
  return docs.map((f) => ({
    id: `q${f.id}`,
    category: f.category,
    question: f.question,
    answer: f.answer,
    link: f.linkUrl ? { label: f.linkLabel || '자세히 보기', href: f.linkUrl } : undefined,
  }));
});
export const faqCategories = (faqs: Faq[]) => FAQ_CATEGORIES.filter((c) => faqs.some((f) => f.category === c));

/* 공약 ------------------------------------------------------------------ */

const art = (name: string) => `/images/art/${name}.svg`;
export type PledgeState = 'done' | 'progress' | 'plan' | 'none';
export type Pledge = {
  no: string;
  title: string;
  art: string;
  works: { name: string; state: PledgeState; status: string; note: string }[];
  records: { date: string; title: string; href: string }[];
};

export const getPledges = async () => {
  const { docs } = await (await cms()).find({ collection: 'pledges', sort: '_order', depth: 0, pagination: false });
  const pledges: Pledge[] = docs.map((p, i) => ({
    no: `공약 ${String(i + 1).padStart(2, '0')}`,
    title: p.title,
    art: art(p.art),
    works: p.works ?? [],
    records: (p.records ?? [])
      .toSorted((a, b) => b.date.localeCompare(a.date))
      .map((r) => ({ date: day(r.date).slice(5).replace('-', '.'), title: r.title, href: r.href })),
  }));
  const latest = docs.flatMap((p) => (p.records ?? []).map((r) => r.date)).sort().at(-1);
  return { pledges, asOf: latest && dots(latest, '. ') };
};

/* 회칙 ------------------------------------------------------------------ */

export type Bylaw = { slug: string; title: string; group: string; chapters: Chapter[] };

export const getBylaws = cache(async (): Promise<Bylaw[]> => {
  const { docs } = await (await cms()).find({ collection: 'bylaws', sort: '_order', depth: 0, pagination: false });
  return docs.map((b) => {
    const slug = b.slug ?? `law${b.id}`;
    return { slug, title: b.title, group: b.group, chapters: parseBylaw(slug, b.body) };
  });
});

/* 총학생회 정보 ------------------------------------------------------------- */

export const getCouncil = cache(async () => {
  const c = await (await cms()).findGlobal({ slug: 'council', depth: 1 });
  const url = (value?: string | null) => value || '/about'; // 처음 설치해서 아직 비어 있을 때
  const file = c.bylawsFile && typeof c.bylawsFile === 'object' ? c.bylawsFile.filename : undefined;
  return {
    leaders: c.leaders ?? [],
    departments: c.departments ?? [],
    contacts: [
      { label: '찾아오시는 길', value: c.location },
      { label: '전화', value: c.phone },
      { label: '이메일', value: c.email },
      { label: '운영 시간', value: c.hours },
    ],
    links: {
      instagram: url(c.instagram),
      partnerInstagram: url(c.partnerInstagram),
      kakao: url(c.kakao),
      linktree: url(c.linktree),
      partnerMap: url(c.partnerMap),
    },
    activities: (c.activities ?? []).map((a) => ({ name: a.name, note: a.note, art: art(a.art), links: a.links ?? [] })),
    bylawsFile: file && `/api/media/file/${encodeURIComponent(file)}`,
  };
});
