import { Link } from '@payloadcms/ui';
import type { CollectionSlug, ListViewServerProps } from 'payload';
import { countDocs, DRAFT, listHref, startOfToday, whereKey, type Filter } from './queries';

type Tab = { label: string; filter?: Filter };

const published: Tab[] = [
  { label: '전체' },
  { label: '게시', filter: ['_status', 'equals', 'published'] },
  { label: '임시 저장', filter: DRAFT },
];
/** 목록 위의 묶음. 날짜로 나누는 것은 볼 때마다 오늘을 기준으로 다시 센다. */
const tabsOf = (slug: string): Tab[] => {
  const today = startOfToday();
  const ahead = (field: string): Filter => [field, 'greater_than_equal', today];
  const past = (field: string): Filter => [field, 'less_than', today];
  switch (slug) {
    case 'notices':
    case 'minutes':
      return published;
    case 'partners':
      return [{ label: '전체' }, { label: '이용 중', filter: ahead('until') }, { label: '끝난 제휴', filter: past('until') }, { label: '임시 저장', filter: DRAFT }];
    case 'events':
      return [{ label: '전체' }, { label: '진행 중', filter: ahead('until') }, { label: '마감', filter: past('until') }, { label: '임시 저장', filter: DRAFT }];
    case 'schedules':
      return [{ label: '전체' }, { label: '다가오는 일정', filter: ahead('date') }, { label: '지난 일정', filter: past('date') }];
    case 'faqs':
      return [{ label: '전체' }, ...['건의', '제휴', '행사', '총학생회'].map((c) => ({ label: c, filter: ['category', 'equals', c] as Filter }))];
    case 'users':
      return [{ label: '전체' }, { label: '사용 중', filter: ahead('validUntil') }, { label: '기한 지남', filter: past('validUntil') }];
    default:
      return [];
  }
};

export async function ListTabs({ collectionConfig, params, payload, searchParams }: ListViewServerProps) {
  const { slug } = collectionConfig;
  const segments = params?.segments;
  if (Array.isArray(segments) && segments.at(-1) === 'trash') return null;
  // 지금 걸린 조건. 필터 창에서 다른 조건을 더하면 어느 묶음도 고르지 않은 상태가 된다.
  const current = Object.entries(searchParams ?? {}).filter(([key]) => key.startsWith('where'));
  const tabs = await Promise.all(
    tabsOf(slug).map(async ({ label, filter }) => ({
      label,
      count: await countDocs(payload, slug as CollectionSlug, ...(filter ? [filter] : [])),
      here: filter ? current.length === 1 && current[0][0] === whereKey(filter) && current[0][1] === filter[2] : current.length === 0,
      href: listHref(slug, filter),
    })),
  );
  if (!tabs.length) return null;
  return (
    <nav className="list-tabs" aria-label="묶어 보기">
      {tabs.map((t) => (
        <Link key={t.label} href={t.href} aria-current={t.here ? 'true' : undefined} prefetch={false}>
          {t.label} <span>{t.count}</span>
        </Link>
      ))}
    </nav>
  );
}
