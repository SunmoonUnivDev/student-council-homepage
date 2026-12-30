'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { asset, NAV } from '@/lib/site';
import { SearchDialog } from './SearchDialog';
import { SoonButton } from './Soon';
import { Icon } from './ui';

const LOGIN = '학교 계정 로그인은 아직 연결되지 않았습니다';
const LANGUAGE = '영어 화면은 아직 준비되지 않았습니다';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 xl:gap-2.5">
      <img src={asset('/images/logo-mark.webp')} alt="" width={62} height={62} className="size-10 xl:size-[62px]" />
      <span className="flex flex-col text-brand">
        <span className="text-17 font-black tracking-[-0.03em] xl:text-[21px]/[28px]">선문대학교 총학생회</span>
        <span className="hidden font-num text-[10.3px]/4 font-bold xl:block">SUN MOON STUDENT COUNCIL</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    menu.current?.close();
    search.current?.close();
  }, [pathname]);

  const openSearch = () => {
    menu.current?.close();
    search.current?.showModal();
  };

  return (
    <header className="relative z-30 bg-white max-xl:border-b max-xl:border-line">
      <div className="wrap flex h-[60px] items-center justify-between max-xl:pr-2 xl:h-[94px]">
        <Logo />

        <nav aria-label="주 메뉴" className="hidden xl:block">
          <ul className="flex whitespace-nowrap">
            {NAV.map((group) => (
              <li key={group.label} className="group relative">
                <Link
                  href={group.items[0].href}
                  className="block px-[34px] py-4 text-18 font-bold group-hover:text-accent"
                >
                  {group.label}
                </Link>
                {(group.items.length > 1 || group.items[0].label !== group.label) && (
                  <ul className="invisible absolute top-full left-1/2 w-[200px] -translate-x-1/2 rounded-16 border border-line bg-white p-2 opacity-0 shadow-[0_12px_32px_rgb(20_46_40/0.12)] transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={(e) => e.currentTarget.blur()}
                          className="block rounded-8 px-4 py-3 text-16 font-medium hover:bg-subtle hover:text-accent"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center whitespace-nowrap xl:flex">
          <button type="button" onClick={openSearch} aria-label="검색" className="p-2 hover:text-accent">
            <Icon name="search" size={26} />
          </button>
          <span className="mx-2 h-[19px] w-px bg-edge" />
          <SoonButton
            message={LANGUAGE}
            className="flex items-center gap-1 p-2 text-15 font-bold hover:text-accent"
          >
            <Icon name="language" size={21} />
            <span className="sr-only">언어 선택, 현재 </span>KO
            <Icon name="keyboard_arrow_down" size={17} />
          </SoonButton>
          <SoonButton
            message={LOGIN}
            className="ml-2 rounded-6 border border-edge px-4.5 py-2 text-15 font-bold text-brand hover:border-brand hover:bg-subtle"
          >
            로그인
          </SoonButton>
        </div>

        <div className="flex xl:hidden">
          <button type="button" onClick={openSearch} aria-label="검색" className="grid size-11 place-items-center">
            <Icon name="search" size={26} />
          </button>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-label="전체 메뉴 열기"
            className="grid size-11 place-items-center"
          >
            <Icon name="menu" size={26} />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="전체 메뉴"
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-white text-ink xl:hidden"
      >
        <div className="flex h-[60px] items-center justify-between border-b border-line pr-2 pl-5">
          <Logo />
          <div className="flex">
            <button type="button" onClick={openSearch} aria-label="검색" className="grid size-11 place-items-center">
              <Icon name="search" size={26} />
            </button>
            <button
              type="button"
              onClick={() => menu.current?.close()}
              aria-label="메뉴 닫기"
              className="grid size-11 place-items-center"
            >
              <Icon name="close" size={26} />
            </button>
          </div>
        </div>
        <nav aria-label="전체 메뉴">
          {NAV.map((group) => (
            <div key={group.label} className="flex border-b border-line px-5 py-3">
              <p className="w-[130px] shrink-0 py-2.5 text-15 font-bold text-ink-2">{group.label}</p>
              <ul className="flex-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => menu.current?.close()}
                      className="block py-2.5 text-17 font-bold hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3 px-5 py-6">
          <SoonButton
            message={LOGIN}
            className="h-12 flex-1 rounded-6 border border-edge text-17 font-bold text-brand hover:border-brand hover:bg-subtle"
          >
            로그인
          </SoonButton>
          <SoonButton message={LANGUAGE} className="p-2 text-15 font-bold text-ink-2">
            KO
          </SoonButton>
        </div>
      </dialog>

      <SearchDialog ref={search} />
    </header>
  );
}
