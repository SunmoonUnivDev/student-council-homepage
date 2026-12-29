'use client';

import { Fragment, useState } from 'react';
import { Icon, isExternal, SmartLink } from '@/components/ui';
import { PLEDGES } from '@/lib/data/pledges';
import { asset } from '@/lib/site';

const TONE = {
  done: 'bg-mint text-accent',
  progress: 'bg-cream text-warn',
  plan: 'bg-subtle text-ink-2',
};

export function PledgeList() {
  const [open, setOpen] = useState<number | null>(PLEDGES.length - 1);

  // 휴대폰: 고른 카드 바로 아래에 펼침. 넓은 화면: 카드 세 장 아래에 펼침.
  return (
    <div className="mt-4 grid gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-5">
      {PLEDGES.map((p, i) => {
        const on = open === i;
        return (
          <Fragment key={p.no}>
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`pledge-${i}`}
              onClick={() => setOpen(on ? null : i)}
              className={`relative flex items-center gap-3.5 rounded-16 border px-4 py-4.5 text-left transition-colors lg:flex-col lg:items-stretch lg:gap-2 lg:px-6 lg:pt-5 lg:pb-6 ${
                on ? 'border-brand bg-brand text-white' : 'border-line bg-subtle hover:border-brand'
              }`}
            >
              <img
                src={asset(on && p.artSelected ? p.artSelected : p.art)}
                alt=""
                width={120}
                height={108}
                className="w-18 shrink-0 lg:order-2 lg:mx-auto lg:w-30"
              />
              <span className={`text-16 font-bold max-lg:hidden lg:order-1 lg:h-9 ${on ? 'text-lime' : 'text-accent'}`}>{p.no}</span>
              <span className="min-w-0 flex-1 lg:order-3 lg:mt-1">
                <span className={`block text-15 font-bold lg:hidden ${on ? 'text-lime' : 'text-accent'}`}>{p.no}</span>
                <span className="block text-18 font-bold lg:text-22">{p.title}</span>
                <span className="mt-1 flex flex-col text-14 font-medium lg:flex-row lg:items-center lg:gap-2 lg:text-15">
                  <span className={`font-bold ${on ? 'text-lime' : 'text-brand'}`}>세부 사업 {p.works.length}개</span>
                  <span className="h-3 w-px bg-line max-lg:hidden" />
                  <span className={on ? 'text-on-dark' : 'text-ink-2'}>{p.summary}</span>
                </span>
              </span>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full text-brand lg:absolute lg:top-5 lg:right-6 ${on ? 'bg-lime' : 'bg-white'}`}
              >
                <Icon name={on ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={22} />
              </span>
            </button>

            <section
              id={`pledge-${i}`}
              hidden={!on}
              aria-label={`${p.title} 진행 상황`}
              className="rounded-16 border border-edge px-5 py-5 lg:order-last lg:col-span-3 lg:px-7 lg:pt-5 lg:pb-6"
            >
              <div className="mb-4 flex items-center gap-3 border-b border-line pb-4 max-lg:hidden">
                <span className="rounded-8 bg-mint px-2.5 py-1 text-15 font-bold text-brand">{p.no}</span>
                <h3 className="flex-1 text-22 font-bold">{p.title}</h3>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="flex items-center gap-1.5 rounded-6 bg-subtle py-2 pr-2.5 pl-3.5 text-15 font-bold text-brand hover:bg-mint"
                >
                  접기
                  <Icon name="keyboard_arrow_up" />
                </button>
              </div>
              <div className="grid gap-7 lg:grid-cols-[1.31fr_1fr] lg:gap-0">
                <div className="lg:pr-7">
                  <h4 className="text-18 font-bold">
                    세부 사업 <span className="ml-1 text-16 text-accent">{p.works.length}개</span>
                  </h4>
                  <ul className="mt-1 divide-y divide-line">
                    {p.works.map((w) => (
                      <li
                        key={w.name}
                        className="flex flex-wrap items-center gap-x-2 gap-y-1 py-3 lg:grid lg:grid-cols-[150px_100px_1fr] lg:gap-3 lg:py-2.5"
                      >
                        <span className="text-16 font-bold">{w.name}</span>
                        <span>
                          <span className={`inline-block rounded-8 px-2.5 py-1 text-13 font-bold ${TONE[w.tone]}`}>{w.status}</span>
                        </span>
                        <span className="w-full text-15 font-medium text-ink-2">{w.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-line max-lg:border-t max-lg:pt-5 lg:border-l lg:pl-7">
                  <h4 className="text-18 font-bold">
                    진행 기록 <span className="ml-1 text-16 text-accent">{p.records.length}건</span>
                  </h4>
                  {p.emptyNote && (
                    <p className="mt-3 flex items-center gap-2.5 rounded-12 bg-subtle px-5 py-4 text-15 font-medium text-ink-2">
                      <Icon name="event" />
                      {p.emptyNote}
                    </p>
                  )}
                  <ul className="mt-1 divide-y divide-line">
                    {p.records.map((r, j) => (
                      <li key={r.date + r.title}>
                        <SmartLink href={r.href} className="flex items-center gap-3 py-3 text-15 font-medium hover:text-accent">
                          <span className={`size-1.5 shrink-0 rounded-full ${j === 0 ? 'bg-accent' : 'bg-edge'}`} />
                          <span className={`w-11 shrink-0 font-num font-bold ${j === 0 ? 'text-accent' : 'text-ink-2'}`}>{r.date}</span>
                          <span className="flex-1">{r.title}</span>
                          <Icon name={isExternal(r.href) ? 'open_in_new' : 'chevron_right'} size={18} />
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Fragment>
        );
      })}
    </div>
  );
}
