'use client';

import { useEffect, useState } from 'react';
import { asset } from '@/lib/site';
import { Icon } from './ui';

// fade: 배경색이 사진 위로 옅어지는 구간 [불투명도, 가로 위치 %]. 피그마 배너의 그라데이션 값.
const SCENES = [
  { id: 'spring', name: '봄', place: '벚꽃 아래 등굣길', bg: '#fcf6f3', fade: [[1, 42], [0.89, 46], [0.53, 52], [0.14, 58], [0, 62]] },
  { id: 'summer', name: '여름', place: '숲과 본관 앞 광장', bg: '#eef6fb', fade: [[1, 21], [0.96, 32], [0.83, 41], [0.36, 49], [0, 57]] },
  { id: 'autumn', name: '가을', place: '가을빛이 드는 정문', bg: '#fff7e8', fade: [[1, 30], [0.96, 33], [0.83, 41], [0.36, 49], [0, 57]] },
  { id: 'winter', name: '겨울', place: '눈 내린 성화학숙', bg: '#f1f7fb', fade: [[1, 27], [0.96, 32], [0.83, 41], [0.36, 49], [0, 57]] },
  { id: 'night', name: '야경', place: '해가 진 뒤의 광장', bg: '#141b37', fade: [[1, 24], [0.96, 32], [0.74, 41], [0.21, 49], [0, 57]] },
];
const FADE_MOBILE = [[1, 43], [0.75, 50], [0.3, 58], [0, 68]];
const START = 3;
const INTERVAL = 5000;

const alpha = (hex: string, a: number) => hex + Math.round(a * 255).toString(16).padStart(2, '0');
const gradient = (dir: string, bg: string, stops: number[][]) =>
  `linear-gradient(${dir}, ${bg} 0%, ${stops.map(([a, p]) => `${alpha(bg, a)} ${p}%`).join(', ')})`;

export function Banner() {
  const [index, setIndex] = useState(START);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // 첫 장면이 뜬 다음에 나머지 사진을 받는다.
    setReady(true);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SCENES.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const scene = SCENES[index];
  const dark = scene.id === 'night';

  return (
    <section
      aria-label="캠퍼스 풍경"
      className="relative h-[500px] overflow-hidden transition-colors duration-700 sm:h-[620px] lg:h-[760px]"
      style={{ backgroundColor: scene.bg }}
    >
      {SCENES.map((s, i) =>
        i === START || ready ? (
          <div
            key={s.id}
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <picture>
              <source media="(min-width: 1024px)" srcSet={asset(`/images/banner/${s.id}.webp`)} />
              <img
                src={asset(`/images/banner/${s.id}-m.webp`)}
                alt=""
                fetchPriority={i === START ? 'high' : 'low'}
                className="absolute right-0 bottom-0 h-[58%] w-full object-cover lg:h-full lg:w-4/5"
              />
            </picture>
            <div className="absolute inset-0 lg:hidden" style={{ background: gradient('180deg', s.bg, FADE_MOBILE) }} />
            <div className="absolute inset-0 max-lg:hidden" style={{ background: gradient('90deg', s.bg, s.fade) }} />
          </div>
        ) : null,
      )}

      <div
        className={`wrap relative flex h-full flex-col transition-colors duration-700 max-lg:pt-9 lg:justify-center ${
          dark ? 'text-white' : 'text-brand'
        }`}
      >
        <p className={`flex items-center gap-3 text-16 font-bold lg:text-18 ${dark ? 'text-[#daeac0]' : 'text-accent'}`}>
          <span className={`h-0.5 w-[34px] ${dark ? 'bg-[#bcd77d]' : 'bg-accent'}`} />
          선문대학교 제41대 총학생회 채움
        </p>
        <h1 className="mt-3 font-slogan text-[36px]/[1.3] font-bold tracking-[-0.02em] lg:mt-4 lg:text-[52px]/[1.3]">
          청춘의 한 페이지를
          <span className={`block ${dark ? 'text-lime' : 'text-accent'}`}>채우다</span>
        </h1>
        <p className="mt-3 flex items-center gap-2 text-16 font-medium lg:mt-6">
          <Icon name="location_on" />
          {scene.place}
        </p>
        <div className="mt-2 flex items-center lg:mt-5">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${s.name} 장면 보기`}
              aria-current={i === index}
              className="flex h-8 items-center pr-2.5"
            >
              <span
                className={`h-2.5 rounded-full bg-current transition-[width,opacity] duration-300 ${
                  i === index ? 'w-8' : 'w-2.5 opacity-35'
                }`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? '자동 넘김 멈추기' : '자동 넘김 시작'}
            className="ml-1 grid size-8 place-items-center"
          >
            <Icon name={playing ? 'pause' : 'play_arrow'} />
          </button>
        </div>
      </div>
    </section>
  );
}
