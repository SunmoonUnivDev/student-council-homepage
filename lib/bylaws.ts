export type Article = { id: string; title: string; section?: string; text: string };
export type Chapter = { label: string; title: string; articles: Article[] };

const CHAPTER = /^제\s*(\d+)\s*장\s+(?!\d+\s*조)(.{1,40})$/;
const SECTION = /^제\s*(\d+)\s*절\s+(.{1,40})$/;
const ARTICLE = /^제\s*(\d+)\s*조\s*(?:\(([^)]*)\)\s*(.*))?$/;

/**
 * 회칙 전체 글을 장, 절, 조로 나눈다. 줄이 "제1장 총칙", "제1절 총회", "제1조 (명칭)", "부칙"이면 제목으로 보고,
 * 나머지는 바로 앞 조의 내용으로 본다.
 */
export function parseBylaw(slug: string, body: string): Chapter[] {
  const chapters: Chapter[] = [];
  const used = new Set<string>();
  let section: string | undefined;
  let lines: string[] | undefined;

  const addArticle = (no: string | undefined, name: string | undefined) => {
    const base = `${slug}-${chapters.at(-1)!.label ? '' : 'addendum-'}${no ?? 'note'}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    const article: Article = { id, title: no ? `제${no}조${name ? ` (${name.trim()})` : ''}` : '', ...(section && { section }), text: '' };
    chapters.at(-1)!.articles.push(article);
    lines = [];
    return article;
  };
  let article: Article | undefined;
  const addLine = (line: string) => {
    article ??= addArticle(undefined, undefined);
    lines!.push(line);
    article.text = lines!.join('\n');
  };

  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const chapter = CHAPTER.exec(line);
    if (chapter || /^부\s*칙$/.test(line)) {
      chapters.push({ label: chapter ? `제${chapter[1]}장` : '', title: chapter ? chapter[2] : '부칙', articles: [] });
      section = article = undefined;
      continue;
    }
    if (!chapters.length) continue; // 첫 장 앞의 제목이나 표지는 건너뛴다
    const s = SECTION.exec(line);
    if (s) {
      section = `제${s[1]}절 ${s[2]}`;
      article = undefined;
      continue;
    }
    const a = ARTICLE.exec(line);
    if (a) {
      article = addArticle(a[1], a[2]);
      if (a[3]) addLine(a[3]);
      continue;
    }
    addLine(line);
  }
  return chapters;
}
