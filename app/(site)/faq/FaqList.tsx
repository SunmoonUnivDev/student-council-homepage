'use client';

import { useEffect, useState } from 'react';
import { Empty, FilterBar } from '@/components/filters';
import { Icon, TextLink } from '@/components/ui';
import type { Faq } from '@/lib/cms';

export function FaqList({ faqs, categories }: { faqs: Faq[]; categories: string[] }) {
  const [category, setCategory] = useState('전체');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string[]>([]);

  // 질문 링크(/faq#q3)로 들어오면 그 질문을 펼친다.
  useEffect(() => {
    const openFromHash = () => {
      const id = location.hash.slice(1);
      if (!faqs.some((f) => f.id === id)) return;
      setCategory('전체');
      setQuery('');
      setOpen((ids) => [...ids, id]);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }));
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [faqs]);

  const q = query.trim().toLowerCase();
  const list = faqs.filter(
    (f) => (category === '전체' || f.category === category) && `${f.question} ${f.answer}`.toLowerCase().includes(q),
  );

  return (
    <>
      <FilterBar options={['전체', ...categories].map((value) => ({ value }))} value={category} onChange={setCategory} query={query} onQuery={setQuery} placeholder="궁금한 내용으로 검색" />
      <ul className="mt-6 border-t-2 border-ink lg:mt-8">
        {list.map((f) => {
          const on = open.includes(f.id);
          return (
            <li key={f.id} id={f.id} className="border-b border-line">
              <h2>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`${f.id}-answer`}
                  onClick={() => setOpen(on ? open.filter((id) => id !== f.id) : [...open, f.id])}
                  className="flex w-full items-center gap-3 px-1 py-4.5 text-left hover:text-accent lg:gap-6 lg:px-4 lg:py-6"
                >
                  <span className="w-15 shrink-0 text-14 font-medium text-ink-2 lg:w-20 lg:text-16">{f.category}</span>
                  <span className="flex-1 text-16 font-bold lg:text-19">{f.question}</span>
                  <Icon name={on ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={24} />
                </button>
              </h2>
              <div id={`${f.id}-answer`} hidden={!on} className="bg-subtle px-5 py-5 lg:py-7 lg:pr-16 lg:pl-30">
                <p className="max-w-[820px] text-16 lg:text-17">{f.answer}</p>
                {f.link && (
                  <div className="mt-2">
                    <TextLink href={f.link.href}>{f.link.label}</TextLink>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {list.length === 0 && <Empty>찾는 질문이 없습니다. 건의 게시판이나 카카오톡 채널로 물어봐 주세요.</Empty>}
    </>
  );
}
