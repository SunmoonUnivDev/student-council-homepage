// 2026년 12월까지 코드에 있던 글을 데이터베이스로 옮긴다. 사용: npm run seed
// 이미 글이 있는 메뉴는 건너뛰므로, 운영자가 고친 글을 덮어쓰지 않는다.
import fs from 'node:fs';
import path from 'node:path';
import config from '@payload-config';
import { getPayload, type CollectionSlug } from 'payload';
import { BYLAW_GROUPS } from '../cms/content';
import type { Pledge } from '../payload-types';
import bylaws from './data/bylaws.json';
import { CONTACTS, DEPARTMENTS, LEADERS } from './data/council';
import { EVENT_DETAILS, EVENTS } from './data/events';
import { FAQS } from './data/faq';
import { LINKS } from './data/links';
import { NOTICE_ALTS, NOTICES, SCHEDULE } from './data/notices';
import { PARTNERS } from './data/partners';
import { ACTIVITIES, PLEDGES } from './data/pledges';
import posts from './data/posts.json';

const payload = await getPayload({ config });
const editedBy = '처음 옮긴 글';
const root = path.resolve(process.cwd(), 'seed');
/** 2026.11.30 → 그날 한국 날짜로 읽히는 시각 */
const at = (date: string) => `${date.replace(/\.\s*/g, '-')}T12:00:00.000Z`;

const upload = async (file: string, name: string, alt = '', mimetype = 'image/webp') => {
  const data = fs.readFileSync(path.join(root, file));
  return (await payload.create({ collection: 'media', data: { alt }, file: { data, name, mimetype, size: data.length } })).id;
};
const gallery = async (slug: keyof typeof posts, alts: string[]) => {
  const ids: number[] = [];
  for (const [i, alt] of alts.entries()) ids.push(await upload(`images/posts/${slug}/${i + 1}.webp`, `${slug}-${i + 1}.webp`, alt));
  return ids;
};
const once = async (collection: CollectionSlug, run: () => Promise<unknown>) => {
  const { totalDocs } = await payload.count({ collection, trash: true });
  if (totalDocs) return console.log(`건너뜀  ${collection} (이미 ${totalDocs}개 있음)`);
  await run();
  console.log(`옮김    ${collection} ${(await payload.count({ collection })).totalDocs}개`);
};

// 공지: 오래된 글부터 넣어야 같은 날짜 안에서도 순서가 지켜진다.
await once('notices', async () => {
  for (const n of NOTICES.toReversed()) {
    const slug = n.href.startsWith('/notices/') ? (n.href.slice(9) as keyof typeof posts) : undefined;
    const post = slug && posts[slug];
    await payload.create({
      collection: 'notices',
      data: {
        _status: 'published',
        editedBy,
        title: n.title,
        tag: n.tag as '공지',
        publishedAt: at(post ? post.date : '2026.08.27'), // 회장 인터뷰 기사 날짜
        ...(post ? { slug, photos: await gallery(slug, NOTICE_ALTS[slug]), body: post.text, instagramUrl: post.url } : { externalUrl: n.href }),
      },
    });
  }
});

await once('partners', async () => {
  for (const p of PARTNERS) {
    const slug = p.slug as keyof typeof posts;
    const { images, text, url } = posts[slug];
    const alts = Array.from({ length: images }, (_, i) =>
      i === 0 ? `${p.name} 제휴 안내 표지` : i === images - 1 ? `${p.name} 위치 안내 지도` : `${p.name} 제휴 혜택 안내`,
    );
    await payload.create({
      collection: 'partners',
      data: {
        _status: 'published',
        editedBy,
        slug,
        name: p.name,
        category: p.category,
        address: p.address,
        benefit: p.benefit,
        summary: p.summary,
        until: at(p.to),
        thumbnail: await upload(`images/partners/${slug}.webp`, `${slug}.webp`, p.name),
        photos: await gallery(slug, alts),
        body: text,
        instagramUrl: url,
      },
    });
  }
});

