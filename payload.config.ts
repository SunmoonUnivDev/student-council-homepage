import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { ko } from '@payloadcms/translations/languages/ko';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { Bylaws, Events, Faqs, Minutes, Notices, Partners, Pledges, Schedules } from './cms/content';
import { Council } from './cms/council';
import { Media } from './cms/media';
import { Users } from './cms/users';
import { migrations } from './migrations';

const root = path.dirname(fileURLToPath(import.meta.url));

const env = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`환경 변수 ${name}이(가) 없습니다. .env.example을 보고 .env를 채워 주세요.`);
  return value;
};

export default buildConfig({
  serverURL: env('SERVER_URL'), // 이 주소에서 온 요청만 로그인 쿠키를 받아들인다
  secret: env('PAYLOAD_SECRET'),
  db: postgresAdapter({
    pool: { connectionString: env('DATABASE_URL') },
    migrationDir: path.resolve(root, 'migrations'),
    push: false, // 개발할 때도 migrations 폴더로만 표를 바꿔서, 서버와 똑같이 맞춘다
    prodMigrations: migrations, // 서버는 켜질 때 새 마이그레이션을 스스로 적용한다
  }),
  collections: [Notices, Minutes, Partners, Events, Schedules, Faqs, Pledges, Bylaws, Media, Users],
  globals: [Council],
  upload: { limits: { fileSize: 20 * 1024 * 1024 }, abortOnLimit: true, responseOnLimit: '파일은 20MB까지 올릴 수 있습니다.' },
  maxDepth: 3,
  admin: {
    user: Users.slug,
    theme: 'light',
    dateFormat: 'yyyy. MM. dd HH:mm',
    timezones: { defaultTimezone: 'Asia/Seoul', supportedTimezones: [{ label: '한국', value: 'Asia/Seoul' }] },
    importMap: { baseDir: root },
    components: {
      graphics: { Logo: '/cms/branding#Logo', Icon: '/cms/branding#Icon' },
      beforeLogin: ['/cms/branding#LoginNote'],
      Nav: '/cms/ui/Nav#Nav',
      views: { dashboard: { Component: '/cms/ui/Dashboard#Dashboard' } },
    },
    meta: { titleSuffix: ' | 총학생회 운영자', icons: [{ url: '/icon.png' }], defaultOGImageType: 'off' },
  },
  i18n: {
    fallbackLanguage: 'ko',
    supportedLanguages: { ko },
    // 기본 번역이 어려운 말만 바꾼다
    translations: {
      ko: {
        general: { createNew: '새로 만들기', successfullyCreated: '{{label}} 저장했습니다.' },
        version: { saveDraft: '임시 저장', publishChanges: '게시', publish: '게시', preview: '홈페이지에서 보기', draft: '임시 저장' },
      },
    },
  },
  graphQL: { disable: true },
  telemetry: false,
  typescript: { outputFile: path.resolve(root, 'payload-types.ts') },
  sharp,
});
