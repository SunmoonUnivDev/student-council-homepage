'use client';

import { useEffect, useState } from 'react';
import { Empty, SearchField } from '@/components/filters';
import { toast } from '@/components/Soon';
import { Icon } from '@/components/ui';
import { BYLAWS, type Article } from '@/lib/data/bylaws';

const name = (i: number) => `${BYLAWS[i].label} ${BYLAWS[i].title}`.trim();

function ArticleItem({ article }: { article: Article }) {
  const copy = async () => {
    const url = `${location.origin}${location.pathname}#${article.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast(`${article.title} 링크를 복사했습니다`);
    } catch {
      toast('링크를 복사하지 못했습니다. 주소창의 주소를 복사해 주세요');
    }
  };
  return (
    <li className="border-b border-line px-3 py-4.5 last:border-b-0 lg:px-0 lg:py-6 lg:last:border-b">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-16 font-bold lg:text-19">{article.title}</h3>
        <button type="button" onClick={copy} className="flex shrink-0 items-center gap-1.5 p-1 text-15 font-medium text-ink-3 hover:text-accent">
          <Icon name="link" />
          <span className="max-lg:sr-only">링크 복사</span>
        </button>
      </div>
      <p className="mt-2 text-16 whitespace-pre-line text-ink-3 lg:text-17">{article.text ?? '[조문 원문이 들어갈 자리]'}</p>
    </li>
  );
}

export function Bylaws() {
  const [chapter, setChapter] = useState(0);
  const [folded, setFolded] = useState(false);
  const [query, setQuery] = useState('');

  // 조문 링크(#article-7)로 들어오면 그 장을 연다.
  useEffect(() => {
    const openFromHash = () => {
      const id = location.hash.slice(1);
      const i = BYLAWS.findIndex((c) => c.articles.some((a) => a.id === id));
      if (i < 0) return;
      setQuery('');
      setChapter(i);
      setFolded(false);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const q = query.trim();
  const found = q
    ? BYLAWS.flatMap((c, i) => c.articles.map((a) => ({ a, where: name(i) }))).filter(({ a, where }) =>
        `${where} ${a.title} ${a.text ?? ''}`.includes(q),
      )
    : [];
  const go = (i: number) => {
    setFolded(chapter === i && !folded);
    setChapter(i);
  };

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
        <SearchField value={query} onChange={setQuery} placeholder="조문 번호나 단어로 검색" />
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-15 font-medium text-ink-2 lg:text-16">
          <span className="rounded-6 bg-cream px-2.5 py-1 text-13 font-bold text-warn">예시</span>
          장과 조 제목은 예시이며, 회칙 원문을 받으면 바꿉니다
        </p>
      </div>

      {q ? (
        <section className="mt-6 lg:mt-8" aria-live="polite">
          <h2 className="border-b-2 border-brand pb-4 text-20 font-bold lg:text-28">검색 결과 {found.length}개</h2>
          <ul>
            {found.map(({ a }) => (
              <ArticleItem key={a.id} article={a} />
            ))}
          </ul>
          {found.length === 0 && <Empty>「{q}」이(가) 들어간 조문이 없습니다.</Empty>}
        </section>
      ) : (
        <div className="mt-5 lg:mt-9 lg:flex lg:items-start lg:gap-12">
          <ul className="max-lg:border-t-2 max-lg:border-brand lg:sticky lg:top-6 lg:flex lg:w-[296px] lg:shrink-0 lg:flex-col lg:gap-1">
            {BYLAWS.map((c, i) => {
              const on = i === chapter;
              const open = on && !folded;
              return (
                <li key={c.title} className="max-lg:border-b max-lg:border-line">
                  {/* 휴대폰: 눌러서 펼치기 */}
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => go(i)}
                    className={`flex w-full items-center gap-3 px-3 py-4 text-left lg:hidden ${open ? 'bg-mint text-brand' : ''}`}
                  >
                    {c.label && <span className={`w-11 text-15 ${open ? 'font-bold text-accent' : 'font-medium text-ink-3'}`}>{c.label}</span>}
                    <span className="flex-1 text-17 font-bold">{c.title}</span>
                    <Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={22} />
                  </button>
                  {open && (
                    <ul className="lg:hidden">
                      {c.articles.map((a) => (
                        <ArticleItem key={a.id} article={a} />
                      ))}
                    </ul>
                  )}
                  {/* 넓은 화면: 목차에서 고르기 */}
                  <button
                    type="button"
                    aria-current={on}
                    onClick={() => setChapter(i)}
                    className={`hidden w-full items-center gap-3 rounded-6 px-4 py-3 text-left text-16 lg:flex ${
                      on ? 'bg-mint font-bold text-brand' : 'font-medium hover:bg-subtle'
                    }`}
                  >
                    {c.label && <span className={`w-11 text-15 ${on ? 'text-accent' : 'text-ink-3'}`}>{c.label}</span>}
                    {c.title}
                  </button>
                </li>
              );
            })}
          </ul>

          <section className="hidden min-w-0 flex-1 lg:block">
            <h2 className="flex items-center gap-3 border-b-2 border-brand pb-5 text-28 font-bold">
              {name(chapter)}
              <span className="text-16 font-medium tracking-normal text-ink-3">{BYLAWS[chapter].articles.length}개 조</span>
            </h2>
            <ul>
              {BYLAWS[chapter].articles.map((a) => (
                <ArticleItem key={a.id} article={a} />
              ))}
            </ul>
            <div className="mt-6 flex justify-between text-16 font-bold text-brand">
              {chapter > 0 ? (
                <button type="button" onClick={() => setChapter(chapter - 1)} className="flex items-center gap-1.5 py-2 hover:text-accent">
                  <Icon name="chevron_left" />
                  {name(chapter - 1)}
                </button>
              ) : (
                <span />
              )}
              {chapter < BYLAWS.length - 1 && (
                <button type="button" onClick={() => setChapter(chapter + 1)} className="flex items-center gap-1.5 py-2 hover:text-accent">
                  {name(chapter + 1)}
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
