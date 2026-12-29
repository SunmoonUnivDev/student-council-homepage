import type { Metadata } from 'next';
import { ButtonLink, Icon, isExternal, PageHeader, SmartLink } from '@/components/ui';
import { ACTIVITIES, PLEDGE_COUNT } from '@/lib/data/pledges';
import { asset } from '@/lib/site';
import { PledgeList } from './PledgeList';

export const metadata: Metadata = { title: '공약 이행' };

const GROUPS = [
  { label: '완료', count: PLEDGE_COUNT.done, color: 'bg-brand' },
  { label: '진행·예정', count: PLEDGE_COUNT.progress, color: 'bg-lime' },
  { label: '공개 기록 없음', count: PLEDGE_COUNT.none, color: 'bg-neutral' },
];
const total = GROUPS.reduce((sum, g) => sum + g.count, 0);
const rate = Math.round((PLEDGE_COUNT.done / total) * 100);

export default function PledgesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '총학생회 소개', href: '/about' }, { label: '공약 이행' }]}
        title="공약 이행"
        description="공약을 선택하면 세부 사업별 진행 상황과 날짜별 기록을 볼 수 있습니다."
        action={<ButtonLink href="/board">건의 게시판</ButtonLink>}
      />
      <div className="wrap flex flex-col gap-9 py-10 lg:py-14">
        <section
          aria-label="공약 이행률"
          className="flex flex-col gap-5 rounded-16 border border-field p-5 lg:flex-row lg:items-center lg:gap-8 lg:px-8 lg:py-6"
        >
          <div className="flex items-center gap-4 lg:gap-6">
            <p className="shrink-0 font-num text-[52px]/[72px] font-bold whitespace-nowrap tracking-[-0.05em] text-brand lg:text-[58px]/[72px]">{rate}%</p>
            <div>
              <p className="flex items-center gap-2.5 text-20 font-bold">
                공약 이행률
                <span className="rounded-8 bg-cream px-2.5 py-1 text-13 font-bold tracking-normal text-warn">산정 예시</span>
              </p>
              <p className="mt-1 text-16 font-medium text-ink-2">
                세부 사업 {total}개 중 {PLEDGE_COUNT.done}개 완료 확인
              </p>
            </div>
          </div>
          <span className="h-px bg-line lg:h-16 lg:w-px" />
          <div className="flex-1">
            <div aria-hidden="true" className="flex gap-1 lg:gap-1.5">
              {GROUPS.flatMap((g) =>
                Array.from({ length: g.count }, (_, i) => <span key={g.label + i} className={`h-4.5 flex-1 rounded-6 ${g.color}`} />),
              )}
            </div>
            <ul className="mt-3.5 flex flex-wrap gap-x-7 gap-y-2">
              {GROUPS.map((g) => (
                <li key={g.label} className="flex items-center gap-2 text-15 font-medium text-ink-2">
                  <span className={`size-2.5 rounded-full ${g.color}`} />
                  {g.label} <strong className="text-16 text-ink">{g.count}개</strong>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-22 font-bold lg:text-32">채움의 3대 공약</h2>
            <p className="flex shrink-0 items-center gap-1.5 text-14 font-medium text-ink-2 lg:text-15">
              <Icon name="event" size={19} />
              2026. 11. 30. 기준
            </p>
          </div>
          <PledgeList />
        </section>

        <section>
          <div className="flex flex-col gap-x-4 gap-y-1 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-22 font-bold lg:text-26">그 밖의 총학생회 활동</h2>
            <p className="text-15 font-medium text-ink-2">공약 이행률 집계에서 제외</p>
          </div>
          <ul className="mt-4 divide-y divide-line border-y border-line lg:mt-5">
            {ACTIVITIES.map((a) => (
              <li key={a.name} className="flex flex-col gap-2 py-4 lg:flex-row lg:items-center lg:gap-4 lg:px-3 lg:py-3.5">
                <span className="flex w-[200px] items-center gap-3 text-16 font-bold">
                  <img src={asset(a.art)} alt="" width={40} height={36} />
                  {a.name}
                </span>
                <span className="flex-1 text-16 font-medium text-ink-2">{a.note}</span>
                <span className="-ml-2 flex flex-wrap lg:ml-0 lg:gap-4">
                  {a.links.map((l) => (
                    <SmartLink key={l.label} href={l.href} className="flex items-center gap-1.5 p-2 text-15 font-bold text-brand hover:text-accent">
                      {l.label}
                      <Icon name={isExternal(l.href) ? 'open_in_new' : 'chevron_right'} size={16} />
                    </SmartLink>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
