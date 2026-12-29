import type { Metadata } from 'next';
import Link from 'next/link';
import { ButtonLink, Icon, PageHeader, Tag } from '@/components/ui';
import { MINUTES } from '@/lib/data/notices';

export const metadata: Metadata = { title: '회의록' };

export default function MinutesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '자료실' }, { label: '회의록' }]}
        title="회의록"
        description="전체학생대표자회의와 분야별 회의 결과를 모았습니다."
        action={<ButtonLink href="/board">건의 게시판</ButtonLink>}
      />
      <div className="wrap py-10 lg:py-14">
        <h2 className="text-22 font-bold lg:text-32">2026학년도 2학기 회의록</h2>
        <ul className="mt-6 border-t border-line lg:mt-9">
          {MINUTES.map((m) => (
            <li key={m.title} className="border-b border-line">
              <Link href={m.href} className="group flex items-center gap-4 py-5 transition-colors hover:bg-subtle lg:gap-6 lg:px-4 lg:py-7">
                <span className="flex flex-1 flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-6">
                  <Tag>회의 결과</Tag>
                  <span className="text-17 font-bold group-hover:text-accent lg:text-20">{m.title}</span>
                </span>
                <span className="shrink-0 text-16 text-ink-2">{m.month}</span>
                <Icon name="chevron_right" className="text-brand lg:ml-2" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
