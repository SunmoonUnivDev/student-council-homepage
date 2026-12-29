import type { Metadata } from 'next';
import { ButtonLink, PageHeader, Status } from '@/components/ui';
import { EVENT_DETAILS } from '@/lib/data/events';
import { asset } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return EVENT_DETAILS.find((e) => e.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => EVENT_DETAILS.map(({ slug }) => ({ slug }));
export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).title });

export default async function EventPage(props: Props) {
  const e = await find(props);
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '행사와 모집', href: '/events' }]}
        title={e.title}
        description={e.description}
        action={<ButtonLink href="/events">행사 목록</ButtonLink>}
      />
      <div className="wrap grid items-start gap-8 py-8 lg:grid-cols-[408px_minmax(0,1fr)] lg:gap-18 lg:py-16">
        <img
          src={asset(e.image)}
          alt={e.imageAlt}
          width={512}
          height={640}
          className="w-full rounded-[15px] border border-line max-lg:max-w-[460px]"
        />
        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-16 font-medium text-ink-2">
            <Status tone={e.open ? 'outline' : e.winners ? 'solid' : 'muted'}>{e.badge}</Status>
            {e.period}
          </p>

          {e.winners && (
            <section className="mt-5 border-b border-line pb-6">
              <h2 className="text-26 font-bold lg:text-[30px]/[45px]">학우들이 선택한 굿즈</h2>
              <ol className="mt-4 divide-y divide-line">
                {e.winners.map((w, i) => (
                  <li
                    key={w.rank}
                    className={`flex items-center gap-6 px-5 py-4.5 text-18 font-bold text-brand lg:text-22 ${i === 0 ? 'rounded-12 border! border-line' : ''}`}
                  >
                    <span className="text-17 lg:text-19">{w.rank}</span>
                    {w.name}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-16 text-ink-2 lg:text-18">{e.winnersNote}</p>
            </section>
          )}

          <section className="mt-5">
            <h2 className="text-26 font-bold lg:text-[30px]/[45px]">{e.infoTitle}</h2>
            <dl className="mt-2 divide-y divide-line lg:mt-4">
              {e.info.map(([label, value]) => (
                <div key={label} className="flex gap-6 px-1 py-4 text-16 text-brand lg:px-5 lg:py-5 lg:text-19">
                  <dt className="w-20 shrink-0 font-bold lg:w-24">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            {e.note && <p className="mt-4 text-16 text-ink-2 lg:text-18">{e.note}</p>}
          </section>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {e.open && e.applyUrl && <ButtonLink href={e.applyUrl}>참가 신청하기</ButtonLink>}
            <ButtonLink href={e.source.href} variant={e.open ? 'secondary' : 'primary'}>
              {e.source.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
