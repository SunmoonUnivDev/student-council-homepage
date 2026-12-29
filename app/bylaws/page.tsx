import type { Metadata } from 'next';
import { buttonClass, Icon, PageHeader } from '@/components/ui';
import { asset } from '@/lib/site';
import { Bylaws } from './Bylaws';

export const metadata: Metadata = { title: '학생회칙' };

export default function BylawsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '자료실' }, { label: '학생회칙' }]}
        title="학생회칙"
        description="총학생회와 학생자치기구의 회칙을 장과 조문별로 찾아볼 수 있습니다."
        action={
          <a
            href={asset('/files/student-bylaws.pdf')}
            download="선문대학교 학생자치단체 회칙.pdf"
            className={`${buttonClass()} lg:min-h-13`}
          >
            원문 PDF 받기
            <Icon name="download" />
          </a>
        }
      />
      <div className="wrap py-10 lg:py-14">
        <Bylaws />
      </div>
    </>
  );
}
