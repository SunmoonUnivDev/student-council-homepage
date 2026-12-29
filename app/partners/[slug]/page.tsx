import type { Metadata } from 'next';
import { ButtonLink, Icon, InfoRow, PageHeader } from '@/components/ui';
import { PARTNERS } from '@/lib/data/partners';
import { LINKS } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return PARTNERS.find((p) => p.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => PARTNERS.map(({ slug }) => ({ slug }));
export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).name });

export default async function PartnerPage(props: Props) {
  const p = await find(props);
  return (
    <>
      <PageHeader
        crumbs={[{ label: '학생 복지' }, { label: '제휴 혜택', href: '/partners' }]}
        title={p.name}
        description={`${p.category} · ${p.address}`}
        action={<ButtonLink href="/partners">제휴 목록</ButtonLink>}
      />
      <div className="wrap grid gap-8 py-8 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-13 lg:py-15">
        <section
          aria-label="혜택"
          className="flex flex-col rounded-24 bg-brand px-5 py-6 text-white lg:min-h-[464px] lg:p-9"
        >
          <div className="flex items-center justify-between gap-4 text-18 font-bold lg:text-20">
            {p.condition}
            <Icon name="sell" size={36} />
          </div>
          <div className="flex-1 content-center py-3">
            <p className="font-num text-[56px]/[1.3] font-bold tracking-[-0.03em] lg:text-[80px]/[1.4]">{p.amount}</p>
            <p className="text-20 font-bold lg:text-28">{p.amountNote}</p>
          </div>
          <p className="flex gap-4 border-t border-brand-muted pt-4 font-num text-17 font-bold lg:text-18">
            {p.from} <span aria-label="부터">—</span> {p.to}
          </p>
        </section>
        <section>
          <h2 className="border-b border-line pb-3 text-22 font-bold lg:text-26">이용 전 확인해 주세요</h2>
          <dl>
            {p.rows.map(([label, value]) => (
              <InfoRow key={label} label={label}>
                {value}
              </InfoRow>
            ))}
          </dl>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={LINKS.partnerMap} icon="location_on">
              제휴 지도 보기
            </ButtonLink>
            <ButtonLink href={p.source} variant="secondary">
              제휴 공지 원문
            </ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
}
