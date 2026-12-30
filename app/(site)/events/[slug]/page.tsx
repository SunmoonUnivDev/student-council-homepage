import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EventView } from '@/components/views';
import { getEvent } from '@/lib/cms';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => (await getEvent((await params).slug)) ?? notFound();

export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).title });

export default async function EventPage(props: Props) {
  return <EventView event={await find(props)} />;
}
