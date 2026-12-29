'use client';

import { PartnerCard } from '@/components/cards';
import { Tabs, useQueryChoice } from '@/components/filters';
import { PARTNER_CATEGORIES, PARTNERS } from '@/lib/data/partners';

const OPTIONS = [
  { value: '전체', count: PARTNERS.length },
  ...PARTNER_CATEGORIES.map((c) => ({ value: c, count: PARTNERS.filter((p) => p.category === c).length })),
];

export function PartnerList() {
  const [category, setCategory] = useQueryChoice('category', PARTNER_CATEGORIES);
  return (
    <>
      <Tabs label="업체 분류" options={OPTIONS} value={category} onChange={setCategory} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-6">
        {PARTNERS.filter((p) => category === '전체' || p.category === category).map((p) => (
          <PartnerCard key={p.slug} partner={p} />
        ))}
      </div>
    </>
  );
}
