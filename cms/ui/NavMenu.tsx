'use client';

import { Link, useNav, useWindowInfo } from '@payloadcms/ui';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { asset } from '../../lib/site';
import { MenuIcon, type IconName } from './icons';

export type NavGroup = { label: string; items: { label: string; href: string; icon: IconName; drafts: number }[] };

export function NavMenu({ groups, user }: { groups: NavGroup[]; user: { name: string; roles: string } }) {
  const pathname = usePathname();
  const { hydrated, navOpen, navRef, setNavOpen, shouldAnimate } = useNav();
  const { breakpoints } = useWindowInfo();

  // Payload는 화면 폭이 1440px 이하면 메뉴를 접는다. 노트북에서도 늘 보이도록, 접는 처리가 끝난 직후에 다시 편다.
  useEffect(() => {
    if (breakpoints?.l && !breakpoints.m && !document.body.classList.contains('preview-open')) queueMicrotask(() => setNavOpen(true));
  }, [breakpoints?.l, breakpoints?.m, setNavOpen]);

  const isHere = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const item = (label: string, href: string, icon: IconName, here: boolean, drafts = 0) => (
    <li key={href}>
      <Link href={href} className="side__link" aria-current={here ? 'page' : undefined} prefetch={false}>
        <MenuIcon name={icon} />
        <span className="side__text">{label}</span>
        {drafts > 0 && (
          <span className="side__count" title="아직 게시하지 않은 글">
            {drafts}
            <span className="side__sr">개 임시 저장</span>
          </span>
        )}
      </Link>
    </li>
  );

  return (
    <aside
      className={['nav side', navOpen && 'nav--nav-open', shouldAnimate && 'nav--nav-animate', hydrated && 'nav--nav-hydrated'].filter(Boolean).join(' ')}
      inert={!navOpen || undefined}
    >
      <div className="side__scroll" ref={navRef}>
        <div className="side__brand">
          <Link href="/admin" className="side__home" prefetch={false}>
            <img src={asset('/images/logo-mark.webp')} alt="" width={38} height={38} />
            <span>
              <strong>총학생회 운영자</strong>
              <small>선문대학교</small>
            </span>
          </Link>
          <button type="button" className="side__close" onClick={() => setNavOpen(false)} aria-label="메뉴 닫기">
            ✕
          </button>
        </div>

        <nav aria-label="운영자 메뉴">
          <ul>{item('대시보드', '/admin', 'home', pathname === '/admin')}</ul>
          {groups.map((g) => (
            <section key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.items.map((i) => item(i.label, i.href, i.icon, isHere(i.href), i.drafts))}</ul>
            </section>
          ))}
        </nav>

        <div className="side__foot">
          <a href="/" target="_blank" rel="noopener" className="side__link">
            <MenuIcon name="external" />
            <span className="side__text">홈페이지 열기</span>
          </a>
          <div className="side__me">
            <Link href="/admin/account" prefetch={false} title="내 계정">
              <strong>{user.name}</strong>
              <small>{user.roles}</small>
            </Link>
            <Link href="/admin/logout" prefetch={false} className="side__logout" aria-label="로그아웃" title="로그아웃">
              <MenuIcon name="logout" />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
