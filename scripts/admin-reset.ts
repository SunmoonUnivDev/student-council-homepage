// 로그인할 수 있는 관리자가 없을 때 서버에서 쓰는 비상용 명령.
// 사용: npm run admin:reset -- 이메일
// 그 이메일이 관리자가 되고(없으면 새로 만든다) 임시 비밀번호가 화면에 한 번 나온다.
import { randomBytes } from 'node:crypto';
import config from '@payload-config';
import { getPayload } from 'payload';
import { termEnd } from '../cms/users';

const email = process.argv.find((a) => /^[^@\s]+@[^@\s]+$/.test(a))?.toLowerCase();
if (!email) {
  console.error('이메일을 함께 적어 주세요. 예) npm run admin:reset -- name@example.com');
  process.exit(1);
}

const payload = await getPayload({ config });
const password = randomBytes(9).toString('base64url');
const data = { password, roles: ['admin' as const], validUntil: termEnd() };
const { docs } = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 });

if (docs[0]) await payload.update({ collection: 'users', id: docs[0].id, data: { ...data, loginAttempts: 0, lockUntil: null } });
else await payload.create({ collection: 'users', data: { ...data, email, name: '관리자' } });

console.log(`\n${email} 계정을 관리자로 ${docs[0] ? '복구했습니다' : '만들었습니다'}.\n임시 비밀번호: ${password}\n로그인한 뒤 바로 바꿔 주세요.\n`);
process.exit(0);
