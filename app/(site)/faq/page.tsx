import type { Metadata } from 'next';
import { ButtonLink, PageHeader } from '@/components/ui';
import { faqCategories, getFaqs } from '@/lib/cms';
import { FaqList } from './FaqList';

export const metadata: Metadata = { title: '자주 묻는 질문' };

export default async function FaqPage() {
  const faqs = await getFaqs();
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '자주 묻는 질문' }]}
        title="자주 묻는 질문"
        description="건의하기 전에 같은 질문이 있는지 먼저 찾아보세요."
        action={<ButtonLink href="/board/new">건의하기</ButtonLink>}
      />
      <div className="wrap py-8 lg:py-14">
        <FaqList faqs={faqs} categories={faqCategories(faqs)} />
      </div>
    </>
  );
}
