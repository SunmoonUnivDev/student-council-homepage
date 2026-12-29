import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';
import { NoticeList } from './NoticeList';

export const metadata: Metadata = { title: '공지사항' };

export default function NoticesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '공지사항' }]}
        title="공지사항"
        description="총학생회 공지와 회의 결과, 학생회비 안내를 한곳에 모았습니다."
      />
      <div className="wrap py-10 lg:py-16">
        <NoticeList />
      </div>
    </>
  );
}
