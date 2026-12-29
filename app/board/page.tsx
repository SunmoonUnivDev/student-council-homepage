import type { Metadata } from 'next';
import { ButtonLink, PageHeader } from '@/components/ui';
import { BoardList } from './BoardList';

export const metadata: Metadata = { title: '건의 게시판' };

export default function BoardPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '건의 게시판' }]}
        title="건의 게시판"
        description="학생들이 남긴 건의와 총학생회 답변을 모았습니다. 비공개 글은 작성자와 총학생회만 볼 수 있어요."
        action={<ButtonLink href="/board/new">건의하기</ButtonLink>}
      />
      <div className="wrap py-8 lg:py-14">
        <BoardList />
      </div>
    </>
  );
}
