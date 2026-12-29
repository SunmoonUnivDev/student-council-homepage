'use client';

import { Fragment, useEffect, useState } from 'react';
import { Icon } from './ui';

/** 고른 값을 주소의 ?key= 에 남겨, 상세에 갔다가 돌아와도 유지한다. */
export function useQueryChoice(key: string, choices: readonly string[], initial = '전체') {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const v = new URLSearchParams(location.search).get(key);
    if (v && choices.includes(v)) setValue(v);
  }, [key, choices]);
  const choose = (next: string) => {
    setValue(next);
    history.replaceState(null, '', next === initial ? location.pathname : `?${key}=${encodeURIComponent(next)}`);
  };
  return [value, choose] as const;
}

type Option = { value: string; count?: number };

export function Tabs({ options, value, onChange, label }: { options: Option[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex border-b border-line">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`-mb-px flex-1 border-b-3 py-4 text-15 whitespace-nowrap sm:text-17 ${
            o.value === value ? 'border-brand font-bold' : 'border-transparent font-medium text-ink-2 hover:text-brand'
          }`}
        >
          {o.value} {o.count}
        </button>
      ))}
    </div>
  );
}

export function SearchField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="flex h-13 w-full items-center gap-3 rounded-12 border border-field bg-white pr-4 pl-5 focus-within:border-accent focus-within:ring-1 focus-within:ring-accent lg:w-[420px] lg:shrink-0">
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 text-16 outline-none placeholder:text-ink-2 lg:text-17"
      />
      <Icon name="search" size={26} />
    </label>
  );
}

export function FilterBar({
  options,
  value,
  onChange,
  query,
  onQuery,
  placeholder,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  query: string;
  onQuery: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-8 border border-line p-4 lg:flex-row lg:items-center lg:justify-between lg:pl-7">
      <div role="group" aria-label="분류" className="-mx-1 flex items-center overflow-x-auto">
        {options.map((o, i) => (
          <Fragment key={o.value}>
            {i > 0 && <span className="h-3 w-px shrink-0 bg-ink" />}
            <button
              type="button"
              aria-pressed={o.value === value}
              onClick={() => onChange(o.value)}
              className={`px-3 py-2 text-16 whitespace-nowrap lg:px-4 ${
                o.value === value ? 'font-bold' : 'font-medium text-ink-2 hover:text-brand'
              }`}
            >
              {o.value} {o.count}
            </button>
          </Fragment>
        ))}
      </div>
      <SearchField value={query} onChange={onQuery} placeholder={placeholder} />
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="border-b border-line py-16 text-center text-17 text-ink-2">{children}</p>;
}
