'use client';

import { useRef, useState, type ReactNode } from 'react';
import type { Post } from '@/lib/data/posts';
import { asset } from '@/lib/site';
import { Icon } from './ui';

const ARROW =
  'grid size-11 place-items-center rounded-full border border-edge bg-white text-brand hover:border-brand hover:bg-subtle disabled:opacity-35 disabled:hover:border-edge disabled:hover:bg-white';

/** 인스타그램 게시물처럼 사진을 옆으로 넘겨 본다. 글은 넓은 화면에서는 사진 옆, 좁은 화면에서는 아래에 둔다. */
export function InstaPost({ slug, post, alts, children }: { slug: string; post: Post; alts: string[]; children?: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' });

  return (
    <div className="mx-auto grid max-w-[720px] gap-7 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-14">
      <section aria-label="게시물 사진" className="min-w-0 lg:sticky lg:top-6">
        <ul
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-16 border border-line [scrollbar-width:none]"
        >
          {alts.map((alt, i) => {
            const src = asset(`/images/posts/${slug}/${i + 1}.webp`);
            return (
              <li key={src} className="w-full shrink-0 snap-center snap-always">
                <a href={src} target="_blank" rel="noopener" className="block cursor-zoom-in -outline-offset-4">
                  <img
                    src={src}
                    alt={alt}
                    width={post.width}
                    height={post.height}
                    loading={i ? 'lazy' : 'eager'}
                    className="w-full object-contain"
                    style={{ aspectRatio: `${post.width} / ${post.height}` }}
                  />
                  <span className="sr-only"> (크게 보기, 새 창)</span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-15 text-ink-2">
          <span>사진을 누르면 크게 보기</span>
          {post.images > 1 && (
            <span className="flex shrink-0 items-center gap-2">
              <button type="button" aria-label="이전 사진" disabled={index === 0} onClick={() => go(index - 1)} className={ARROW}>
                <Icon name="chevron_left" size={24} />
              </button>
              <span aria-live="polite" className="w-11 text-center font-num font-bold">
                <span className="sr-only">사진 </span>
                {index + 1} / {post.images}
              </span>
              <button type="button" aria-label="다음 사진" disabled={index === post.images - 1} onClick={() => go(index + 1)} className={ARROW}>
                <Icon name="chevron_right" size={24} />
              </button>
            </span>
          )}
        </div>
      </section>
      <div className="min-w-0 max-lg:border-t max-lg:border-line max-lg:pt-7">
        <p className="text-16/[1.75] whitespace-pre-line lg:text-18/[1.8]">{post.text}</p>
        {children}
      </div>
    </div>
  );
}
