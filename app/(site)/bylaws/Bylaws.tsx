'use client';

import { Fragment, useEffect, useState } from 'react';
import { Empty, SearchField } from '@/components/filters';
import { toast } from '@/components/Soon';
import { Icon } from '@/components/ui';
import type { Article, Chapter } from '@/lib/bylaws';
import type { Bylaw } from '@/lib/cms';

const name = (c: Chapter) => `${c.label} ${c.title}`.trim();

/** 항(①), 호(1.), 목((가))을 원문처럼 단계별로 들여 쓴다. */
const indent = (line: string) =>
  /^[①-⑳]/.test(line) ? 'pl-6 -indent-6' : /^\d+\. /.test(line) ? 'pl-11 -indent-5' : /^\([가-하]\)/.test(line) ? 'pl-17 -indent-6' : '';

function ArticleItem({ article }: { article: Article }) {
  const copy = async () => {
    const url = `${location.origin}${location.pathname}#${article.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast(`${article.title || '조문'} 링크를 복사했습니다`);
    } catch {
      toast('링크를 복사하지 못했습니다. 주소창의 주소를 복사해 주세요');
    }
  };
  return (
    <li data-article={article.id} className="scroll-mt-4 border-b border-line px-3 py-4.5 last:border-b-0 lg:px-0 lg:py-6 lg:last:border-b">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-16 font-bold lg:text-19">{article.title}</h3>
        <button type="button" onClick={copy} className="flex shrink-0 items-center gap-1.5 p-1 text-15 font-medium text-ink-3 hover:text-accent">
          <Icon name="link" />
          <span className="max-lg:sr-only">링크 복사</span>
        </button>
      </div>
      <div className="mt-2 flex flex-col gap-1.5 text-16 lg:text-17">
        {article.text.split('\n').map((line, i) => (
          <p key={i} className={indent(line)}>
            {line}
          </p>
        ))}
      </div>
    </li>
  );
}

function Articles({ articles }: { articles: Article[] }) {
  return (
    <ul>
      {articles.map((a, i) => (
        <Fragment key={a.id}>
          {a.section && a.section !== articles[i - 1]?.section && (
            <li className="border-b border-line bg-subtle px-3 py-2.5 text-16 font-bold text-brand lg:px-4">{a.section}</li>
          )}
          <ArticleItem article={a} />
        </Fragment>
      ))}
    </ul>
  );
}

const search = (law: Bylaw, q: string) =>
  law.chapters.flatMap((c) => c.articles.filter((a) => `${name(c)} ${a.title} ${a.text}`.includes(q)));

export function Bylaws({ bylaws }: { bylaws: Bylaw[] }) {
  const [slug, setSlug] = useState(bylaws[0].slug);
  const [index, setIndex] = useState(0);
  const [folded, setFolded] = useState(false);
  const [query, setQuery] = useState('');

  // 주소의 #council(회칙)이나 #council-7(조문)로 들어오면 그 자리를 연다.
  useEffect(() => {
    const openFromHash = () => {
      const id = location.hash.slice(1);
      const law = bylaws.find((b) => id === b.slug || id.startsWith(`${b.slug}-`));
      if (!law) return;
      setQuery('');
      setSlug(law.slug);
      setIndex(Math.max(0, law.chapters.findIndex((c) => c.articles.some((a) => a.id === id))));
      setFolded(false);
      // 휴대폰용과 PC용 목록이 함께 있어서 보이는 쪽으로 옮긴다.
      requestAnimationFrame(() => {
        const items = [...document.querySelectorAll<HTMLElement>(`[data-article="${CSS.escape(id)}"]`)];
        items.find((el) => el.offsetParent)?.scrollIntoView();
      });
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [bylaws]);

  const law = bylaws.find((b) => b.slug === slug)!;
  const { chapters } = law;
  const chapter = chapters[index];
  const q = query.trim();
  // 고른 회칙의 결과를 먼저 보여 준다.
  const found = q
    ? [law, ...bylaws.filter((b) => b !== law)].map((b) => ({ law: b, articles: search(b, q) })).filter((r) => r.articles.length)
    : [];

  const chooseLaw = (next: string) => {
    setSlug(next);
    setIndex(0);
    setFolded(false);
    history.replaceState(null, '', `#${next}`);
  };
  const toggle = (i: number) => {
    setFolded(index === i && !folded);
    setIndex(i);
  };

  return (
    <>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:w-[420px]">
          <span className="sr-only">회칙 고르기</span>
          <select
            value={slug}
            onChange={(e) => chooseLaw(e.target.value)}
            className="h-13 w-full cursor-pointer appearance-none rounded-12 border border-field bg-white pr-12 pl-5 text-16 font-bold text-brand hover:border-brand lg:text-17"
          >
            {[...new Set(bylaws.map((b) => b.group))].map((group) => (
              <optgroup key={group} label={group}>
                {bylaws
                  .filter((b) => b.group === group)
                  .map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <Icon name="keyboard_arrow_down" size={24} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
        </label>
        <SearchField value={query} onChange={setQuery} placeholder="모든 회칙에서 검색" />
      </div>

      {q ? (
        <div className="mt-6 lg:mt-8">
          <p aria-live="polite" className="text-17 font-bold">
            검색 결과 {found.reduce((n, r) => n + r.articles.length, 0)}개
          </p>
          {found.map((r) => (
            <section key={r.law.slug} className="mt-5 lg:mt-7">
              <h2 className="border-b-2 border-brand pb-3 text-20 font-bold lg:text-26">
                {r.law.title} <span className="text-16 font-medium text-ink-3">{r.articles.length}개</span>
              </h2>
              <ul>
                {r.articles.map((a) => (
                  <ArticleItem key={a.id} article={a} />
                ))}
              </ul>
            </section>
          ))}
          {found.length === 0 && <Empty>「{q}」이(가) 들어간 조문이 없습니다.</Empty>}
        </div>
      ) : (
        <div className="mt-5 lg:mt-9 lg:flex lg:items-start lg:gap-12">
          <ul className="max-lg:border-t-2 max-lg:border-brand lg:sticky lg:top-6 lg:flex lg:w-[296px] lg:shrink-0 lg:flex-col lg:gap-1">
            {chapters.map((c, i) => {
              const on = i === index;
              const open = on && !folded;
              return (
                <li key={`${slug}-${i}`} className="max-lg:border-b max-lg:border-line">
                  {/* 휴대폰: 눌러서 펼치기 */}
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggle(i)}
                    className={`flex w-full items-center gap-3 px-3 py-4 text-left lg:hidden ${open ? 'bg-mint text-brand' : ''}`}
                  >
                    {c.label && <span className={`w-13 shrink-0 text-15 ${open ? 'font-bold text-accent' : 'font-medium text-ink-3'}`}>{c.label}</span>}
                    <span className="flex-1 text-17 font-bold">{c.title}</span>
                    <Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={22} />
                  </button>
                  {open && (
                    <div className="lg:hidden">
                      <Articles articles={c.articles} />
                    </div>
                  )}
                  {/* 넓은 화면: 목차에서 고르기 */}
                  <button
                    type="button"
                    aria-current={on}
                    onClick={() => setIndex(i)}
                    className={`hidden w-full items-center gap-3 rounded-6 px-4 py-3 text-left text-16 lg:flex ${
                      on ? 'bg-mint font-bold text-brand' : 'font-medium hover:bg-subtle'
                    }`}
                  >
                    {c.label && <span className={`w-13 shrink-0 text-15 ${on ? 'text-accent' : 'text-ink-3'}`}>{c.label}</span>}
                    {c.title}
                  </button>
                </li>
              );
            })}
          </ul>

          <section className="hidden min-w-0 flex-1 lg:block">
            <h2 className="flex items-center gap-3 border-b-2 border-brand pb-5 text-28 font-bold">
              {name(chapter)}
              {chapter.label && <span className="text-16 font-medium tracking-normal text-ink-3">{chapter.articles.length}개 조</span>}
            </h2>
            <Articles articles={chapter.articles} />
            <div className="mt-6 flex justify-between text-16 font-bold text-brand">
              {index > 0 ? (
                <button type="button" onClick={() => setIndex(index - 1)} className="flex items-center gap-1.5 py-2 hover:text-accent">
                  <Icon name="chevron_left" />
                  {name(chapters[index - 1])}
                </button>
              ) : (
                <span />
              )}
              {index < chapters.length - 1 && (
                <button type="button" onClick={() => setIndex(index + 1)} className="flex items-center gap-1.5 py-2 hover:text-accent">
                  {name(chapters[index + 1])}
                  <Icon name="chevron_right" />
                </button>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
