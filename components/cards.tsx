import Link from 'next/link';
import type { BoardPost } from '@/lib/data/board';
import type { EventItem, Minutes, Notice, Partner } from '@/lib/shape';
import { Icon, isExternal, SmartLink, Status, Tag } from './ui';

export const BOARD_TONE = { '답변 완료': 'solid', '처리 중': 'outline', '답변 대기': 'muted' } as const;

export function BoardRow({ post }: { post: BoardPost }) {
  return (
    <li className="border-b border-line">
      <Link
        href={`/board/${post.no}`}
        className="group flex flex-col items-start gap-2.5 py-5 transition-colors hover:bg-subtle sm:flex-row sm:gap-3 sm:px-6 sm:py-6"
      >
        <Status tone={BOARD_TONE[post.status]} className="h-7! w-[86px]">
          {post.status}
        </Status>
        <span className="min-w-0">
          <span className="flex items-center gap-2.5 text-17 font-bold group-hover:text-accent sm:text-18">
            {post.title}
            {post.locked && (
              <>
                <Icon name="lock" size={18} className="text-ink-3" />
                <span className="sr-only">비공개 글</span>
              </>
            )}
          </span>
          <span className="mt-1.5 flex flex-wrap gap-x-4 text-14 font-medium text-ink-2">
            <span>No.{post.no}</span>
            <span>{post.category}</span>
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>조회 {post.views}</span>
          </span>
        </span>
      </Link>
    </li>
  );
}

/** 마지막 낱말과 아이콘을 묶어서 아이콘만 다음 줄로 떨어지지 않게 한다 */
function TitleWithIcon({ title }: { title: string }) {
  const cut = title.lastIndexOf(' ') + 1;
  return (
    <>
      {title.slice(0, cut)}
      <span className="whitespace-nowrap">
        {title.slice(cut)}
        <Icon name="open_in_new" size={16} className="ml-1.5 inline align-[-2px] text-ink-3" />
      </span>
    </>
  );
}

export function NoticeRow({ notice }: { notice: Notice }) {
  return (
    <li className="border-b border-line">
      <SmartLink
        href={notice.href}
        className="group flex items-center gap-3.5 py-5 transition-colors hover:bg-subtle sm:gap-4.5"
      >
        <Tag>{notice.tag}</Tag>
        <span className="min-w-0 flex-1 text-16 font-bold group-hover:text-accent lg:text-17">
          {isExternal(notice.href) ? <TitleWithIcon title={notice.title} /> : notice.title}
        </span>
        <span className="shrink-0 text-16 text-ink-2">{notice.month}</span>
      </SmartLink>
    </li>
  );
}

export function MinutesRow({ minutes }: { minutes: Minutes }) {
  return (
    <li className="border-b border-line">
      <Link href={minutes.href} className="group flex items-center gap-4 py-5 transition-colors hover:bg-subtle lg:gap-6 lg:px-4 lg:py-7">
        <span className="flex flex-1 flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-6">
          <Tag>회의 결과</Tag>
          <span className="text-17 font-bold group-hover:text-accent lg:text-20">{minutes.title}</span>
        </span>
        <span className="shrink-0 text-16 text-ink-2">{minutes.month}</span>
        <Icon name="chevron_right" className="text-brand lg:ml-2" />
      </Link>
    </li>
  );
}

export function EventCard({ event, compact }: { event: EventItem; compact?: boolean }) {
  return (
    <Link
      href={event.href}
      className="group flex flex-col overflow-hidden rounded-[14px] border border-[#dde4de] bg-white transition-colors hover:border-brand"
    >
      <img
        src={event.poster?.src ?? '/images/logo-mark.webp'}
        alt={event.poster?.alt ?? ''}
        width={512}
        height={640}
        loading="lazy"
        className={`w-full object-cover object-top ${compact ? 'aspect-4/3' : 'aspect-4/5'}`}
      />
      <span className="flex flex-1 flex-col px-5 pt-4 pb-5 lg:px-6">
        <span className="flex items-center justify-between text-15 font-bold text-brand">
          {event.type}
          <Status tone={event.filter === '종료' ? 'muted' : 'solid'} small>
            {event.badge}
          </Status>
        </span>
        <span className="mt-2 flex items-center justify-between gap-3 text-20 font-bold group-hover:text-accent lg:text-22">
          {event.title}
          <Icon name="chevron_right" size={23} className="text-brand" />
        </span>
        <span className="mt-1.5 text-16 text-ink-3">{event.meta}</span>
      </span>
    </Link>
  );
}

/** 휴대폰에서는 가로 카드, 태블릿부터 세로 카드 */
export function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <Link
      href={partner.href}
      className="group flex overflow-hidden rounded-16 border border-line bg-white transition-colors hover:border-brand sm:flex-col sm:rounded-20"
    >
      <span className="relative w-28 shrink-0 sm:w-full">
        <img
          src={partner.thumbnail?.src ?? '/images/logo-mark.webp'}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover sm:static sm:aspect-[406/216]"
        />
        <span className="absolute top-2 left-2 rounded-8 border border-edge bg-white px-2 py-0.5 text-13 font-bold text-ink-2 sm:top-4 sm:left-4 sm:px-3 sm:py-1 sm:text-15">
          {partner.category}
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col p-4 sm:px-6 sm:pt-5 sm:pb-6 xl:px-7">
        <span className="flex flex-wrap items-baseline justify-between gap-x-3 text-14 font-medium text-ink-2 sm:text-17 sm:font-bold xl:text-19">
          {partner.name}
          <span className="hidden text-15 font-medium sm:inline">{partner.until}. 까지</span>
        </span>
        <span className="mt-0.5 text-18 font-bold text-brand group-hover:text-accent sm:mt-1 sm:text-22 xl:text-26">
          {partner.benefit}
        </span>
        <span className="mt-1 flex items-center justify-between gap-2 text-14 font-medium sm:mt-5 sm:border-t sm:border-line sm:pt-5 sm:text-16">
          {partner.summary}
          <Icon name="chevron_right" size={22} className="hidden text-ink-2 sm:block" />
        </span>
        <span className="mt-1 text-13 text-ink-2 sm:hidden">{partner.until}. 까지</span>
      </span>
    </Link>
  );
}
