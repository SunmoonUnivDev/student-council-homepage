import type { toEventDetail, toMinutesDetail, toNoticeDetail, toPartnerDetail, Notice } from '@/lib/shape';
import { InstaPost } from './InstaPost';
import { buttonClass, ButtonLink, Icon, PageHeader, SmartLink, Status } from './ui';

/** 공지, 제휴, 행사의 상세 화면. 홈페이지와 운영자 화면의 미리보기가 같이 쓴다. */

export function NoticeView({ notice, siblings = [] }: { notice: ReturnType<typeof toNoticeDetail>; siblings?: { label: string; item?: Notice }[] }) {
  const { post } = notice;
  return (
    <>
      <PageHeader
        crumbs={[{ label: '공지사항', href: '/notices' }]}
        title={notice.title}
        description={
          <p className="flex gap-x-5">
            <span>[{notice.tag}]</span>
            <span>총학생회</span>
            <span>{notice.published}</span>
          </p>
        }
        action={
          post.instagramUrl && (
            <ButtonLink href={post.instagramUrl} variant="secondary">
              인스타그램에서 보기
            </ButtonLink>
          )
        }
      />
      <div className="wrap py-8 lg:py-14">
        <article>
          <InstaPost post={post} />
        </article>

        <ul className="mt-12 lg:mt-16 [&>li:first-child]:border-t">
          {siblings.map(
            ({ label, item }) =>
              item && (
                <li key={label} className="border-b border-line">
                  <SmartLink href={item.href} className="flex gap-7 px-1 py-6 hover:text-accent">
                    <span className="shrink-0 text-16 font-bold text-brand">{label}</span>
                    <span className="text-17 font-medium">{item.title}</span>
                  </SmartLink>
                </li>
              ),
          )}
        </ul>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/notices" variant="secondary" icon={null}>
            목록
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

export function MinutesView({ minutes }: { minutes: ReturnType<typeof toMinutesDetail> }) {
  return (
    <>
      <PageHeader crumbs={[{ label: '자료실' }, { label: '회의록', href: '/minutes' }]} title={minutes.title} description={minutes.held} />
      <div className="wrap py-8 lg:py-14">
        <article>
          <InstaPost post={minutes.post}>
            {minutes.files.length > 0 && (
              <ul className={`flex flex-col items-start gap-3 ${minutes.post.text ? 'mt-8' : ''}`}>
                {minutes.files.map((f) => (
                  <li key={f.href} className="max-w-full">
                    <a href={f.href} target="_blank" rel="noopener" className={`${buttonClass('secondary')} max-w-full py-2.5`}>
                      <span className="min-w-0">{f.name}</span>
                      <Icon name="open_in_new" />
                      <span className="sr-only">PDF, 새 창</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </InstaPost>
        </article>
        <div className="mt-12 flex justify-center lg:mt-16">
          <ButtonLink href="/minutes" variant="secondary" icon={null}>
            목록
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

export function PartnerView({ partner: p, partnerMap }: { partner: ReturnType<typeof toPartnerDetail>; partnerMap: string }) {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '학생 복지' }, { label: '제휴 혜택', href: '/partners' }]}
        title={p.name}
        description={`${p.category} · ${p.address}`}
        action={<ButtonLink href="/partners">제휴 목록</ButtonLink>}
      />
      <div className="wrap py-8 lg:py-14">
        <article>
          <InstaPost post={p.post}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={partnerMap} icon="location_on">
                제휴 지도 보기
              </ButtonLink>
              {p.post.instagramUrl && (
                <ButtonLink href={p.post.instagramUrl} variant="secondary">
                  인스타그램에서 보기
                </ButtonLink>
              )}
            </div>
          </InstaPost>
        </article>
      </div>
    </>
  );
}

export function EventView({ event: e }: { event: ReturnType<typeof toEventDetail> }) {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '행사와 설문', href: '/events' }]}
        title={e.title}
        description={e.description}
        action={<ButtonLink href="/events">행사 목록</ButtonLink>}
      />
      <div className={`wrap grid items-start gap-8 py-8 lg:gap-18 lg:py-16 ${e.photo ? 'lg:grid-cols-[408px_minmax(0,1fr)]' : ''}`}>
        {e.photo && (
          <img
            src={e.photo.src}
            alt={e.photo.alt}
            width={e.photo.width}
            height={e.photo.height}
            className="w-full rounded-[15px] border border-line max-lg:max-w-[460px]"
          />
        )}
        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-16 font-medium text-ink-2">
            <Status tone={e.open ? 'outline' : e.winners.length ? 'solid' : 'muted'}>{e.badge}</Status>
            {e.period}
          </p>

          {e.winners.length > 0 && (
            <section className="mt-5 border-b border-line pb-6">
              <h2 className="text-26 font-bold lg:text-[30px]/[45px]">{e.resultTitle}</h2>
              <ol className="mt-4 divide-y divide-line">
                {e.winners.map((w, i) => (
                  <li
                    key={w.id}
                    className={`flex items-center gap-6 px-5 py-4.5 text-18 font-bold text-brand lg:text-22 ${i === 0 ? 'rounded-12 border! border-line' : ''}`}
                  >
                    <span className="text-17 lg:text-19">{w.rank}</span>
                    {w.name}
                  </li>
                ))}
              </ol>
              {e.winnersNote && <p className="mt-4 text-16 whitespace-pre-line text-ink-2 lg:text-18">{e.winnersNote}</p>}
            </section>
          )}

          {(e.info.length > 0 || e.note) && (
          <section className="mt-5">
            <h2 className="text-26 font-bold lg:text-[30px]/[45px]">{e.infoTitle}</h2>
            <dl className="mt-2 divide-y divide-line lg:mt-4">
              {e.info.map(({ id, label, value }) => (
                <div key={id} className="flex gap-6 px-1 py-4 text-16 text-brand lg:px-5 lg:py-5 lg:text-19">
                  <dt className="w-20 shrink-0 font-bold lg:w-24">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            {e.note && <p className="mt-4 text-16 whitespace-pre-line text-ink-2 lg:text-18">{e.note}</p>}
          </section>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {e.open && e.applyUrl && <ButtonLink href={e.applyUrl}>참가 신청하기</ButtonLink>}
            {e.instagramUrl && (
              <ButtonLink href={e.instagramUrl} variant="secondary">
                인스타그램에서 보기
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
