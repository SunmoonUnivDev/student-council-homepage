import type { ServerProps } from 'payload';
import type { User } from '../../payload-types';
import { ROLES } from '../users';
import { hasIcon, type IconName } from './icons';
import { NavMenu, type NavGroup } from './NavMenu';
import { countDocs, DRAFT, DRAFTABLE } from './queries';

type Props = ServerProps & { visibleEntities: { collections: string[]; globals: string[] } };

/** 운영자 화면의 왼쪽 메뉴. 볼 수 있는 메뉴만 나오고, 옆의 숫자는 아직 게시하지 않은 글이다. */
export async function Nav({ payload, user, visibleEntities }: Props) {
  const { collections, globals } = payload.config;
  const entities = [
    ...collections
      .filter((c) => visibleEntities.collections.includes(c.slug))
      .map((c) => ({ slug: c.slug, label: c.labels.plural, group: c.admin.group, href: `/admin/collections/${c.slug}` })),
    ...globals
      .filter((g) => visibleEntities.globals.includes(g.slug))
      .map((g) => ({ slug: g.slug, label: g.label, group: g.admin.group, href: `/admin/globals/${g.slug}` })),
  ];
  const drafts = Object.fromEntries(
    await Promise.all(
      DRAFTABLE.filter((s) => visibleEntities.collections.includes(s)).map(async (s) => [s, await countDocs(payload, s, DRAFT)] as const),
    ),
  );

  const groups: NavGroup[] = [];
  for (const { slug, label, group, href } of entities) {
    const name = typeof group === 'string' ? group : '';
    let target = groups.find((g) => g.label === name);
    if (!target) groups.push((target = { label: name, items: [] }));
    const icon: IconName = hasIcon(slug) ? slug : 'minutes';
    target.items.push({ label: String(label), href, icon, drafts: drafts[slug] ?? 0 });
  }

  const me = user as unknown as User | null;
  const roles = ROLES.filter((r) => me?.roles?.includes(r.value)).map((r) => r.label);
  return <NavMenu groups={groups} user={{ name: me?.name ?? '', roles: roles.join(', ') }} />;
}
