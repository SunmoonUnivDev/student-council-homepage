import type { Metadata } from 'next';
import { InstaPost } from '@/components/InstaPost';
import { ButtonLink, PageHeader, SmartLink } from '@/components/ui';
import { NOTICE_ALTS, NOTICES } from '@/lib/data/notices';
import { POSTS } from '@/lib/data/posts';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  const index = NOTICES.findIndex((n) => n.href === `/notices/${slug}`);
  return { slug, index, notice: NOTICES[index], post: POSTS[slug] };
};

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(NOTICE_ALTS).map((slug) => ({ slug }));
export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).notice.title });

export default async function NoticePage(props: Props) {
  const { slug, index, notice, post } = await find(props);
  // 목록은 최신 글이 위에 있다.
  const siblings = [
    { label: '이전 글', item: NOTICES[index + 1] },
    { label: '다음 글', item: NOTICES[index - 1] },
  ];
  return (
    <>
      <PageHeader
        crumbs={[{ label: '공지사항', href: '/notices' }]}
        title={notice.title}
        description={
          <p className="flex gap-x-5">
            <span>[{notice.tag}]</span>
            <span>총학생회</span>
            <span>{post.date}</span>
          </p>
        }
        action={
          <ButtonLink href={post.url} variant="secondary">
            인스타그램에서 보기
          </ButtonLink>
        }
      />
      <div className="wrap py-8 lg:py-14">
        <article>
          <InstaPost slug={slug} post={post} alts={NOTICE_ALTS[slug]} />
        </article>

        <ul className="mt-12 border-t border-line lg:mt-16">
          {siblings.map(
            ({ label, item }) =>
              item && (
                <li key={label} className="border-b border-line">
                  <SmartLink href={item.href} className="flex gap-7 px-1 py-6 hover:text-accent">
                    <span className="shrink-0 text-16 font-bold text-brand">{label}</span>
                    <span className="text-17 font-medium">{item.title}</span>
                  </SmartLink>
                </li>
              ),
          )}
        </ul>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/notices" variant="secondary" icon={null}>
            목록
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
