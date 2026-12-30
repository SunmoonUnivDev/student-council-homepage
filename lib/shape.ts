import type { Event, Media, Minute as MinuteDoc, Notice as NoticeDoc, Partner as PartnerDoc } from '@/payload-types';
import { day, dots, isPast } from './date';

/**
 * 데이터베이스의 글을 화면에 필요한 모양으로 바꾼다.
 * 홈페이지(lib/cms.ts)와 운영자 화면의 미리보기가 함께 써서, 미리보기와 실제 화면이 항상 같다.
 */

export type Photo = { src: string; alt: string; width: number; height: number };
export type Post = { photos: Photo[]; text: string; instagramUrl?: string };

/** 주소를 파일 이름으로 만들어, 사이트 주소가 바뀌어도 그대로 쓴다. */
const fileUrl = (filename: string) => `/api/media/file/${encodeURIComponent(filename)}`;

const photo = (media: number | Media | null | undefined, fallback: string): Photo | undefined =>
  media && typeof media === 'object' && media.filename
    ? {
        src: fileUrl(media.filename),
        alt: media.alt || fallback,
        width: media.width ?? 1440,
        height: media.height ?? 1800,
      }
    : undefined;

const post = (doc: Pick<NoticeDoc, 'photos' | 'body' | 'instagramUrl'>, title: string): Post => ({
  photos: (doc.photos ?? []).flatMap((m, i) => photo(m, `${title} 사진 ${i + 1}`) ?? []),
  text: doc.body ?? '',
  instagramUrl: doc.instagramUrl ?? undefined,
});

const month = (date: string) => `${Number(day(date).slice(5, 7))}월`;

export type Notice = { id: number; tag: string; filter: string; title: string; month: string; href: string };

export const toNotice = (n: NoticeDoc): Notice => ({
  id: n.id,
  tag: n.tag,
  filter: ['보고', '결과', '인터뷰'].includes(n.tag) ? '보고·결과' : '공지',
  title: n.title,
  month: month(n.publishedAt),
  href: n.externalUrl || `/notices/${n.slug ?? n.id}`,
});

export const toNoticeDetail = (doc: NoticeDoc) => ({ ...toNotice(doc), published: dots(doc.publishedAt), post: post(doc, doc.title) });

export type Minutes = { id: number; title: string; month: string; href: string; date: string };

export const toMinutes = (m: MinuteDoc): Minutes => ({ id: m.id, title: m.title, month: month(m.date), href: `/minutes/${m.id}`, date: m.date });

export const toMinutesDetail = (doc: MinuteDoc) => ({
  ...toMinutes(doc),
  held: dots(doc.date),
  post: post(doc, doc.title),
  files: (doc.files ?? []).flatMap((f) =>
    typeof f === 'object' && f.filename ? { name: f.filename.replace(/\.pdf$/i, ''), href: fileUrl(f.filename) } : [],
  ),
});

export type Partner = {
  id: number;
  name: string;
  category: string;
  address: string;
  benefit: string;
  summary: string;
  until: string;
  href: string;
  thumbnail?: Photo;
};

export const toPartner = (p: PartnerDoc): Partner => ({
  id: p.id,
  name: p.name,
  category: p.category,
  address: p.address,
  benefit: p.benefit,
  summary: p.summary,
  until: dots(p.until, '. '),
  href: `/partners/${p.slug ?? p.id}`,
  thumbnail: photo(p.thumbnail, ''),
});

export const toPartnerDetail = (doc: PartnerDoc) => ({ ...toPartner(doc), post: post(doc, doc.name) });

export type EventItem = { id: number; type: string; title: string; meta: string; badge: string; filter: string; href: string; poster?: Photo };

export const toEvent = (e: Event): EventItem => {
  const filter = e.winners?.length ? '결과 발표' : isPast(e.until) ? '종료' : '모집 중';
  const notice = typeof e.notice === 'object' ? e.notice : undefined;
  return {
    id: e.id,
    type: e.type,
    title: e.title,
    meta: e.meta,
    filter,
    badge: filter === '종료' ? (e.type === '설문조사' || e.type === '모집' ? '접수 종료' : '행사 종료') : filter,
    href: notice && notice._status === 'published' ? toNotice(notice).href : `/events/${e.slug ?? e.id}`,
    poster: photo(e.poster, `${e.title} 포스터`),
  };
};

export const toEventDetail = (e: Event) => {
  const item = toEvent(e);
  return {
    ...item,
    open: item.filter === '모집 중',
    description: e.description,
    period: e.period || e.meta,
    applyUrl: e.applyUrl,
    infoTitle: e.infoTitle || '행사 안내',
    info: e.info ?? [],
    note: e.note,
    resultTitle: e.resultTitle || '결과 발표',
    winners: e.winners ?? [],
    winnersNote: e.winnersNote,
    photo: photo(e.resultPhoto, `${e.title} 결과`) ?? item.poster,
    instagramUrl: e.instagramUrl,
  };
};
