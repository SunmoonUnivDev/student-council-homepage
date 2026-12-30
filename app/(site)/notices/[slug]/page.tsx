import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NoticeView } from '@/components/views';
import { getNotice, getNotices } from '@/lib/cms';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => (await getNotice((await params).slug)) ?? notFound();

export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).title });

export default async function NoticePage(props: Props) {
  const notice = await find(props);
  // 목록은 최신 글이 위에 있다.
  const notices = await getNotices();
  const index = notices.findIndex((n) => n.id === notice.id);
  const siblings = [
    { label: '이전 글', item: notices[index + 1] },
    { label: '다음 글', item: notices[index - 1] },
  ];
  return <NoticeView notice={notice} siblings={siblings} />;
}
