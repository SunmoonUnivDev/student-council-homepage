'use client';

import { useEffect, useState } from 'react';
import { EventCard, MinutesRow, NoticeRow, PartnerCard } from '@/components/cards';
import { PREVIEW_READY, type Previewable, type PreviewMessage } from '@/lib/preview';
import { toEvent, toEventDetail, toMinutes, toMinutesDetail, toNotice, toNoticeDetail, toPartner, toPartnerDetail } from '@/lib/shape';
import type { Event, Media, Minute, Notice, Partner } from '@/payload-types';
import { EventView, MinutesView, NoticeView, PartnerView } from './views';

/** 아직 적지 않은 칸을 대신할 말 */
const EMPTY = () => {
  const now = new Date().toISOString();
  return {
    notices: { title: '제목을 적어 주세요', tag: '분류', publishedAt: now },
    minutes: { title: '회의 이름을 적어 주세요', date: now },
    partners: { name: '업체 이름', category: '업종', address: '주소', benefit: '대표 혜택', summary: '이용 조건 한 줄', until: now },
    events: { title: '제목을 적어 주세요', type: '종류', meta: '기간과 대상 한 줄', until: now },
  };
};
const FILE_FIELDS = ['photos', 'files', 'thumbnail', 'poster', 'resultPhoto'];

/** 글 쓰는 칸에는 사진과 공지가 번호로만 들어 있어서, 실제 내용을 받아 채운다. */
function useFilled(doc?: Record<string, unknown>) {
  const [media, setMedia] = useState<Record<number, Media>>({});
  const [notice, setNotice] = useState<Notice>();
  const ids = FILE_FIELDS.flatMap((f) => (doc?.[f] ?? []) as number | number[]).filter((v) => typeof v === 'number');
  const missing = ids.filter((id) => !media[id]).join();
  const noticeId = typeof doc?.notice === 'number' ? doc.notice : undefined;

  useEffect(() => {
    if (!missing) return;
    fetch(`/api/media?depth=0&limit=100&where[id][in]=${missing}`)
      .then((r) => r.json())
      .then(({ docs }: { docs: Media[] }) => setMedia((m) => ({ ...m, ...Object.fromEntries(docs.map((d) => [d.id, d])) })))
      .catch(() => {});
  }, [missing]);
  useEffect(() => {
    if (!noticeId) return;
    fetch(`/api/notices/${noticeId}?depth=0`)
      .then((r) => r.json())
      .then(setNotice)
      .catch(() => {});
  }, [noticeId]);

  if (!doc) return undefined;
  const filled = { ...doc };
  for (const f of FILE_FIELDS) {
    const value = doc[f];
    if (Array.isArray(value)) filled[f] = value.map((id) => media[id]).filter(Boolean);
    else if (typeof value === 'number') filled[f] = media[value];
  }
  if (noticeId) filled.notice = notice?.id === noticeId ? notice : undefined;
  return filled;
}

const Elsewhere = ({ children }: { children: React.ReactNode }) => (
  <div className="wrap py-20 text-center text-17 text-ink-2">{children}</div>
);

export function Preview({ collection, partnerMap }: { collection: Previewable; partnerMap: string }) {
  const [message, setMessage] = useState<PreviewMessage>();
  const doc = useFilled(message?.doc);

  useEffect(() => {
    const receive = (e: MessageEvent) => {
      if (e.origin === location.origin && e.source === window.parent && e.data?.type === 'council-preview') setMessage(e.data);
    };
    // 미리보기 안에서 링크를 눌러 다른 화면으로 넘어가지 않게 한다
    const stay = (e: MouseEvent) => {
      if ((e.target as Element).closest('a')) e.preventDefault();
    };
    window.addEventListener('message', receive);
    document.addEventListener('click', stay, true);
    window.parent.postMessage({ type: PREVIEW_READY }, location.origin);
    return () => {
      window.removeEventListener('message', receive);
      document.removeEventListener('click', stay, true);
    };
  }, []);

  if (!message || !doc) return <Elsewhere>운영자 화면에서 글을 쓸 때 보이는 미리보기입니다.</Elsewhere>;

  const written = Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== undefined && v !== null && v !== ''));
  const data = { ...EMPTY()[collection], ...written };
  const card = message.view === 'card';

  if (collection === 'notices') {
    const notice = data as unknown as Notice;
    if (card) {
      return (
        <ul className="wrap my-10 [&>li]:border-t-2 [&>li]:border-t-brand">
          <NoticeRow notice={toNotice(notice)} />
        </ul>
      );
    }
    if (notice.externalUrl) return <Elsewhere>제목을 누르면 다른 사이트({notice.externalUrl})가 열립니다.</Elsewhere>;
    return <NoticeView notice={toNoticeDetail(notice)} />;
  }

  if (collection === 'minutes') {
    const minutes = data as unknown as Minute;
    if (!card) return <MinutesView minutes={toMinutesDetail(minutes)} />;
    return (
      <ul className="wrap my-10 border-t border-line">
        <MinutesRow minutes={toMinutes(minutes)} />
      </ul>
    );
  }

  if (collection === 'partners') {
    const partner = data as unknown as Partner;
    return card ? (
      <CardGrid>
        <PartnerCard partner={toPartner(partner)} />
      </CardGrid>
    ) : (
      <PartnerView partner={toPartnerDetail(partner)} partnerMap={partnerMap} />
    );
  }

  const event = data as unknown as Event;
  if (card) {
    return (
      <CardGrid>
        <EventCard event={toEvent(event)} />
      </CardGrid>
    );
  }
  if (message.doc.notice) {
    const title = typeof event.notice === 'object' ? event.notice?.title : undefined;
    return <Elsewhere>누르면 연결한 공지가 열립니다{title && `: 「${title}」`}</Elsewhere>;
  }
  return <EventView event={toEventDetail(event)} />;
}

const CardGrid = ({ children }: { children: React.ReactNode }) => (
  <div className="wrap grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">{children}</div>
);
