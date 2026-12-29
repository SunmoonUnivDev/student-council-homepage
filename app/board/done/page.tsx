import type { Metadata } from 'next';
import { ButtonLink, PageHeader } from '@/components/ui';
import { DoneCard } from './DoneCard';

export const metadata: Metadata = { title: '접수 완료' };

export default function DonePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '건의하기', href: '/board/new' }]}
        title="건의가 등록되었습니다"
        description="총학생회가 확인한 뒤 건의 게시판에 답변을 달아 드려요."
        action={<ButtonLink href="/board">건의 게시판</ButtonLink>}
      />
      <div className="wrap py-10 lg:py-16">
        <DoneCard />
      </div>
    </>
  );
}
