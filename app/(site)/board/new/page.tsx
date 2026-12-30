import type { Metadata } from 'next';
import { ButtonLink, PageHeader } from '@/components/ui';
import { getCouncil } from '@/lib/cms';
import { PostForm } from './PostForm';

export const metadata: Metadata = { title: '의견 보내기' };

const STEPS = ['총학생회 접수 확인', '담당 부서에 전달', '학교 답변과 조치 확인', '총학생회 답변 등록'];

export default async function NewPostPage() {
  const { links } = await getCouncil();
  return (
    <>
      <PageHeader
        crumbs={[{ label: '참여·건의' }, { label: '건의하기' }]}
        title="의견 보내기"
        action={<ButtonLink href="/board">건의 게시판</ButtonLink>}
      />
      <div className="wrap grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,408px)] lg:gap-16 lg:py-16">
        <PostForm kakao={links.kakao} />
        <aside className="flex flex-col gap-5">
          <section className="rounded-20 border border-line p-6 lg:p-8">
            <h2 className="text-20 font-bold lg:text-22">이렇게 적어주시면 확인이 빨라요</h2>
            <p className="mt-4 text-16 text-ink-2 lg:text-17">
              장소와 시간, 반복 빈도, 불편했던 점을 함께 적어 주세요. 예를 들어 “오후 수업 중 강의실에서 와이파이가 여러 번
              끊겨요.”처럼 작성할 수 있어요.
            </p>
            <p className="mt-4 text-16 font-medium text-brand lg:text-17">
              문의에 필요하지 않은 학번, 전화번호, 타인의 얼굴이나 개인 정보는 제외해 주세요.
            </p>
          </section>
          <section className="rounded-20 border border-line p-6 lg:p-8">
            <h2 className="text-20 font-bold lg:text-22">접수 후 이렇게 진행돼요</h2>
            <ol className="mt-4 flex flex-col gap-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-4 text-17 font-medium">
                  <span className="font-num font-bold text-brand">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </>
  );
}
