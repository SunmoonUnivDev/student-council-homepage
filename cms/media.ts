import path from 'node:path';
import type { CollectionConfig } from 'payload';
import { contentAccess, COUNCIL, hiddenFromOthers } from './shared';
import { hasRole } from './users';

const signedIn = hasRole('editor', 'support');

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: '사진·파일', plural: '사진·파일' },
  admin: {
    group: COUNCIL,
    description: '글에 넣은 사진과 파일이 모이는 곳입니다. 사진은 글을 쓰면서 바로 올릴 수 있습니다.',
    hidden: hiddenFromOthers,
    hideAPIURL: true,
    defaultColumns: ['filename', 'alt', 'createdAt'],
  },
  // 사진 주소를 아는 사람은 볼 수 있지만, 전체 목록은 운영자만 본다.
  access: { ...contentAccess, read: (args) => Boolean(args.isReadingStaticFile) || signedIn(args), delete: hasRole('editor') },
  upload: {
    staticDir: path.resolve(/* turbopackIgnore: true */ process.env.MEDIA_DIR || 'media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
    // 휴대폰 사진도 그대로 올리면 된다. 가로 1440px WebP로 줄여 저장하고, 촬영 위치 같은 정보는 지운다.
    resizeOptions: { width: 1440, withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 82 } },
    crop: false,
    focalPoint: false,
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=604800');
      headers.set('X-Content-Type-Options', 'nosniff');
      return headers;
    },
  },
  fields: [
    {
      name: 'alt',
      label: '사진 설명',
      type: 'text',
      admin: { description: '화면을 소리로 듣는 학생을 위한 설명입니다. 사진 속 중요한 글자를 짧게 적어 주세요.' },
    },
  ],
};
