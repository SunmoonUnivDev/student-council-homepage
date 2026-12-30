import { TextLink } from '@/components/ui';

const Line = () => <div aria-hidden="true" className="mx-auto h-6 w-px bg-edge lg:h-8" />;

type Props = {
  leaders: { role: string; name?: string | null }[];
  departments: { name: string; duty: string }[];
};

export function OrgChart({ leaders, departments }: Props) {
  return (
    <section id="organization" className="mt-14 scroll-mt-6 lg:mt-20">
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink pb-4 lg:pb-5">
        <h2 className="text-22 font-bold lg:text-34">조직도</h2>
        <TextLink href="/bylaws#council-18">회칙 제18조 보기</TextLink>
      </div>

      <div className="mt-8 lg:mt-12">
        {leaders.map((s, i) => (
          <div key={s.role}>
            <div
              className={`mx-auto w-full max-w-[300px] rounded-12 px-6 py-4 text-center ${
                i === 0 ? 'bg-brand text-white' : 'border border-brand text-brand'
              }`}
            >
              <p className="text-15 font-medium">{s.role}</p>
              <p className="text-20 font-bold">{s.name || '확인 후 공개'}</p>
            </div>
            <Line />
          </div>
        ))}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
          {departments.map((d) => (
            <li key={d.name} className="group relative lg:px-1.5 lg:pt-8 xl:px-2">
              {/* 넓은 화면에서 부서를 잇는 선. 양 끝 부서는 절반만 긋는다. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 hidden h-px bg-edge group-first:left-1/2 group-last:right-1/2 lg:block"
              />
              <span aria-hidden="true" className="absolute top-0 left-1/2 hidden h-8 w-px bg-edge lg:block" />
              <div className="h-full rounded-12 border border-line px-5 py-4 lg:px-4 lg:py-5">
                <h3 className="text-18 font-bold text-brand lg:text-20">{d.name}</h3>
                <p className="mt-1 text-16 text-ink-2 lg:mt-2">{d.duty}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
