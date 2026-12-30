'use client';

import { PartnerCard } from '@/components/cards';
import { Tabs, useQueryChoice } from '@/components/filters';
import type { Partner } from '@/lib/cms';

export function PartnerList({ partners, categories }: { partners: Partner[]; categories: string[] }) {
  const [category, setCategory] = useQueryChoice('category', categories);
  const options = [
    { value: '전체', count: partners.length },
    ...categories.map((c) => ({ value: c, count: partners.filter((p) => p.category === c).length })),
  ];
  return (
    <>
      <Tabs label="업체 분류" options={options} value={category} onChange={setCategory} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-6">
        {partners.filter((p) => category === '전체' || p.category === category).map((p) => (
          <PartnerCard key={p.id} partner={p} />
        ))}
      </div>
    </>
  );
}
