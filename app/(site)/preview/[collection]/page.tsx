import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Preview } from '@/components/Preview';
import { getCouncil } from '@/lib/cms';
import { isPreviewable } from '@/lib/preview';

export const metadata: Metadata = { title: '미리보기', robots: { index: false, follow: false } };

/** 운영자 화면이 글 쓰는 칸 옆에 띄우는 화면. 글은 운영자의 브라우저에서 받으므로, 이 주소만 열면 빈 화면이다. */
export default async function PreviewPage({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (!isPreviewable(collection)) notFound();
  return <Preview collection={collection} partnerMap={(await getCouncil()).links.partnerMap} />;
}
