'use client';

import { usePathname } from 'next/navigation';
import { useMemo, useState, type RefObject } from 'react';
import { POSTS } from '@/lib/data/board';
import { EVENTS } from '@/lib/data/events';
import { FAQS } from '@/lib/data/faq';
import { NOTICES } from '@/lib/data/notices';
import { PARTNERS } from '@/lib/data/partners';
import { NAV } from '@/lib/site';
import { Icon, SmartLink } from './ui';

type Entry = { group: string; title: string; href: string; text: string };

const INDEX: Entry[] = [
  ...NAV.flatMap((g) => g.items.map((i) => ({ group: '메뉴', title: i.label, href: i.href, text: g.label }))),
  { group: '소개', title: '조직도', href: '/about#organization', text: '총학생회 회장 부회장 부서 집행부' },
  { group: '소개', title: '연락처', href: '/about#contact', text: '총학생회 사무실 위치 전화 이메일 운영 시간' },
  ...NOTICES.map((n) => ({ group: '공지', title: n.title, href: n.href, text: n.tag })),
  ...EVENTS.map((e) => ({ group: '행사', title: e.title, href: e.href, text: `${e.type} ${e.meta}` })),
  ...PARTNERS.map((p) => ({
    group: '제휴',
    title: p.name,
    href: `/partners/${p.slug}`,
    text: `${p.category} ${p.benefit} ${p.summary}`,
  })),
  ...POSTS.map((p) => ({ group: '건의', title: p.title, href: `/board/${p.no}`, text: p.category })),
  ...FAQS.map((f) => ({ group: '질문', title: f.question, href: `/faq#${f.id}`, text: `${f.category} ${f.answer}` })),
];

/** 회칙은 글이 길어서 모든 화면에 싣지 않고, 처음 검색할 때 불러온다. */
const loadBylaws = async (): Promise<Entry[]> =>
  (await import('@/lib/data/bylaws')).BYLAWS.flatMap((b) =>
    b.chapters.flatMap((c) =>
      c.articles.map((a) => ({
        group: '회칙',
        title: `${b.title} ${a.title || c.title}`,
        href: `/bylaws#${a.id}`,
        text: `${c.title} ${a.text}`,
      })),
    ),
  );

const ROW = 'flex items-baseline gap-4 px-5 py-3.5 hover:bg-subtle';

function ResultText({ entry }: { entry: Entry }) {
  return (
    <>
      <span className="w-9 shrink-0 text-14 font-medium text-ink-2">{entry.group}</span>
      <span className="text-16 font-bold">{entry.title}</span>
    </>
  );
}

export function SearchDialog({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState('');
  const [bylaws, setBylaws] = useState<Entry[]>([]);
  const here = usePathname().replace(/\/$/, '');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? [...INDEX, ...bylaws].filter((e) => `${e.title} ${e.text}`.toLowerCase().includes(q)).slice(0, 12) : [];
  }, [query, bylaws]);
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label="사이트 검색"
      onClick={(e) => e.target === e.currentTarget && close()}
      onClose={() => setQuery('')}
      className="mx-auto mt-[8vh] w-[min(680px,calc(100vw-32px))] rounded-16 bg-white text-ink shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Icon name="search" size={24} className="text-ink-2" />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!bylaws.length) loadBylaws().then(setBylaws, () => {});
          }}
          aria-label="검색어"
          placeholder="공지, 제휴 업체, 질문, 회칙 검색"
          className="h-16 min-w-0 flex-1 text-17 outline-none placeholder:text-ink-2 [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="button" onClick={close} aria-label="검색 닫기" className="p-2">
          <Icon name="close" size={24} />
        </button>
      </div>
      <div aria-live="polite" className="max-h-[60vh] overflow-y-auto">
        {query.trim() && results.length === 0 && (
          <p className="px-5 py-8 text-16 text-ink-2">「{query.trim()}」에 맞는 결과가 없습니다.</p>
        )}
        <ul>
          {results.map((r) => (
            <li key={r.group + r.title + r.href}>
              {/* 같은 화면 안의 항목은 Link가 hashchange를 일으키지 않아 일반 링크로 연다. */}
              {r.href.startsWith(`${here}#`) ? (
                <a href={r.href.slice(here.length)} onClick={close} className={ROW}>
                  <ResultText entry={r} />
                </a>
              ) : (
                <SmartLink href={r.href} onClick={close} className={ROW}>
                  <ResultText entry={r} />
                </SmartLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
