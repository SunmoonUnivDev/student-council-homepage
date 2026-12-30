import type { Metadata } from 'next';
import { Icon, isExternal, PageHeader, SmartLink } from '@/components/ui';
import { getCouncil, getPledges, type PledgeState } from '@/lib/cms';

export const metadata: Metadata = { title: '공약 이행' };

/** 막대는 예정, 진행 중, 완료 세 칸 중 어디까지 왔는지를 보인다. 몇 %인지가 아니다. */
const BAR: Record<PledgeState, string> = {
  done: 'w-full justify-end bg-brand text-white',
  progress: 'w-2/3 justify-end bg-lime text-ink',
  plan: 'w-1/3 justify-end bg-neutral text-ink',
  none: 'w-full justify-center border-2 border-dashed border-field text-ink-2',
};

export default async function PledgesPage() {
  const [{ pledges, asOf }, { activities }] = await Promise.all([getPledges(), getCouncil()]);
  const works = pledges.flatMap((p) => p.works);
  const done = works.filter((w) => w.state === 'done').length;
  const progress = works.filter((w) => w.state === 'progress').length;
  return (
    <>
      <PageHeader crumbs={[{ label: '총학생회 소개', href: '/about' }, { label: '공약 이행' }]} title="공약 이행" />
      <div className="wrap flex flex-col gap-10 py-9 lg:gap-14 lg:py-14">
        <div>
          <div className="flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
            <h2 className="text-26 font-bold lg:text-34">
              세부 사업 {works.length}개 중{' '}
              {done > 0 && <span className="text-accent">{done}개를 {progress > 0 ? '마쳤고' : '마쳤습니다'}</span>}
              {done > 0 && progress > 0 && ', '}
              {(progress > 0 || done === 0) && <span className="whitespace-nowrap">{progress}개를 진행하고 있습니다</span>}
            </h2>
            {asOf && <p className="shrink-0 text-15 font-medium text-ink-2">{asOf}. 기준</p>}
          </div>
          <div className="mt-7 border-t-2 border-brand lg:mt-9">
            {pledges.map((p) => (
              <section key={p.no} className="grid gap-5 border-b border-edge py-7 lg:grid-cols-[250px_1fr] lg:gap-12 lg:py-9">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3">
                  <img src={p.art} alt="" width={96} height={86} className="w-16 lg:w-24" />
                  <div>
                    <p className="text-15 font-bold text-accent">{p.no}</p>
                    <h3 className="text-20 font-bold lg:text-22">{p.title}</h3>
                  </div>
                </div>
                <div className="min-w-0">
                  <div aria-hidden="true" className="grid grid-cols-[1fr_440px] gap-8 pb-1 text-14 font-bold text-ink-2 max-lg:hidden">
                    <span>세부 사업</span>
                    <span className="grid grid-cols-3">
                      <span>예정</span>
                      <span>진행 중</span>
                      <span>완료</span>
                    </span>
                  </div>
                  <ul className="divide-y divide-line">
                    {p.works.map((w) => (
                      <li key={w.name} className="grid gap-3 py-4 lg:grid-cols-[1fr_440px] lg:items-center lg:gap-8">
                        <div>
                          <h4 className="text-17 font-bold">{w.name}</h4>
                          <p className="text-15 font-medium text-ink-2">{w.note}</p>
                        </div>
                        <div className={`relative h-9 overflow-hidden rounded-8 ${w.state === 'none' ? '' : 'bg-subtle'}`}>
                          {w.state !== 'none' && (
                            <span aria-hidden="true" className="absolute inset-0 grid grid-cols-3 divide-x divide-field">
                              <span />
                              <span />
                              <span />
                            </span>
                          )}
                          <span className={`relative flex h-full items-center gap-1.5 rounded-8 px-3 text-15 font-bold whitespace-nowrap ${BAR[w.state]}`}>
                            {w.state === 'done' && <Icon name="check_circle" size={18} />}
                            {w.state === 'progress' && w.status !== '진행 중' ? `진행 중 · ${w.status}` : w.status}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {p.records.length > 0 && (
                    <details className="group mt-2">
                      <summary className="flex w-fit list-none items-center gap-1.5 py-2 text-15 font-bold text-brand hover:text-accent">
                        진행 기록 {p.records.length}건
                        <Icon name="keyboard_arrow_down" className="transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="divide-y divide-line rounded-12 bg-subtle px-4 py-1 lg:px-5">
                        {p.records.map((r) => (
                          <li key={r.date + r.title}>
                            <SmartLink href={r.href} className="flex items-start gap-3 py-2.5 text-15 font-medium hover:text-accent">
                              <span className="w-11 shrink-0 font-num font-bold text-accent">{r.date}</span>
                              <span className="flex-1">{r.title}</span>
                              <Icon name={isExternal(r.href) ? 'open_in_new' : 'chevron_right'} size={18} className="mt-0.5" />
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>

        <section>
          <div className="flex flex-col gap-x-4 gap-y-1 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-22 font-bold lg:text-26">그 밖의 총학생회 활동</h2>
            <p className="text-15 font-medium text-ink-2">세부 사업 {works.length}개에는 들어가지 않습니다</p>
          </div>
          <ul className="mt-4 divide-y divide-line border-y border-line lg:mt-5">
            {activities.map((a) => (
              <li key={a.name} className="flex flex-col gap-2 py-4 lg:flex-row lg:items-center lg:gap-4 lg:px-3 lg:py-3.5">
                <span className="flex w-[200px] items-center gap-3 text-16 font-bold">
                  <img src={a.art} alt="" width={40} height={36} />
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
