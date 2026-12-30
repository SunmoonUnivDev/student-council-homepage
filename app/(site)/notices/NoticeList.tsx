'use client';

import { useState } from 'react';
import { NoticeRow } from '@/components/cards';
import { Empty, FilterBar, useQueryChoice } from '@/components/filters';
import type { Notice } from '@/lib/cms';

export function NoticeList({ notices, filters }: { notices: Notice[]; filters: string[] }) {
  const [filter, setFilter] = useQueryChoice('type', filters);
  const [query, setQuery] = useState('');
  const options = [
    { value: '전체', count: notices.length },
    ...filters.map((f) => ({ value: f, count: notices.filter((n) => n.filter === f).length })),
  ];
  const list = notices.filter(
    (n) => (filter === '전체' || n.filter === filter) && n.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <FilterBar options={options} value={filter} onChange={setFilter} query={query} onQuery={setQuery} placeholder="제목으로 검색" />
      <ul className="mt-6 border-t-2 border-brand">
        {list.map((n) => (
          <NoticeRow key={n.id} notice={n} />
        ))}
      </ul>
      {list.length === 0 && <Empty>조건에 맞는 공지가 없습니다.</Empty>}
    </>
  );
}
