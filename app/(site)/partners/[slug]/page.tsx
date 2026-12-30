import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PartnerView } from '@/components/views';
import { getCouncil, getPartner } from '@/lib/cms';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => (await getPartner((await params).slug)) ?? notFound();

export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).name });

export default async function PartnerPage(props: Props) {
  const p = await find(props);
  const { links } = await getCouncil();
  return <PartnerView partner={p} partnerMap={links.partnerMap} />;
}
