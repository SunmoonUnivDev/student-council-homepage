import type { CollectionConfig, Field, TextField, TextFieldSingleValidation } from 'payload';
import type { User } from '../payload-types';
import { hasRole } from './users';

const editor = hasRole('editor');
const admin = hasRole();

const canEdit = (user: unknown) => Boolean((user as User | null)?.roles?.some((r) => r === 'admin' || r === 'editor'));
/** 글 작성자와 관리자에게만 메뉴를 보인다 */
export const hiddenFromOthers = ({ user }: { user: unknown }) => !canEdit(user);

/**
 * 글은 글 작성자와 관리자만 다룬다. 지우면 휴지통으로 가고, 완전히 지우는 것은 관리자만 할 수 있다.
 * 홈페이지는 lib/cms.ts에서 게시한 글만 골라 읽으므로, 바깥에서 API로 읽는 길은 열어 두지 않는다.
 */
export const contentAccess: CollectionConfig['access'] = {
  read: hasRole('editor', 'support'),
  readVersions: editor,
  create: editor,
  update: editor,
  delete: (args) => (args.data?.deletedAt ? editor(args) : admin(args)),
};
export const globalAccess = { read: hasRole('editor', 'support'), readVersions: editor, update: editor };

export const editedBy: Field = {
  name: 'editedBy',
  label: '마지막으로 고친 사람',
  type: 'text',
  admin: { position: 'sidebar', readOnly: true },
  hooks: { beforeChange: [({ req, value }) => req.user?.name ?? value] },
};

/** 처음 옮긴 글의 영문 주소를 지키는 칸. 새 글은 번호로 주소가 생긴다. */
export const slug: Field = { name: 'slug', type: 'text', unique: true, index: true, admin: { hidden: true } };

export const photo = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  filterOptions: { mimeType: { contains: 'image' } },
  admin: { description },
});

export const photos: Field = {
  name: 'photos',
  label: '사진',
  type: 'upload',
  relationTo: 'media',
  hasMany: true,
  maxRows: 20,
  filterOptions: { mimeType: { contains: 'image' } },
  admin: { description: '사진을 이 칸에 끌어다 놓거나 「새로 만들기」를 누르세요. 여러 장을 한 번에 올리고, 끌어서 순서를 바꿀 수 있습니다.' },
};

const isLink: TextFieldSingleValidation = (value, { required }) => {
  if (!value) return !required || '주소를 적어 주세요.';
  return /^(\/(?!\/)|https?:\/\/)\S*$/.test(value) || 'https://로 시작하는 주소나 홈페이지 안의 주소(/notices 같은)를 적어 주세요.';
};
/** 홈페이지 주소를 통째로 붙여 넣어도 사이트가 옮겨 갈 때 깨지지 않게 뒷부분만 남긴다 */
const localize = ({ value }: { value?: unknown }) => {
  if (typeof value !== 'string') return value;
  const own = process.env.SERVER_URL!;
  const url = value.trim();
  return url === own || url.startsWith(`${own}/`) ? url.slice(own.length) || '/' : url;
};
export const link = (name: string, label: string, options: Partial<TextField> = {}) =>
  ({ name, label, type: 'text', validate: isLink, ...options, hooks: { beforeValidate: [localize] } }) as Field;

export const instagram = link('instagramUrl', '인스타그램 게시물 주소', {
  admin: { position: 'sidebar', description: '적으면 「인스타그램에서 보기」 버튼이 나옵니다.' },
  validate: ((value) =>
    !value || /^https:\/\/(www\.)?instagram\.com\/\S+$/.test(value) || '인스타그램 게시물 주소를 붙여 넣어 주세요.') as TextFieldSingleValidation,
});

export const dateOnly = (name: string, label: string, options: { description?: string; today?: boolean } = {}): Field => ({
  name,
  label,
  type: 'date',
  required: true,
  index: true,
  ...(options.today && { defaultValue: () => new Date().toISOString() }),
  admin: { description: options.description, date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy. MM. dd' } },
});

export const ILLUSTRATIONS = [
  { label: '축제', value: 'festival' },
  { label: '와이파이', value: 'wifi' },
  { label: '학교 건물', value: 'campus' },
  { label: '말풍선', value: 'reply' },
  { label: '쿠폰', value: 'coupon' },
  { label: '굿즈', value: 'goods' },
];

export const HOMEPAGE = '홈페이지 글';
export const COUNCIL = '총학생회 자료';
