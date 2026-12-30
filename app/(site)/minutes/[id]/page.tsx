import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MinutesView } from '@/components/views';
import { getMinutesDetail } from '@/lib/cms';

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => (await getMinutesDetail((await params).id)) ?? notFound();

export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).title });

export default async function MinutesDetailPage(props: Props) {
  return <MinutesView minutes={await find(props)} />;
}
