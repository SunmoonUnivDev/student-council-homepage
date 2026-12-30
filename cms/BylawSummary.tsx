'use client';

import { useFormFields } from '@payloadcms/ui';
import { parseBylaw } from '../lib/bylaws';

/** 붙여 넣은 회칙이 몇 장, 몇 조로 나뉘는지 바로 보여 준다. */
export function BylawSummary() {
  const body = useFormFields(([fields]) => fields.body?.value as string | undefined);
  const chapters = parseBylaw('x', body ?? '');
  const last = chapters.filter((c) => c.label).at(-1)?.articles.at(-1)?.title;
  const count = chapters.filter((c) => c.label).reduce((n, c) => n + c.articles.filter((a) => a.title).length, 0);
  return (
    <p className="bylaw-summary" aria-live="polite">
      {count ? `${chapters.filter((c) => c.label).length}개 장, ${count}개 조로 나뉩니다. 마지막 조는 ${last}입니다.` : '아직 장과 조를 찾지 못했습니다.'}
    </p>
  );
}
