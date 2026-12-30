import { Banner } from '@/components/Banner';
import { BoardRow, EventCard, NoticeRow, PartnerCard } from '@/components/cards';
import { SectionTitle, SmartLink, TextLink } from '@/components/ui';
import { POSTS } from '@/lib/data/board';
import { getCouncil, getEvents, getNotices, getPartners, getSchedule } from '@/lib/cms';

export default async function Home() {
  const [notices, schedule, events, partners, { links }] = await Promise.all([
    getNotices(),
    getSchedule(),
    getEvents(),
    getPartners(3),
    getCouncil(),
  ]);
  return (
    <>
      <Banner />

      <div className="wrap grid gap-x-16 gap-y-10 py-10 lg:grid-cols-[1fr_462px] lg:py-17">
        <section>
          <SectionTitle title="공지사항" href="/notices" />
          <ul className="mt-4 border-t-2 border-ink lg:mt-5">
            {notices.slice(0, 4).map((n) => (
              <NoticeRow key={n.id} notice={n} />
            ))}
          </ul>
        </section>
        <section>
          <SectionTitle title="총학생회 주요일정" />
          <ul className="mt-4 flex flex-col gap-1 rounded-16 border border-line px-5 py-4 lg:mt-5 lg:gap-4 lg:px-7 lg:py-6">
            {schedule.map((s) => {
              const row = (
                <>
                  <span className="w-20 shrink-0 font-num text-18 font-bold text-brand">{s.date}</span>
                  <span className="text-16 font-bold lg:text-17">{s.title}</span>
                </>
              );
              return (
                <li key={s.id}>
                  {s.href ? (
                    <SmartLink href={s.href} className="flex items-baseline gap-4 py-2.5 hover:text-accent">
                      {row}
                    </SmartLink>
                  ) : (
                    <p className="flex items-baseline gap-4 py-2.5">{row}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="wrap py-10 lg:py-15">
        <div className="border-b-2 border-ink pb-4 lg:pb-5">
          <SectionTitle title="행사와 설문" href="/events" />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-7">
          {events.slice(0, 3).map((e) => (
            <EventCard key={e.id} event={e} compact />
          ))}
        </div>
      </section>

      <section className="wrap py-10 lg:py-15">
        <SectionTitle title="진행중인 건의사항들" href="/board" />
        <ul className="mt-4 border-t-2 border-ink lg:mt-7">
          {POSTS.slice(0, 3).map((p) => (
            <BoardRow key={p.no} post={p} />
          ))}
        </ul>
      </section>

      <section className="wrap py-10 lg:py-15">
        <div className="border-b-2 border-ink pb-4 lg:pb-5">
          <SectionTitle title="선문대생을 위한 제휴 혜택" href="/partners" />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-7">
          {partners.map((p) => (
            <PartnerCard key={p.id} partner={p} />
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-2 rounded-16 border border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:mt-8 lg:px-8 lg:py-7">
          <p className="text-18 font-bold lg:text-22">학교 근처 제휴 매장을 지도에서 찾아보세요.</p>
          <TextLink href={links.partnerMap} icon="location_on">
            네이버 지도에서 보기
          </TextLink>
        </div>
      </section>
    </>
  );
}
