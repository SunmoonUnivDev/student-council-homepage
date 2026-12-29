import type { Metadata } from 'next';
import { ButtonLink, PageHeader, SmartLink, Status, TextLink } from '@/components/ui';
import { NOTICE_DETAILS } from '@/lib/data/notices';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return NOTICE_DETAILS.find((n) => n.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => NOTICE_DETAILS.map(({ slug }) => ({ slug }));
export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: (await find(props)).title });

export default async function NoticePage(props: Props) {
  const notice = await find(props);
  const siblings = [
    { label: '이전 글', item: notice.prev },
    { label: '다음 글', item: notice.next },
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
            <span>{notice.date}</span>
          </p>
        }
      />
      <div className="wrap py-10 lg:py-16">
        <article className="flex flex-col gap-6 border-t-2 border-ink pt-7 lg:gap-7 lg:pt-10">
          {notice.body.map((p) => (
            <p key={p} className="text-17/[1.7] whitespace-pre-line lg:text-19/[1.7]">
              {p}
            </p>
          ))}

          {notice.table && (
            <>
              <h2 className="text-18 font-bold">{notice.table.title}</h2>
              <ul className="-mt-2 border-t-2 border-brand">
                {notice.table.rows.map((r) => (
                  <li
                    key={r.title}
                    className="flex flex-col items-start gap-1 border-b border-line py-5 lg:grid lg:grid-cols-[92px_410px_1fr_108px] lg:items-center lg:gap-7 lg:px-6 lg:py-8"
                  >
                    <span className="text-15 font-bold text-brand lg:text-16">{r.category}</span>
                    <span className="text-18 font-bold lg:text-22">{r.title}</span>
                    <span className="text-16 text-ink-2 lg:text-17">{r.note}</span>
                    <Status tone={r.done ? 'solid' : 'outline'} className="max-lg:mt-1.5 lg:justify-self-center">
                      {r.status}
                    </Status>
                  </li>
                ))}
              </ul>
              <p className="text-17 text-ink-2 lg:text-18">{notice.table.after}</p>
            </>
          )}

          <div className="flex items-center gap-6 rounded-12 border border-line px-6 py-4">
            <span className="text-15 font-bold">원문</span>
            <TextLink href={notice.source}>인스타그램 원문</TextLink>
          </div>
        </article>

        <ul className="mt-10 border-t border-line">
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
