'use client';

import { useState } from 'react';
import { NoticeRow } from '@/components/cards';
import { Empty, FilterBar, useQueryChoice } from '@/components/filters';
import { NOTICE_FILTERS, NOTICES } from '@/lib/data/notices';

const OPTIONS = [
  { value: '전체', count: NOTICES.length },
  ...NOTICE_FILTERS.map((f) => ({ value: f, count: NOTICES.filter((n) => n.filter === f).length })),
];

export function NoticeList() {
  const [filter, setFilter] = useQueryChoice('type', NOTICE_FILTERS);
  const [query, setQuery] = useState('');
  const list = NOTICES.filter(
    (n) => (filter === '전체' || n.filter === filter) && n.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <FilterBar options={OPTIONS} value={filter} onChange={setFilter} query={query} onQuery={setQuery} placeholder="제목으로 검색" />
      <ul className="mt-6 border-t-2 border-brand">
        {list.map((n) => (
          <NoticeRow key={n.title} notice={n} />
        ))}
      </ul>
      {list.length === 0 && <Empty>조건에 맞는 공지가 없습니다.</Empty>}
    </>
  );
}
