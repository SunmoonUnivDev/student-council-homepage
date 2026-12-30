import type { CollectionConfig, TextareaFieldValidation } from 'payload';
import { parseBylaw } from '../lib/bylaws';
import {
  contentAccess, COUNCIL, dateOnly, editedBy, hiddenFromOthers, HOMEPAGE, ILLUSTRATIONS, instagram, link, photo, photos, slug,
} from './shared';

const TABS = ['/cms/ui/ListTabs#ListTabs'];
/** 목록의 첫 칸을 사진과 두 줄로 보여 준다 */
const Cell = '/cms/ui/TitleCell#TitleCell';
const admin = { hidden: hiddenFromOthers, hideAPIURL: true, components: { beforeListTable: TABS } };
/** 임시 저장, 이전 버전 되돌리기, 휴지통 */
const drafts = { versions: { drafts: true, maxPerDoc: 30 }, trash: true } as const;
const history = { versions: { maxPerDoc: 30 }, trash: true } as const;
/** 글 쓰는 칸 옆에 실제 화면을 띄우는 버튼. 쓸 수 있는 글은 lib/preview.ts의 PREVIEWABLE */
const withPreview = { components: { beforeListTable: TABS, edit: { beforeDocumentControls: ['/cms/PreviewButton#PreviewButton'] } } };
const viewOnSite = (path: string) => (doc: Record<string, unknown>) =>
  doc._status === 'published' ? `${process.env.SERVER_URL}/${path}/${doc.slug ?? doc.id}` : null;

export const Notices: CollectionConfig = {
  slug: 'notices',
  labels: { singular: '공지', plural: '공지사항' },
  admin: {
    ...admin,
    ...withPreview,
    group: HOMEPAGE,
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', '_status', 'editedBy'],
    description: '인스타그램에 올린 사진과 글을 그대로 옮기면 됩니다. 「게시」를 누르면 바로 홈페이지에 나오고, 「임시 저장」은 운영자만 봅니다.',
    preview: viewOnSite('notices'),
  },
  defaultSort: '-publishedAt',
  access: contentAccess,
  ...drafts,
  fields: [
    { name: 'title', label: '제목', type: 'text', required: true, admin: { components: { Cell } } },
    {
      type: 'row',
      fields: [
        {
          name: 'tag',
          label: '분류',
          type: 'select',
          required: true,
          options: ['공지', '안내', '복지', '보고', '결과', '인터뷰'],
          admin: { description: '보고, 결과, 인터뷰는 「보고·결과」에, 나머지는 「공지」에 모입니다.' },
        },
        dateOnly('publishedAt', '날짜', { today: true, description: '목록은 최신 날짜부터 나옵니다.' }),
      ],
    },
    photos,
    {
      name: 'body',
      label: '글',
      type: 'textarea',
      admin: { rows: 14, description: '줄바꿈과 이모지가 그대로 나옵니다.' },
      validate: ((value, { data }) =>
        Boolean(value?.trim() || (data as { externalUrl?: string }).externalUrl) || '글을 적어 주세요.') as TextareaFieldValidation,
    },
    instagram,
    link('externalUrl', '다른 사이트로 연결', {
      admin: { position: 'sidebar', description: '신문 기사처럼 다른 사이트에 있는 글이면 주소를 적습니다. 제목을 누르면 그 사이트가 열립니다.' },
    }),
    editedBy,
    slug,
  ],
};