await once('events', async () => {
  const until: Record<string, string> = { '/events/goods-contest': '2026.11.22', '/notices/dormitory': '2026.11.22', '/events/career-talk': '2026.11.25' };
  for (const e of EVENTS.toReversed()) {
    const d = EVENT_DETAILS.find((x) => e.href === `/events/${x.slug}`);
    const image = (src: string, alt: string) => upload(src.slice(1), `event-${path.basename(src)}`, alt);
    const { docs } = await payload.find({ collection: 'notices', where: { slug: { equals: e.href.split('/')[2] } }, limit: 1, depth: 0 });
    await payload.create({
      collection: 'events',
      data: {
        _status: 'published',
        editedBy,
        slug: d?.slug,
        title: e.title,
        type: e.type as '행사',
        until: at(until[e.href]),
        meta: e.meta,
        poster: await image(e.image, e.imageAlt),
        ...(d
          ? {
              description: d.description,
              period: d.period,
              applyUrl: d.applyUrl,
              infoTitle: d.infoTitle,
              info: d.info.map(([label, value]) => ({ label, value })),
              note: d.note,
              instagramUrl: d.source.href,
              ...(d.winners && {
                resultTitle: '학우들이 선택한 굿즈',
                winners: d.winners,
                winnersNote: d.winnersNote,
                resultPhoto: await image(d.image, d.imageAlt),
              }),
            }
          : { notice: docs[0]?.id }),
      },
    });
  }
});

await once('schedules', async () => {
  for (const s of SCHEDULE) await payload.create({ collection: 'schedules', data: { editedBy, title: s.title, date: at(`2026. ${s.date}`), href: s.href } });
});

await once('faqs', async () => {
  for (const f of FAQS) {
    const { question, category, answer, link } = f;
    await payload.create({ collection: 'faqs', data: { editedBy, question, category, answer, linkLabel: link?.label, linkUrl: link?.href } });
  }
});

await once('pledges', async () => {
  // 이행률은 이제 세부 사업의 상태로 계산한다. 전에 따로 적어 두던 집계(완료 1, 진행·예정 6, 기록 없음 2)와 같게 옮긴다.
  const state = (w: (typeof PLEDGES)[number]['works'][number]) => (w.status === '일정 미공개' ? 'none' : w.status === '설문 종료' ? 'progress' : w.tone);
  for (const p of PLEDGES) {
    await payload.create({
      collection: 'pledges',
      data: {
        editedBy,
        title: p.title,
        summary: p.summary,
        art: path.basename(p.art, '.svg') as Pledge['art'],
        works: p.works.map((w) => ({ name: w.name, state: state(w), status: w.status, note: w.note })),
        records: p.records.map((r) => ({ date: at(`2026.${r.date}`), title: r.title, href: r.href })),
      },
    });
  }
});

await once('bylaws', async () => {
  const groups: Record<string, string> = { council: BYLAW_GROUPS[0], delegates: BYLAW_GROUPS[1], audit: BYLAW_GROUPS[1], election: BYLAW_GROUPS[1], clubs: BYLAW_GROUPS[1] };
  for (const b of bylaws) {
    const lines: string[] = [];
    for (const c of b.chapters) {
      lines.push('', `${c.label} ${c.title}`.trim());
      let section: string | undefined;
      for (const a of c.articles as { title: string; section?: string; text: string }[]) {
        if (a.section && a.section !== section) lines.push('', a.section);
        section = a.section;
        lines.push('', ...(a.title ? [a.title] : []), a.text);
      }
    }
    await payload.create({ collection: 'bylaws', data: { editedBy, slug: b.slug, title: b.title, group: (groups[b.slug] ?? BYLAW_GROUPS[2]) as '총학생회', body: lines.join('\n').trim() } });
  }
});

const council = await payload.findGlobal({ slug: 'council', depth: 0 });
if (council.instagram) console.log('건너뜀  총학생회 정보 (이미 있음)');
else {
  const { interview: _, ...links } = LINKS;
  await payload.updateGlobal({
    slug: 'council',
    // 연결한 파일을 검사할 때 로그인한 운영자의 권한으로 읽기 때문에 관리자로 저장한다
    user: { collection: 'users', id: 0, roles: ['admin'], validUntil: '2099-01-01T12:00:00.000Z' } as never,
    data: {
      editedBy,
      leaders: LEADERS,
      departments: DEPARTMENTS,
      location: CONTACTS[0].value,
      ...links,
      activities: ACTIVITIES.map((a) => ({ name: a.name, art: path.basename(a.art, '.svg') as Pledge['art'], note: a.note, links: a.links })),
      bylawsFile: await upload('student-bylaws.pdf', 'student-bylaws.pdf', '', 'application/pdf'),
    },
  });
  console.log('옮김    총학생회 정보');
}
process.exit(0);
