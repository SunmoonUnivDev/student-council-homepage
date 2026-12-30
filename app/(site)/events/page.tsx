import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';
import { EVENT_FILTERS, getEvents } from '@/lib/cms';
import { EventList } from './EventList';

export const metadata: Metadata = { title: '행사와 설문' };

export default async function EventsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '행사와 설문' }]}
        title="행사와 설문"
        description="총학생회가 여는 행사와 설문을 모았습니다. 신청은 각 행사 화면에서 할 수 있어요."
      />
      <div className="wrap py-8 lg:py-14">
        <EventList events={await getEvents()} filters={EVENT_FILTERS} />
      </div>
    </>
  );
}
