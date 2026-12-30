import type { Metadata } from 'next';
import { MinutesRow } from '@/components/cards';
import { Empty } from '@/components/filters';
import { ButtonLink, PageHeader } from '@/components/ui';
import { getMinutesBySemester } from '@/lib/cms';

export const metadata: Metadata = { title: '회의록' };

export default async function MinutesPage() {
  const semesters = await getMinutesBySemester();
  return (
    <>
      <PageHeader
        crumbs={[{ label: '자료실' }, { label: '회의록' }]}
        title="회의록"
        description="전체학생대표자회의와 분야별 회의 결과를 모았습니다."
        action={<ButtonLink href="/board">건의 게시판</ButtonLink>}
      />
      <div className="wrap flex flex-col gap-12 py-10 lg:gap-16 lg:py-14">
        {semesters.map(([semester, minutes]) => (
          <section key={semester}>
            <h2 className="text-22 font-bold lg:text-32">{semester} 회의록</h2>
            <ul className="mt-6 border-t border-line lg:mt-9">
              {minutes?.map((m) => (
                <MinutesRow key={m.id} minutes={m} />
              ))}
            </ul>
          </section>
        ))}
        {semesters.length === 0 && <Empty>아직 올라온 회의록이 없습니다.</Empty>}
      </div>
    </>
  );
}
