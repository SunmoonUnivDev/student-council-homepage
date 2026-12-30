'use client';

import { EventCard } from '@/components/cards';
import { Empty, Tabs, useQueryChoice } from '@/components/filters';
import type { EventItem } from '@/lib/cms';

export function EventList({ events, filters }: { events: EventItem[]; filters: string[] }) {
  const [filter, setFilter] = useQueryChoice('status', filters);
  const options = [
    { value: '전체', count: events.length },
    ...filters.map((f) => ({ value: f, count: events.filter((e) => e.filter === f).length })),
  ];
  const list = events.filter((e) => filter === '전체' || e.filter === filter);
  return (
    <>
      <Tabs label="진행 상태" options={options} value={filter} onChange={setFilter} />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {list.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
      {list.length === 0 && <Empty>지금은 「{filter}」 행사가 없습니다.</Empty>}
    </>
  );
}
