import { getBylaws, getEvents, getFaqs, getMinutes, getNotices, getPartners } from '@/lib/cms';
import { POSTS } from '@/lib/data/board';
import { NAV } from '@/lib/site';

export type SearchEntry = { group: string; title: string; href: string; text: string };

/** 상단 검색창이 처음 열릴 때 한 번 받아 가는 목록. 게시한 글만 들어간다. */
export async function GET() {
  const [notices, minutes, events, partners, faqs, bylaws] = await Promise.all([
    getNotices(),
    getMinutes(),
    getEvents(),
    getPartners(),
    getFaqs(),
    getBylaws(),
  ]);
  const entries: SearchEntry[] = [
    ...NAV.flatMap((g) => g.items.map((i) => ({ group: '메뉴', title: i.label, href: i.href, text: g.label }))),
    { group: '소개', title: '조직도', href: '/about#organization', text: '총학생회 회장 부회장 부서 집행부' },
    { group: '소개', title: '연락처', href: '/about#contact', text: '총학생회 사무실 위치 전화 이메일 운영 시간' },
    ...notices.map((n) => ({ group: '공지', title: n.title, href: n.href, text: n.tag })),
    ...minutes.map((m) => ({ group: '회의', title: m.title, href: m.href, text: '회의록' })),
    ...events.map((e) => ({ group: '행사', title: e.title, href: e.href, text: `${e.type} ${e.meta}` })),
    ...partners.map((p) => ({ group: '제휴', title: p.name, href: p.href, text: `${p.category} ${p.benefit} ${p.summary}` })),
    ...POSTS.map((p) => ({ group: '건의', title: p.title, href: `/board/${p.no}`, text: p.category })),
    ...faqs.map((f) => ({ group: '질문', title: f.question, href: `/faq#${f.id}`, text: `${f.category} ${f.answer}` })),
    ...bylaws.flatMap((b) =>
      b.chapters.flatMap((c) =>
        c.articles.map((a) => ({
          group: '회칙',
          title: `${b.title} ${a.title || c.title}`,
          href: `/bylaws#${a.id}`,
          text: `${c.title} ${a.text}`,
        })),
      ),
    ),
  ];
  return Response.json(entries, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
