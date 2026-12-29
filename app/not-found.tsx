import { ButtonLink, PageHeader } from '@/components/ui';

export default function NotFound() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: '없는 페이지' }]}
        title="페이지를 찾을 수 없습니다"
        description="주소가 바뀌었거나 삭제된 페이지입니다."
      />
      <div className="wrap py-14">
        <ButtonLink href="/">홈으로</ButtonLink>
      </div>
    </>
  );
}
