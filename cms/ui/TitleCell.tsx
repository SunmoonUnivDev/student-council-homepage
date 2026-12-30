import { DefaultCell } from '@payloadcms/ui';
import type { ClientField, DefaultServerCellComponentProps } from 'payload';

type Row = Record<string, unknown>;
const firstText = (...values: unknown[]) => values.find((v): v is string => typeof v === 'string');

/** 목록의 첫 칸: 동그란 사진(없으면 첫 글자)과 이름, 그 아래 분류 한 줄 */
export async function TitleCell({ cellData, collectionSlug, field, link, linkURL, payload, rowData, viewType }: DefaultServerCellComponentProps) {
  const row = (rowData ?? {}) as Row;
  // 목록에는 사진이 번호로만 들어 있다
  const id = [row.thumbnail, row.poster, ...(Array.isArray(row.photos) ? row.photos : [])].find((v) => typeof v === 'number');
  const photo = id ? await payload.findByID({ collection: 'media', id, depth: 0, disableErrors: true }) : undefined;
  const src = photo?.mimeType?.startsWith('image/') && photo.filename && `/api/media/file/${encodeURIComponent(photo.filename)}`;
  const sub = firstText(row.tag, row.category, row.type, row.email);
  const name = 'name' in field ? field.name : 'title';
  return (
    <div className="title-cell">
      <span className="title-cell__pic" aria-hidden="true">
        {src ? <img src={src} alt="" loading="lazy" /> : String(cellData ?? '').slice(0, 1)}
      </span>
      <span className="title-cell__text">
        <DefaultCell
          cellData={cellData}
          collectionSlug={collectionSlug}
          field={{ name, type: 'text' } as ClientField}
          link={link}
          linkURL={linkURL}
          rowData={rowData}
          viewType={viewType}
        />
        {sub && <small>{sub}</small>}
      </span>
    </div>
  );
}