/** 공지와는 별개인 게시판. 자료실의 회의록에만 나온다. */
export const Minutes: CollectionConfig = {
  slug: 'minutes',
  labels: { singular: '회의록', plural: '회의록' },
  admin: {
    ...admin,
    ...withPreview,
    group: HOMEPAGE,
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', '_status', 'editedBy'],
    description: '자료실의 회의록에 나옵니다. 날짜에 따라 학기별로 묶입니다.',
    preview: viewOnSite('minutes'),
  },
  defaultSort: '-date',
  access: contentAccess,
  ...drafts,
  fields: [
    { name: 'title', label: '회의 이름', type: 'text', required: true, admin: { placeholder: '2026-2 제1차 전체학생대표자회의', components: { Cell } } },
    dateOnly('date', '회의 날짜', { today: true }),
    {
      name: 'files',
      label: '회의록 파일',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      maxRows: 10,
      filterOptions: { mimeType: { equals: 'application/pdf' } },
      admin: { description: 'PDF만 올릴 수 있습니다. 한글 문서는 PDF로 저장해서 올려 주세요. 파일 이름이 버튼 이름이 됩니다.' },
    },
    photos,
    {
      name: 'body',
      label: '회의 내용',
      type: 'textarea',
      admin: { rows: 14, description: '파일이나 사진만 올릴 때는 비워도 됩니다.' },
      validate: ((value, { data }) => {
        const { files, photos } = data as { files?: unknown[]; photos?: unknown[] };
        return Boolean(value?.trim() || files?.length || photos?.length) || '회의 내용을 적거나, 파일이나 사진을 올려 주세요.';
      }) as TextareaFieldValidation,
    },
    editedBy,
  ],
};

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: '제휴 업체', plural: '제휴 혜택' },
  admin: {
    ...admin,
    ...withPreview,
    group: HOMEPAGE,
    useAsTitle: 'name',
    defaultColumns: ['name', 'benefit', 'until', '_status'],
    description: '목록에서 끌어서 순서를 바꿀 수 있습니다. 맨 위 3곳이 메인에 나옵니다.',
    preview: viewOnSite('partners'),
  },
  orderable: true,
  access: contentAccess,
  ...drafts,
  fields: [
    { name: 'name', label: '업체 이름', type: 'text', required: true, admin: { placeholder: '빽다방 아산선문대점', components: { Cell } } },
    {
      type: 'row',
      fields: [
        { name: 'category', label: '업종', type: 'select', required: true, options: ['카페', '외식', '운동', '뷰티', '기타'] },
        dateOnly('until', '혜택이 끝나는 날'),
      ],
    },
    { name: 'address', label: '주소', type: 'text', required: true },
    {
      type: 'collapsible',
      label: '목록 카드',
      fields: [
        photo('thumbnail', '대표 사진', '가로로 긴 사진이 잘 어울립니다.'),
        { name: 'benefit', label: '대표 혜택', type: 'text', required: true, admin: { placeholder: '전 메뉴 10% 할인' } },
        { name: 'summary', label: '이용 조건 한 줄', type: 'text', required: true, admin: { placeholder: '10명 이상 단체 이용 · 구성원 인증' } },
      ],
    },
    {
      type: 'collapsible',
      label: '상세 화면',
      fields: [photos, { name: 'body', label: '글', type: 'textarea', required: true, admin: { rows: 14, description: '줄바꿈과 이모지가 그대로 나옵니다.' } }],
    },
    instagram,
    editedBy,
    slug,
  ],
};

