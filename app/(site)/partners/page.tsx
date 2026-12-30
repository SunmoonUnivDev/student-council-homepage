import type { Metadata } from 'next';
import { ButtonLink, PageHeader } from '@/components/ui';
import { getCouncil, getPartners, partnerCategories } from '@/lib/cms';
import { PartnerList } from './PartnerList';

export const metadata: Metadata = { title: '제휴 혜택' };

const FORM = `/board/new?category=${encodeURIComponent('제휴')}`;

export default async function PartnersPage() {
  const [partners, { links }] = await Promise.all([getPartners(), getCouncil()]);
  return (
    <>
      <PageHeader
        crumbs={[{ label: '학생 복지' }]}
        title="제휴 혜택 찾기"
        description="방문 전에 적용 지점과 인원, 결제 조건을 확인하세요."
        action={<ButtonLink href={links.partnerMap}>네이버 지도 열기</ButtonLink>}
      />
      <div className="wrap py-8 lg:py-14">
        <PartnerList partners={partners} categories={partnerCategories(partners)} />
        <section className="mt-8 flex flex-col gap-5 rounded-20 border border-line px-5 py-6 lg:mt-7 lg:flex-row lg:items-center lg:justify-between lg:px-9 lg:py-8">
          <div>
            <h2 className="text-20 font-bold text-brand lg:text-22">원하는 제휴처가 있나요?</h2>
            <p className="mt-1 text-16 font-medium text-ink-2">새로운 업체를 추천하거나 이용 중 겪은 불편을 알려주세요.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:gap-4">
            <ButtonLink href={FORM} variant="secondary">
              업체 추천
            </ButtonLink>
            <ButtonLink href={FORM} variant="secondary">
              이용 불편 접수
            </ButtonLink>
            <ButtonLink href={FORM}>기업 제안</ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
}
