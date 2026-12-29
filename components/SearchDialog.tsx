'use client';

import { useMemo, useState, type RefObject } from 'react';
import { POSTS } from '@/lib/data/board';
import { BYLAWS } from '@/lib/data/bylaws';
import { NOTICES } from '@/lib/data/notices';
import { PARTNERS } from '@/lib/data/partners';
import { NAV } from '@/lib/site';
import { Icon, SmartLink } from './ui';

type Entry = { group: string; title: string; href: string; text: string };

const INDEX: Entry[] = [
  ...NAV.flatMap((g) => g.items.map((i) => ({ group: '메뉴', title: i.label, href: i.href, text: g.label }))),
  ...NOTICES.map((n) => ({ group: '공지', title: n.title, href: n.href, text: n.tag })),
  ...PARTNERS.map((p) => ({
    group: '제휴',
    title: p.name,
    href: `/partners/${p.slug}`,
    text: `${p.category} ${p.benefit} ${p.summary}`,
  })),
  ...POSTS.map((p) => ({ group: '건의', title: p.title, href: `/board/${p.no}`, text: p.category })),
  ...BYLAWS.flatMap((c) =>
    c.articles.map((a) => ({ group: '회칙', title: a.title, href: `/bylaws#${a.id}`, text: `${c.label} ${c.title}` })),
  ),
];

export function SearchDialog({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? INDEX.filter((e) => `${e.title} ${e.text}`.toLowerCase().includes(q)).slice(0, 12) : [];
  }, [query]);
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
          onChange={(e) => setQuery(e.target.value)}
          aria-label="검색어"
          placeholder="공지, 제휴 업체, 건의, 회칙 검색"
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
              <SmartLink href={r.href} onClick={close} className="flex items-baseline gap-4 px-5 py-3.5 hover:bg-subtle">
                <span className="w-9 shrink-0 text-14 font-medium text-ink-2">{r.group}</span>
                <span className="text-16 font-bold">{r.title}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
