import type { CollectionSlug, Payload, Where } from 'payload';
import { day } from '../../lib/date';

/** 오늘 0시(한국 시각). 이 시각부터가 「아직 안 끝난 것」이다. */
export const startOfToday = () => new Date(`${day(new Date())}T00:00:00+09:00`).toISOString();

/** 임시 저장이 있는 메뉴 */
export const DRAFTABLE: CollectionSlug[] = ['notices', 'minutes', 'partners', 'events'];

/** 목록 화면과 같은 방식(가장 최근에 저장한 내용)으로 센다. */
export const countDocs = async (payload: Payload, collection: CollectionSlug, ...filters: Filter[]) =>
  (await payload.find({ collection, where: { and: filters.map(toWhere) }, draft: true, limit: 1, depth: 0 })).totalDocs;

/** 목록에 거는 조건 하나 (칸, 비교, 값) */
export type Filter = [field: string, operator: 'equals' | 'greater_than_equal' | 'less_than', value: string];
export const toWhere = ([field, operator, value]: Filter): Where => ({ [field]: { [operator]: value } });
/** 조건을 주소에 담는 이름. Payload의 필터 창이 알아보는 형식이다. */
export const whereKey = ([field, operator]: Filter) => `where[or][0][and][0][${field}][${operator}]`;
/** 그 조건을 건 목록 화면의 주소 */
export const listHref = (slug: string, filter?: Filter) =>
  `/admin/collections/${slug}${filter ? `?${whereKey(filter)}=${encodeURIComponent(filter[2])}` : ''}`;
export const DRAFT: Filter = ['_status', 'equals', 'draft'];
