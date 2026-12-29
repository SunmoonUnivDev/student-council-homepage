import type { Metadata } from 'next';
import { BOARD_TONE } from '@/components/cards';
import { SoonButton } from '@/components/Soon';
import { buttonClass, ButtonLink, Icon, PageHeader, Status } from '@/components/ui';
import { POSTS, type BoardPost } from '@/lib/data/board';

type Props = { params: Promise<{ no: string }> };
const find = async ({ params }: Props) => {
  const { no } = await params;
  return POSTS.find((p) => String(p.no) === no)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ no: String(p.no) }));
export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const post = await find(props);
  return { title: post.locked ? '비공개 글' : post.title };
};

const crumbs = [{ label: '참여·건의' }, { label: '건의 게시판', href: '/board' }];

function Meta({ post }: { post: BoardPost }) {
  return (
    <p className="flex flex-wrap gap-x-5">
      <span>[{post.category}]</span>
      <span>No.{post.no}</span>
      <span>{post.author}</span>
      <span>{post.date}</span>
      {!post.locked && <span>조회 {post.views}</span>}
    </p>
  );
}

export default async function PostPage(props: Props) {
  const post = await find(props);
  const back = <ButtonLink href="/board">목록</ButtonLink>;

  if (post.locked) {
    return (
      <>
        <PageHeader crumbs={crumbs} title="비공개 글입니다" description={<Meta post={post} />} action={back} />
        <div className="wrap py-10 lg:py-16">
          <section className="flex flex-col items-center gap-3 rounded-16 border border-line px-5 py-12 text-center lg:gap-4 lg:py-16">
            <Icon name="lock" size={40} className="text-brand" />
            <h2 className="text-20 font-bold lg:text-22">작성자와 총학생회만 볼 수 있는 글입니다</h2>
            <p className="text-16 text-ink-2">작성자라면 학교 계정으로 로그인한 뒤 글과 답변을 확인할 수 있어요.</p>
            <div className="mt-4 flex w-full flex-col justify-center gap-3 sm:flex-row">
              <SoonButton message="학교 계정 로그인은 아직 연결되지 않았습니다" className={buttonClass()}>
                학교 계정으로 로그인
              </SoonButton>
              <ButtonLink href="/board" variant="secondary" className="lg:min-h-12!">
                목록으로
              </ButtonLink>
            </div>
          </section>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader crumbs={crumbs} title={post.title} description={<Meta post={post} />} action={back} />
      <div className="wrap flex flex-col gap-8 py-10 lg:gap-12 lg:py-16">
        <article>
          <h2 className="text-22 font-bold lg:text-26">건의 내용</h2>
          <p className="mt-3 border-b border-line pb-6 text-17/[1.7] lg:mt-4 lg:text-19/[1.7]">{post.body}</p>

          <section className="mt-6 rounded-16 border border-line p-5 lg:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-20 font-bold lg:text-22">총학생회 답변</h2>
              <Status tone={BOARD_TONE[post.status]}>{post.status}</Status>
              {post.answer && <span className="text-14 font-medium text-ink-2">{post.answer.date}</span>}
            </div>
            {post.answer ? (
              <>
                <p className="mt-4 text-16">{post.answer.intro}</p>
                <dl className="mt-2">
                  {[
                    ['학교 측 답변', post.answer.school],
                    ['다음 확인 사항', post.answer.next],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6 lg:py-4">
                      <dt className="w-34 shrink-0 text-17 font-bold text-brand">{label}</dt>
                      <dd className="text-17 font-medium lg:text-18">{value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="mt-4 text-16 text-ink-2">
                {post.status === '처리 중'
                  ? '담당 부서에 전달했고 답변을 기다리고 있습니다. 답변이 오면 이곳에 올립니다.'
                  : '총학생회가 내용을 확인하고 있습니다. 답변이 준비되면 이곳에 올립니다.'}
              </p>
            )}
          </section>
        </article>

        <section className="flex flex-col gap-4 rounded-16 border border-line px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:py-7">
          <p className="text-18 font-bold text-brand lg:text-22">같은 불편을 겪으셨나요?</p>
          <ButtonLink href="/board/new" variant="secondary">
            새 건의 작성
          </ButtonLink>
        </section>
      </div>
    </>
  );
}
