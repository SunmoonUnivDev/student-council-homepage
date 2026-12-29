import type { Metadata } from 'next';
import { InstaPost } from '@/components/InstaPost';
import { ButtonLink, PageHeader } from '@/components/ui';
import { PARTNERS } from '@/lib/data/partners';
import { POSTS } from '@/lib/data/posts';
import { LINKS } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return PARTNERS.find((p) => p.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => PARTNERS.map(({ slug }) => ({ slug }));
export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).name });

export default async function PartnerPage(props: Props) {
  const p = await find(props);
  const post = POSTS[p.slug];
  return (
    <>
      <PageHeader
        crumbs={[{ label: '학생 복지' }, { label: '제휴 혜택', href: '/partners' }]}
        title={p.name}
        description={`${p.category} · ${p.address}`}
        action={<ButtonLink href="/partners">제휴 목록</ButtonLink>}
      />
      <div className="wrap py-8 lg:py-14">
        <article>
          <InstaPost
            slug={p.slug}
            post={post}
            alts={Array.from({ length: post.images }, (_, i) =>
              i === 0 ? `${p.name} 제휴 안내 표지` : i === post.images - 1 ? `${p.name} 위치 안내 지도` : `${p.name} 제휴 혜택 안내`,
            )}
          >
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={LINKS.partnerMap} icon="location_on">
                제휴 지도 보기
              </ButtonLink>
              <ButtonLink href={post.url} variant="secondary">
                인스타그램에서 보기
              </ButtonLink>
            </div>
          </InstaPost>
        </article>
      </div>
    </>
  );
}
