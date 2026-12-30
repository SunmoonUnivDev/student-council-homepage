'use client';

import { usePathname } from 'next/navigation';
import { useMemo, useRef, useState, type RefObject } from 'react';
import type { SearchEntry } from '@/app/(site)/search.json/route';
import { Icon, SmartLink } from './ui';

const ROW = 'flex items-baseline gap-4 px-5 py-3.5 hover:bg-subtle';

function ResultText({ entry }: { entry: SearchEntry }) {
  return (
    <>
      <span className="w-9 shrink-0 text-14 font-medium text-ink-2">{entry.group}</span>
      <span className="text-16 font-bold">{entry.title}</span>
    </>
  );
}

export function SearchDialog({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<SearchEntry[]>();
  const loading = useRef(false);
  const here = usePathname().replace(/\/$/, '');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? (entries ?? []).filter((e) => `${e.title} ${e.text}`.toLowerCase().includes(q)).slice(0, 12) : [];
  }, [query, entries]);
  // 검색할 내용은 처음 검색할 때 한 번만 받아 온다.
  const load = async () => {
    if (loading.current) return;
    loading.current = true;
    try {
      setEntries(await (await fetch('/search.json')).json());
    } catch {
      loading.current = false; // 다음 글자를 칠 때 다시 시도한다
    }
  };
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
            load();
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
        {query.trim() && entries && results.length === 0 && (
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