const ownPage = (data: Record<string, unknown>) => !data?.notice;

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: '행사·설문', plural: '행사와 설문' },
  admin: {
    ...admin,
    ...withPreview,
    group: HOMEPAGE,
    useAsTitle: 'title',
    defaultColumns: ['title', 'until', '_status', 'editedBy'],
    description: '마감일이 지나면 「모집 중」이 저절로 종료로 바뀝니다. 수상작을 적으면 「결과 발표」가 됩니다.',
    preview: (doc) => (doc.notice ? null : viewOnSite('events')(doc)),
  },
  defaultSort: '-until',
  access: contentAccess,
  ...drafts,
  fields: [
    { name: 'title', label: '제목', type: 'text', required: true, admin: { components: { Cell } } },
    {
      type: 'row',
      fields: [
        { name: 'type', label: '종류', type: 'select', required: true, options: ['행사', '공모전', '설문조사', '특강', '모집'] },
        dateOnly('until', '마감일 또는 행사 날짜', { description: '이날까지 「모집 중」으로 나옵니다.' }),
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: '목록 카드',
          fields: [
            photo('poster', '포스터'),
            { name: 'meta', label: '기간과 대상 한 줄', type: 'text', required: true, admin: { placeholder: '11. 01 – 11. 22 · 재학생 누구나' } },
            {
              name: 'notice',
              label: '공지로 연결',
              type: 'relationship',
              relationTo: 'notices',
              admin: { description: '자세한 내용이 공지에 있으면 고릅니다. 누르면 그 공지가 열리고, 아래 상세 화면은 쓰지 않습니다.' },
            },
          ],
        },
        {
          label: '상세 화면',
          admin: { condition: ownPage },
          fields: [
            { name: 'description', label: '한 줄 소개', type: 'text' },
            { name: 'period', label: '자세한 일정', type: 'text', admin: { placeholder: '접수 11. 01 – 11. 22 / 현장 투표 11. 24 – 11. 26' } },
            link('applyUrl', '신청 주소', { admin: { description: '모집 중일 때만 「참가 신청하기」 버튼이 나옵니다.' } }),
            { name: 'infoTitle', label: '안내 제목', type: 'text', defaultValue: '행사 안내' },
            {
              name: 'info',
              label: '안내 항목',
              labels: { singular: '항목', plural: '항목' },
              type: 'array',
              admin: { description: '예) 장소 / 원화관 434호' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', label: '이름', type: 'text', required: true, admin: { width: '30%' } },
                    { name: 'value', label: '내용', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
            { name: 'note', label: '덧붙이는 말', type: 'textarea' },
          ],
        },
        {
          label: '결과 발표',
          admin: { condition: ownPage },
          fields: [
            { name: 'resultTitle', label: '결과 제목', type: 'text', defaultValue: '결과 발표' },
            {
              name: 'winners',
              label: '수상작',
              labels: { singular: '수상작', plural: '수상작' },
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'rank', label: '순위', type: 'text', required: true, admin: { width: '30%', placeholder: '1등' } },
                    { name: 'name', label: '이름', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
            { name: 'winnersNote', label: '덧붙이는 말', type: 'textarea' },
            photo('resultPhoto', '결과 사진', '넣으면 상세 화면에 포스터 대신 나옵니다.'),
          ],
        },
      ],
    },
    instagram,
    editedBy,
    slug,
  ],
};

export const Schedules: CollectionConfig = {
  slug: 'schedules',
  labels: { singular: '일정', plural: '주요 일정' },
  admin: {
    ...admin,
    group: HOMEPAGE,
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'href'],
    description: '메인의 「총학생회 주요일정」입니다. 다가오는 일정부터 4개가 나오고, 모자라면 최근에 지난 일정으로 채웁니다.',
  },
  defaultSort: '-date',
  access: contentAccess,
  trash: true,
  fields: [
    { name: 'title', label: '일정', type: 'text', required: true },
    dateOnly('date', '날짜'),
    link('href', '연결 URL', { admin: { description: '홈페이지에서 보여 줄 화면의 주소를 복사해 붙여 넣으세요. 비워도 됩니다.' } }),
    editedBy,
  ],
};

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: '질문', plural: '자주 묻는 질문' },
  admin: {
    ...admin,
    group: HOMEPAGE,
    useAsTitle: 'question',
    defaultColumns: ['question', 'category', 'editedBy'],
    description: '목록에서 끌어서 순서를 바꿀 수 있습니다.',
  },
  orderable: true,
  access: contentAccess,
  trash: true,
  fields: [
    { name: 'question', label: '질문', type: 'text', required: true },
    { name: 'category', label: '분류', type: 'select', required: true, options: ['건의', '제휴', '행사', '총학생회'] },
    { name: 'answer', label: '답변', type: 'textarea', required: true, admin: { rows: 5 } },
    {
      type: 'row',
      fields: [
        { name: 'linkLabel', label: '링크 이름', type: 'text', admin: { placeholder: '회의록 보기', width: '35%' } },
        link('linkUrl', '링크 주소', { admin: { width: '65%' } }),
      ],
    },
    editedBy,
  ],
};

