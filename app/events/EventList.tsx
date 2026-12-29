'use client';

import { EventCard } from '@/components/cards';
import { Empty, Tabs, useQueryChoice } from '@/components/filters';
import { EVENT_FILTERS, EVENTS } from '@/lib/data/events';

const OPTIONS = [
  { value: '전체', count: EVENTS.length },
  ...EVENT_FILTERS.map((f) => ({ value: f, count: EVENTS.filter((e) => e.filter === f).length })),
];

export function EventList() {
  const [filter, setFilter] = useQueryChoice('status', EVENT_FILTERS);
  const list = EVENTS.filter((e) => filter === '전체' || e.filter === filter);
  return (
    <>
      <Tabs label="진행 상태" options={OPTIONS} value={filter} onChange={setFilter} />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {list.map((e) => (
          <EventCard key={e.title} event={e} />
        ))}
      </div>
      {list.length === 0 && <Empty>지금은 「{filter}」 행사가 없습니다.</Empty>}
    </>
  );
}
