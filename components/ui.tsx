import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { ICONS } from './icons';

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 -960 960 960"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export const isExternal = (href: string) => /^https?:/.test(href);

/** 사이트 안은 Link, 밖은 새 창으로 여는 링크 */
export function SmartLink({ href, children, ...rest }: { href: string } & Omit<ComponentProps<'a'>, 'href'>) {
  if (!isExternal(href)) return <Link href={href} {...rest}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (새 창)</span>
    </a>
  );
}

const BUTTON = {
  primary: 'bg-brand text-white hover:bg-accent',
  secondary: 'border border-edge bg-white text-brand hover:border-brand hover:bg-subtle',
};

export const buttonClass = (variant: keyof typeof BUTTON = 'primary') =>
  `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-6 px-6 text-17 font-bold transition-colors ${BUTTON[variant]}`;

export function ButtonLink({
  href,
  variant,
  icon,
  className = '',
  children,
}: {
  href: string;
  variant?: keyof typeof BUTTON;
  icon?: IconName | null;
  className?: string;
  children: ReactNode;
}) {
  const name = icon === undefined ? (isExternal(href) ? 'open_in_new' : 'chevron_right') : icon;
  return (
    <SmartLink href={href} className={`${buttonClass(variant)} lg:min-h-13 ${className}`}>
      {children}
      {name && <Icon name={name} />}
    </SmartLink>
  );
}

export function TextLink({ href, icon, children }: { href: string; icon?: IconName; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="inline-flex shrink-0 items-center gap-1.5 py-1.5 text-16 font-bold text-brand hover:text-accent hover:underline hover:underline-offset-4"
    >
      {children}
      <Icon name={icon ?? (isExternal(href) ? 'open_in_new' : 'chevron_right')} size={19} />
    </SmartLink>
  );
}

/** 공지 분류처럼 테두리만 있는 태그 */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-8 shrink-0 items-center rounded-6 border border-edge bg-white px-3 text-15 font-bold text-ink-2">
      {children}
    </span>
  );
}

const STATUS = {
  solid: 'border-brand bg-brand text-white',
  outline: 'border-brand bg-white text-brand',
  muted: 'border-edge bg-white text-ink-3',
};

export function Status({
  tone,
  small,
  className = '',
  children,
}: {
  tone: keyof typeof STATUS;
  small?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-6 border font-bold whitespace-nowrap ${
        small ? 'px-2 py-0.5 text-13' : 'h-8 px-3 text-15'
      } ${STATUS[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export type Crumb = { label: string; href?: string };

export function PageHeader({
  crumbs,
  title,
  description,
  action,
}: {
  crumbs: Crumb[];
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="border-b border-line">
      <div className="wrap pt-7 pb-7 lg:py-12">
        <nav aria-label="현재 위치">
          <ol className="flex flex-wrap items-center gap-x-2.5 text-16 font-medium text-ink-2">
            <li>
              <Link href="/" className="hover:text-brand hover:underline">
                홈
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-x-2.5">
                {i === 0 ? <Icon name="chevron_right" size={18} /> : <span aria-hidden="true">/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-4 flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-[940px]">
            <h1 className="text-28 font-bold text-brand lg:text-46">{title}</h1>
            {description && <div className="mt-2 text-16 text-ink-2 lg:text-19">{description}</div>}
          </div>
          {action}
        </div>
      </div>
    </div>
  );
}

/** 라벨과 값이 나란히 놓이는 정보 줄 */
export function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:gap-6">
      <dt className="shrink-0 text-17 font-bold text-brand sm:w-34">{label}</dt>
      <dd className="text-17 font-medium lg:text-18">{children}</dd>
    </div>
  );
}

/** 구역 제목과 오른쪽 전체 보기 링크 */
export function SectionTitle({ title, href, linkLabel = '전체 보기' }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-22 font-bold lg:text-34">{title}</h2>
      {href && <TextLink href={href}>{linkLabel}</TextLink>}
    </div>
  );
}
