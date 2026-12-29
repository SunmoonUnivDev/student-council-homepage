'use client';

import { useRef, useState } from 'react';
import type { Post } from '@/lib/data/posts';
import { asset } from '@/lib/site';
import { Icon } from './ui';

const ARROW =
  'absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-edge bg-white text-brand hover:border-brand hover:bg-subtle disabled:invisible sm:grid';

/** 인스타그램 게시물처럼 사진을 옆으로 넘겨 보고, 그 아래에 글을 보여 준다. */
export function InstaPost({ slug, post, alts }: { slug: string; post: Post; alts: string[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' });

  return (
    <div className="mx-auto max-w-[720px]">
      <section aria-label="게시물 사진" className="relative">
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
        {post.images > 1 && (
          <>
            <button type="button" aria-label="이전 사진" disabled={index === 0} onClick={() => go(index - 1)} className={`${ARROW} left-3 xl:-left-18`}>
              <Icon name="chevron_left" size={26} />
            </button>
            <button
              type="button"
              aria-label="다음 사진"
              disabled={index === post.images - 1}
              onClick={() => go(index + 1)}
              className={`${ARROW} right-3 xl:-right-18`}
            >
              <Icon name="chevron_right" size={26} />
            </button>
          </>
        )}
      </section>
      <div className="mt-3 flex items-center justify-between gap-4 text-15 text-ink-2">
        <span>사진을 누르면 크게 볼 수 있습니다</span>
        {post.images > 1 && (
          <span aria-live="polite" className="shrink-0 font-num font-bold">
            <span className="sr-only">사진 </span>
            {index + 1} / {post.images}
          </span>
        )}
      </div>
      <p className="mt-6 border-t border-line pt-7 text-16/[1.75] whitespace-pre-line lg:mt-8 lg:pt-9 lg:text-18/[1.8]">{post.text}</p>
    </div>
  );
}
