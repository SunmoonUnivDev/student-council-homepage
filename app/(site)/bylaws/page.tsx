import type { Metadata } from 'next';
import { buttonClass, Icon, PageHeader } from '@/components/ui';
import { Empty } from '@/components/filters';
import { getBylaws, getCouncil } from '@/lib/cms';
import { Bylaws } from './Bylaws';

export const metadata: Metadata = { title: '학생회칙' };

export default async function BylawsPage() {
  const [bylaws, { bylawsFile }] = await Promise.all([getBylaws(), getCouncil()]);
  return (
    <>
      <PageHeader
        crumbs={[{ label: '자료실' }, { label: '학생회칙' }]}
        title="학생회칙"
        description="총학생회와 학생자치기구의 회칙을 장과 조문별로 찾아볼 수 있습니다."
        action={
          bylawsFile && (
            <a href={bylawsFile} download="선문대학교 학생자치단체 회칙.pdf" className={`${buttonClass()} lg:min-h-13`}>
              원문 PDF 받기
              <Icon name="download" />
            </a>
          )
        }
      />
      <div className="wrap py-10 lg:py-14">
        {bylaws.length ? <Bylaws bylaws={bylaws} /> : <Empty>아직 올라온 회칙이 없습니다.</Empty>}
      </div>
    </>
  );
}
