'use client';

import { useState } from 'react';
import { BoardRow } from '@/components/cards';
import { Empty, FilterBar, useQueryChoice } from '@/components/filters';
import { BOARD_CATEGORIES, POSTS } from '@/lib/data/board';

const OPTIONS = ['전체', ...BOARD_CATEGORIES].map((value) => ({ value }));

export function BoardList() {
  const [category, setCategory] = useQueryChoice('category', BOARD_CATEGORIES);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = POSTS.filter(
    (p) =>
      (category === '전체' || p.category === category) &&
      // 비공개 글은 내용이 검색에 걸리지 않게 제목만 본다.
      `${p.title} ${p.locked ? '' : (p.body ?? '')}`.toLowerCase().includes(q),
  );
  return (
    <>
      <FilterBar options={OPTIONS} value={category} onChange={setCategory} query={query} onQuery={setQuery} placeholder="제목이나 내용으로 검색" />
      <ul className="mt-6 border-t-2 border-brand">
        {list.map((p) => (
          <BoardRow key={p.no} post={p} />
        ))}
      </ul>
      {list.length === 0 && <Empty>조건에 맞는 건의가 없습니다.</Empty>}
    </>
  );
}
