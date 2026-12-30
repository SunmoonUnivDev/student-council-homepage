import { Gutter, Link } from '@payloadcms/ui';
import type { AdminViewServerProps } from 'payload';
import { dots } from '../../lib/date';
import type { User } from '../../payload-types';
import { hasIcon, MenuIcon } from './icons';
import { countDocs, DRAFT, DRAFTABLE, listHref, startOfToday, type Filter } from './queries';

const EDITED = ['notices', 'minutes', 'partners', 'events', 'schedules', 'faqs', 'pledges', 'bylaws'] as const;
const time = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false });

/** 로그인하면 처음 보는 화면. 지금 챙길 것과 최근에 고친 글을 보여 준다. */
export async function Dashboard({ initPageResult }: AdminViewServerProps) {
  const { payload, user } = initPageResult.req;
  const me = user as unknown as User;
  if (!me.roles?.some((r) => r === 'admin' || r === 'editor')) {
    return (
      <Gutter className="home">
        <h1>{me.name}님의 운영자 화면</h1>
        <p className="home__sub">아직 맡은 메뉴가 없습니다. 필요한 역할은 관리자에게 요청해 주세요.</p>
      </Gutter>
    );
  }

  const today = startOfToday();
  const soon = new Date(Date.parse(today) + 30 * 864e5).toISOString();
  const open: Filter = ['until', 'greater_than_equal', today];
  const past: Filter = ['until', 'less_than', today];
  const live: Filter = ['_status', 'equals', 'published'];
  const [drafts, openEvents, partners, ending, ended, recent] = await Promise.all([
    Promise.all(DRAFTABLE.map(async (slug) => ({ slug, count: await countDocs(payload, slug, DRAFT) }))),
    countDocs(payload, 'events', open, live),
    countDocs(payload, 'partners', open, live),
    countDocs(payload, 'partners', open, live, ['until', 'less_than', soon]),
    countDocs(payload, 'partners', past, live),
    Promise.all(
      EDITED.map(async (slug) => {
        const { docs } = await payload.find({ collection: slug, draft: true, sort: '-updatedAt', limit: 6, depth: 0 });
        const label = String(payload.collections[slug].config.labels.plural);
        return docs.map((d) => {
          const doc = d as unknown as Record<string, string>;
          return { slug, label, id: d.id, title: doc.title ?? doc.name ?? doc.question ?? '제목 없음', by: doc.editedBy, draft: doc._status === 'draft', at: d.updatedAt };
        });
      }),
    ),
  ]);
  const waiting = drafts.reduce((n, d) => n + d.count, 0);
  const latest = recent.flat().sort((a, b) => b.at.localeCompare(a.at)).slice(0, 8);

  const stats = [
    { label: '게시를 기다리는 글', value: waiting, href: listHref(drafts.find((d) => d.count)?.slug ?? 'notices', DRAFT), note: waiting ? '임시 저장' : '모두 게시됨', warn: false },
    { label: '모집 중인 행사', value: openEvents, href: listHref('events', open), note: undefined, warn: false },
    { label: '이용할 수 있는 제휴', value: partners, href: listHref('partners', open), note: ending ? `${ending}곳 30일 안에 끝남` : undefined, warn: ending > 0 },
    { label: '기간이 끝난 제휴', value: ended, href: listHref('partners', past), note: ended ? '연장하거나 지우기' : undefined, warn: ended > 0 },
  ];

  return (
    <Gutter className="home">
      <h1>대시보드</h1>
      <p className="home__sub">{dots(new Date(), '. ')}. 지금 챙길 것과 최근에 고친 글입니다.</p>

      <ul className="home__stats">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} prefetch={false}>
              <span className="home__label">{s.label}</span>
              <span className="home__value">
                {s.value}
                {s.note && <span className={`home__note ${s.warn ? 'home__note--warn' : ''}`}>{s.note}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="home__card" aria-labelledby="recent">
        <h2 id="recent">최근에 고친 글</h2>
        <ul>
          {latest.map((d) => (
            <li key={`${d.slug}-${d.id}`}>
              <Link href={`/admin/collections/${d.slug}/${d.id}`} prefetch={false}>
                <span className="title-cell__pic">{hasIcon(d.slug) && <MenuIcon name={d.slug} />}</span>
                <span className="title-cell__text">
                  <strong>{d.title}</strong>
                  <small>{d.label}</small>
                </span>
                {d.draft && <span className="home__note">임시 저장</span>}
                <span className="home__by">{d.by}</span>
                <time dateTime={d.at}>
                  {dots(d.at, '. ')} {time.format(new Date(d.at))}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Gutter>
  );
}
