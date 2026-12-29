import type { Metadata } from 'next';
import { SoonButton } from '@/components/Soon';
import { buttonClass, Icon, PageHeader } from '@/components/ui';
import { Bylaws } from './Bylaws';

export const metadata: Metadata = { title: '학생회칙' };

export default function BylawsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '자료실' }, { label: '학생회칙' }]}
        title="학생회칙"
        description="학생회의 조직과 운영 기준을 장과 조문별로 찾아볼 수 있습니다."
        action={
          <SoonButton message="회칙 원문 파일을 받으면 연결할 예정입니다" className={`${buttonClass()} lg:min-h-13`}>
            원문 PDF 받기
            <Icon name="download" />
          </SoonButton>
        }
      />
      <div className="wrap py-10 lg:py-14">
        <Bylaws />
      </div>
    </>
  );
}
