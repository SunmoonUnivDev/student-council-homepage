'use client';

import { useEffect, useState } from 'react';
import { ButtonLink, Icon } from '@/components/ui';
import { POSTS } from '@/lib/data/board';
import { DRAFT_KEY, type Draft } from '@/lib/draft';

export function DoneCard() {
  const [draft, setDraft] = useState<Draft | null>();
  useEffect(() => {
    const saved = sessionStorage.getItem(DRAFT_KEY);
    setDraft(saved ? (JSON.parse(saved) as Draft) : null);
  }, []);

  if (draft === undefined) return <div className="min-h-[500px]" />;
  if (draft === null)
    return (
      <section className="flex flex-col items-center gap-5 rounded-24 border border-line px-5 py-14 text-center">
        <p className="text-18 font-bold">작성한 건의가 없습니다.</p>
        <ButtonLink href="/board/new">건의하기</ButtonLink>
      </section>
    );

  const rows = [
    ['분류', draft.category],
    ['제목', draft.title],
    ['작성일', draft.date],
    ['공개 설정', draft.visibility],
  ];
  return (
    <section className="flex flex-col items-center gap-5 rounded-24 border border-line px-5 py-10 lg:gap-6 lg:p-14">
      <Icon name="check_circle" size={56} className="text-brand" />
      <h2 className="text-22 font-bold text-brand lg:text-26">글 번호 No.{POSTS[0].no + 1}</h2>
      <dl className="w-full max-w-[664px] divide-y divide-line">
        {rows.map(([label, value]) => (
          <div key={label} className="flex gap-6 py-4.5">
            <dt className="w-20 shrink-0 text-16 font-bold text-brand lg:w-24">{label}</dt>
            <dd className="min-w-0 text-16 font-medium lg:text-17">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="max-w-[664px] rounded-12 bg-cream px-5 py-4 text-16 font-medium text-warn">
        화면 확인용 시안이라 이 글은 저장되지 않았고, 게시판에도 올라가지 않습니다.
      </p>
      <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/board">건의 게시판 보기</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          홈으로
        </ButtonLink>
      </div>
    </section>
  );
}
