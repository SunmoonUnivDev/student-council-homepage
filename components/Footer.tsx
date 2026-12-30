import { getCouncil } from '@/lib/cms';
import { LINKS } from '@/lib/site';
import { SoonButton } from './Soon';
import { Icon } from './ui';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export async function Footer() {
  const { links } = await getCouncil();
  return (
    <footer className="bg-brand-deep text-white">
      <div className="wrap pt-8 pb-8 lg:pt-13 lg:pb-4">
        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-10">
          <div>
            <p className="text-17 font-bold lg:text-22">선문대학교 총학생회</p>
            <address className="mt-3 text-14 text-on-dark-2 not-italic lg:text-16">
              충청남도 아산시 탕정면 선문로221번길 70 <span className="inline-block">선문대학교 학생회관 2층 210A호</span>
            </address>
          </div>
          <div className="flex flex-col gap-2 text-14 lg:items-end lg:gap-5 lg:text-16">
            <div className="flex flex-wrap gap-x-5 font-medium">
              <SoonButton message="개인정보처리방침은 접수 기능과 함께 공개할 예정입니다" className="py-1.5 hover:underline">
                개인정보처리방침
              </SoonButton>
              <a href={LINKS.school} {...external} className="py-1.5 hover:underline">
                선문대학교 ↗
              </a>
              <a href={LINKS.portal} {...external} className="py-1.5 hover:underline">
                선문포털 ↗
              </a>
            </div>
            <div className="flex flex-wrap gap-x-5 lg:text-15">
              <a href={links.instagram} {...external} className="flex items-center gap-2 py-1.5 hover:underline">
                <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M17.5 6.5h.01" strokeLinecap="round" />
                </svg>
                인스타그램
              </a>
              <a href={links.kakao} {...external} className="flex items-center gap-2 py-1.5 hover:underline">
                <Icon name="chat" />
                카카오톡 채널
              </a>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 lg:mt-7 lg:border-t lg:border-brand-soft lg:pt-4">
          <p className="text-14 text-on-dark-3">
            <span className="font-num font-medium">© 2026 SUN MOON UNIVERSITY STUDENT COUNCIL</span>
            <span className="mt-1 block">디자인 확인용 시안입니다. 건의 글과 일부 숫자는 예시입니다.</span>
          </p>
          <a
            href="#top"
            aria-label="맨 위로"
            className="grid size-[42px] shrink-0 place-items-center rounded-full border border-on-dark-line hover:bg-white/10"
          >
            <Icon name="arrow_upward" size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
}
