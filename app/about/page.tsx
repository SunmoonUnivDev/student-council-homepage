import type { Metadata } from 'next';
import { ButtonLink, PageHeader, TextLink } from '@/components/ui';
import { asset, LINKS } from '@/lib/site';

export const metadata: Metadata = { title: '총학생회 소개' };

const CHANNELS = [
  { label: '공식 인스타그램', href: LINKS.instagram },
  { label: '제휴 인스타그램', href: LINKS.partnerInstagram },
  { label: '카카오톡 채널', href: LINKS.kakao },
  { label: '신청 링크 모음', href: LINKS.linktree },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '총학생회 소개' }]}
        title="제41대 총학생회 채움"
        description="청춘의 한 페이지를 채우다"
        action={<ButtonLink href="/about/pledges">공약 이행 보기</ButtonLink>}
      />
      <div className="wrap py-10 lg:py-15">
        <section className="flex flex-col-reverse gap-6 rounded-24 border border-line px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-15 lg:py-14">
          <div>
            <h2 className="text-26 font-bold text-brand lg:text-34">학생과 학교 사이를 잇는 채움</h2>
            <p className="mt-3 text-17 lg:mt-4 lg:text-20 lg:tracking-normal">
              학과 대표들과 함께 학우들의 의견을 모아 학교에 전달하고,
              <br className="max-lg:hidden" /> 제휴 혜택과 참여 행사로 일상의 즐거움을 더합니다.
            </p>
            <div className="mt-3 lg:mt-4">
              <TextLink href={LINKS.interview}>총학생회장 인터뷰 읽기</TextLink>
            </div>
          </div>
          <img
            src={asset('/images/logo-mark.webp')}
            alt="채움 로고"
            width={130}
            height={130}
            className="size-24 shrink-0 sm:size-28 lg:mr-14 lg:size-[130px]"
          />
        </section>
        <dl className="mt-8 flex flex-col gap-1 border-b border-line pb-6 sm:flex-row sm:gap-6">
          <dt className="w-34 shrink-0 text-17 font-bold text-brand">찾아오시는 길</dt>
          <dd className="text-17 font-medium lg:text-18">선문대학교 아산캠퍼스 학생회관 2층 210A호</dd>
        </dl>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
          {CHANNELS.map((c) => (
            <ButtonLink key={c.href} href={c.href} variant="secondary">
              {c.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </>
  );
}