export const PLEDGE_STATES = [
  { label: '완료', value: 'done' },
  { label: '진행 중', value: 'progress' },
  { label: '예정', value: 'plan' },
  { label: '공개 기록 없음', value: 'none' },
];

export const Pledges: CollectionConfig = {
  slug: 'pledges',
  labels: { singular: '공약', plural: '공약 이행' },
  admin: {
    ...admin,
    group: COUNCIL,
    useAsTitle: 'title',
    defaultColumns: ['title', 'summary', 'updatedAt', 'editedBy'],
    description: '세부 사업의 상태를 바꾸면 화면의 진행 막대와 개수가 함께 바뀝니다. 순서대로 공약 01, 02가 됩니다.',
  },
  orderable: true,
  access: contentAccess,
  ...history,
  fields: [
    { name: 'title', label: '공약', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'summary', label: '짧은 설명', type: 'text', required: true, admin: { placeholder: '와이파이 · 학사 시스템', description: '운영자 목록에서만 보입니다.' } },
        { name: 'art', label: '그림', type: 'select', required: true, options: ILLUSTRATIONS },
      ],
    },
    {
      name: 'works',
      label: '세부 사업',
      labels: { singular: '세부 사업', plural: '세부 사업' },
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', label: '사업 이름', type: 'text', required: true },
            { name: 'state', label: '상태', type: 'select', required: true, options: PLEDGE_STATES },
            { name: 'status', label: '화면에 보일 말', type: 'text', required: true, admin: { placeholder: '예산 신청' } },
          ],
        },
        { name: 'note', label: '설명', type: 'text', required: true },
      ],
    },
    {
      name: 'records',
      label: '진행 기록',
      labels: { singular: '기록', plural: '기록' },
      type: 'array',
      admin: { description: '날짜가 최근인 것부터 나옵니다.' },
      fields: [
        { type: 'row', fields: [dateOnly('date', '날짜'), { name: 'title', label: '내용', type: 'text', required: true }] },
        link('href', '근거 주소', { required: true, admin: { description: '공지나 인스타그램 게시물 주소를 붙여 넣으세요.' } }),
      ],
    },
    editedBy,
  ],
};

export const BYLAW_GROUPS = ['총학생회', '자치기구와 세칙', '단과대학'];

export const Bylaws: CollectionConfig = {
  slug: 'bylaws',
  labels: { singular: '회칙', plural: '학생회칙' },
  admin: {
    ...admin,
    group: COUNCIL,
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', 'updatedAt', 'editedBy'],
    description: '개정되면 회칙 전체를 다시 붙여 넣으면 됩니다. 잘못 고쳐도 「버전」에서 이전 회칙으로 되돌릴 수 있습니다.',
  },
  orderable: true,
  access: contentAccess,
  ...history,
  fields: [
    { name: 'title', label: '회칙 이름', type: 'text', required: true },
    { name: 'group', label: '구분', type: 'select', required: true, options: BYLAW_GROUPS },
    {
      name: 'body',
      label: '회칙 전체',
      type: 'textarea',
      required: true,
      validate: ((value) =>
        parseBylaw('x', value ?? '').some((c) => c.articles.length) ||
        '장과 조를 찾지 못했습니다. 「제1장 총칙」, 「제1조 (명칭)」처럼 제목을 한 줄에 하나씩 적어 주세요.') as TextareaFieldValidation,
      admin: {
        rows: 30,
        description: '「제1장 총칙」, 「제1절 총회」, 「제1조 (명칭)」, 「부칙」을 한 줄에 하나씩 적으면 장, 절, 조로 자동으로 나눕니다.',
        components: { beforeInput: ['/cms/BylawSummary#BylawSummary'] },
      },
    },
    editedBy,
    slug,
  ],
};
