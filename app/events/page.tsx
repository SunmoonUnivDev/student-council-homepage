import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';
import { EventList } from './EventList';

export const metadata: Metadata = { title: '행사와 모집' };

export default function EventsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '행사와 모집' }]}
        title="행사와 모집"
        description="총학생회가 여는 행사와 모집 공고를 모았습니다. 신청은 각 행사 화면에서 할 수 있어요."
      />
      <div className="wrap py-8 lg:py-14">
        <EventList />
      </div>
    </>
  );
}
