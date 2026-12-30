import { APIError, ValidationError, type CollectionConfig, type PayloadRequest } from 'payload';
import { day, isPast } from '../lib/date';
import type { User } from '../payload-types';

/**
 * 운영자 계정. 학생 로그인(3단계)과는 별개다.
 * - 관리자: 모든 기능과 계정 관리
 * - 글 작성자: 공지, 제휴, 행사 등 홈페이지 글
 * - 건의 담당자: 건의 확인과 답변
 */
export const ROLES = [
  { label: '관리자', value: 'admin' },
  { label: '글 작성자', value: 'editor' },
  { label: '건의 담당자', value: 'support' },
] as const;
type Role = (typeof ROLES)[number]['value'];

const MIN_PASSWORD = 10;

/**
 * 총학생회 임기는 7월 1일부터 다음 해 6월 30일까지다(총학생회 회칙 제14조).
 * 5월부터는 다음 집행부 계정을 만드는 때라 다음 해 6월 30일로 잡는다.
 */
export const termEnd = (now = new Date()) => {
  const [year, month] = day(now).split('-').map(Number);
  return `${month < 5 ? year : year + 1}-06-30T12:00:00.000Z`;
};

type Account = Pick<User, 'roles' | 'validUntil'>;
const isExpired = (user: Pick<User, 'validUntil'>) => !user.validUntil || isPast(user.validUntil);
const isAdmin = (user: Partial<Account>) => Boolean(user.roles?.includes('admin'));

/** 오늘 로그인할 수 있는 관리자가 이 사람 말고 또 있는지 */
const hasOtherAdmin = async (req: PayloadRequest, id: User['id']) => {
  const { totalDocs } = await req.payload.count({
    collection: 'users',
    where: {
      id: { not_equals: id },
      roles: { in: ['admin'] },
      validUntil: { greater_than_equal: `${day(new Date())}T00:00:00+09:00` },
    },
    req,
  });
  return totalDocs > 0;
};

/** 기한이 지난 계정은 막는다. 다만 관리자가 아무도 남지 않으면 아무도 못 들어가므로 마지막 관리자는 통과시킨다. */
const canUse = async (req: PayloadRequest, user: Pick<User, 'id'> & Account) =>
  !isExpired(user) || (isAdmin(user) && !(await hasOtherAdmin(req, user.id)));

/** 접근 권한. hasRole()은 관리자만, hasRole('editor')는 관리자와 글 작성자. */
export const hasRole =
  (...roles: Role[]) =>
  async ({ req }: { req: PayloadRequest }) => {
    const { user } = req;
    return Boolean(user?.roles?.some((r) => r === 'admin' || roles.includes(r))) && canUse(req, user!);
  };

const adminOrSelf = async ({ req }: { req: PayloadRequest }) => {
  if (!req.user || !(await canUse(req, req.user))) return false;
  return isAdmin(req.user) || { id: { equals: req.user.id } };
};

const LAST_ADMIN =
  '로그인할 수 있는 관리자가 한 명도 남지 않습니다. 다른 관리자 계정을 먼저 만들거나, 이 계정의 역할과 사용 종료일을 확인해 주세요.';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: '운영자', plural: '운영자' },
  auth: true, // 5번 틀리면 10분 잠금, 2시간 뒤 자동 로그아웃 (Payload 기본값)
  admin: {
    group: '계정 관리',
    useAsTitle: 'name',
    hideAPIURL: true,
    defaultColumns: ['name', 'roles', 'validUntil', 'updatedAt'],
    components: { beforeListTable: ['/cms/ui/ListTabs#ListTabs'] },
    description: '한 사람에 계정 하나씩 만듭니다. 사용 종료일이 지나면 자동으로 로그인할 수 없습니다.',
    hidden: ({ user }) => !isAdmin(user as unknown as User),
  },
  access: {
    admin: async ({ req }) => Boolean(req.user) && canUse(req, req.user!),
    create: hasRole(),
    read: adminOrSelf,
    update: adminOrSelf,
    delete: hasRole(),
    unlock: hasRole(),
  },
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (typeof data?.password === 'string' && data.password.length < MIN_PASSWORD) {
          throw new ValidationError({
            collection: 'users',
            errors: [{ path: 'password', message: `비밀번호는 ${MIN_PASSWORD}자 이상으로 정해 주세요.` }],
          });
        }
        // 맨 처음 만드는 계정은 항상 관리자다.
        if (operation === 'create' && !(await req.payload.count({ collection: 'users', req })).totalDocs) {
          return { ...data, roles: ['admin'] };
        }
        return data;
      },
    ],
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        if (operation === 'update' && isAdmin(originalDoc)) {
          const next = { ...originalDoc, ...data } as User;
          if ((!isAdmin(next) || isExpired(next)) && !(await hasOtherAdmin(req, originalDoc.id))) {
            throw new APIError(LAST_ADMIN, 400, null, true);
          }
        }
        return data;
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        if (!(await hasOtherAdmin(req, id as User['id']))) throw new APIError(LAST_ADMIN, 400, null, true);
      },
    ],
    beforeLogin: [
      async ({ req, user }) => {
        if (!(await canUse(req, user as User))) {
          throw new APIError('사용 기한이 지난 계정입니다. 관리자에게 문의해 주세요.', 403, null, true);
        }
      },
    ],
  },
  fields: [
    { name: 'name', label: '이름', type: 'text', required: true, admin: { components: { Cell: '/cms/ui/TitleCell#TitleCell' } } },
    {
      name: 'roles',
      label: '역할',
      type: 'select',
      hasMany: true,
      required: true,
      options: [...ROLES],
      access: { create: hasRole(), update: hasRole() },
      admin: {
        description: '관리자는 모든 기능, 글 작성자는 홈페이지 글, 건의 담당자는 건의 답변을 맡습니다. 여러 개를 고를 수 있습니다.',
        condition: (_data, _sibling, { user }) => Boolean(user), // 첫 계정을 만드는 화면에서는 숨긴다
      },
    },
    {
      name: 'validUntil',
      label: '사용 종료일',
      type: 'date',
      required: true,
      defaultValue: () => termEnd(),
      access: { create: hasRole(), update: hasRole() },
      admin: {
        description: '이날까지 로그인할 수 있습니다. 임기가 끝나는 6월 30일로 자동 입력됩니다. 지금 바로 막으려면 어제 날짜로 바꾸세요.',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy. MM. dd' },
        condition: (_data, _sibling, { user }) => Boolean(user),
      },
    },
  ],
};
