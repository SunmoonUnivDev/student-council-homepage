// 운영자 권한과 글쓰기 시험. 빌드한 서버를 시험용 데이터베이스(council_test)로 띄워 실제 요청을 보낸다.
// 사용: npm run db && npm run build && npm test
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import nextEnv from '@next/env';
import pg from 'pg';
import sharp from 'sharp';

nextEnv.loadEnvConfig(process.cwd());
const PORT = 3412;
const URL_ = `http://localhost:${PORT}`;
const main = new URL(process.env.DATABASE_URL);
const test = new URL(main);
test.pathname = '/council_test';

const admin = new pg.Client({ connectionString: main.href });
await admin.connect();
await admin.query('CREATE DATABASE council_test').catch((e) => { if (e.code !== '42P04') throw e; });
await admin.end();
const db = new pg.Client({ connectionString: test.href });
await db.connect();
await db.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public');

const media = fs.mkdtempSync(path.join(os.tmpdir(), 'council-media-'));
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
  env: { ...process.env, DATABASE_URL: test.href, SERVER_URL: URL_, MEDIA_DIR: media },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
server.stdout.on('data', (d) => (log += d));
server.stderr.on('data', (d) => (log += d));

const call = async (method, url, { token, body, headers } = {}) => {
  const form = body instanceof FormData;
  const res = await fetch(`${URL_}/api${url}`, {
    method,
    headers: { ...(!form && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `JWT ${token}` }), ...headers },
    body: form ? body : body && JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json, message: json.errors?.[0]?.data?.errors?.[0]?.message ?? json.errors?.[0]?.message };
};
const api = (method, url, options) => call(method, `/users${url}`, options);
const page = async (url) => {
  const res = await fetch(URL_ + url);
  return { status: res.status, text: await res.text() };
};
const pw = () => randomBytes(12).toString('base64url');
const login = (u) => api('POST', '/login', { body: { email: u.email, password: u.password } });
const tokenOf = async (u) => {
  const r = await login(u);
  assert.equal(r.status, 200, `${u.email} 로그인: ${r.message}`);
  return r.json.token;
};
const FUTURE = '2099-06-30T12:00:00.000Z';
const PAST = '2020-06-30T12:00:00.000Z';
const make = (name, roles, validUntil = FUTURE) => ({ name, email: `${name}@test.local`, password: pw(), roles, validUntil });

let count = 0;
const check = async (title, fn) => {
  try { await fn(); count++; console.log('ok  ', title); } catch (e) { process.exitCode = 1; console.log('FAIL', title, '\n    ', e.message.split('\n').slice(0, 4).join(' ')); }
};

try {
  for (let i = 0; ; i++) {
    if (await fetch(`${URL_}/api/users/init`).then((r) => r.ok, () => false)) break;
    assert(i < 60, `서버가 켜지지 않습니다\n${log.slice(-1500)}`);
    await new Promise((r) => setTimeout(r, 500));
  }
  const boss = make('boss', ['editor']);
  const editor = make('editor', ['editor']);
  const support = make('support', ['support']);
  const next = make('next', ['admin']);
  let bossToken, editorToken;

  await check('로그인하지 않으면 계정을 보거나 만들 수 없다', async () => {
    assert.equal((await api('GET', '')).status, 403);
    assert.equal((await api('POST', '', { body: editor })).status, 403);
  });
  await check('첫 계정도 짧은 비밀번호는 거절한다', async () => {
    const r = await api('POST', '/first-register', { body: { ...boss, password: 'short' } });
    assert.equal(r.status, 400);
    assert.match(r.message, /10자/);
  });
  await check('첫 계정은 다른 역할로 신청해도 관리자가 된다', async () => {
    const r = await api('POST', '/first-register', { body: boss });
    assert.equal(r.status, 200, r.message);
    assert.deepEqual(r.json.user.roles, ['admin']);
    boss.id = r.json.user.id;
    bossToken = r.json.token;
  });
  await check('첫 계정 만들기는 한 번만 된다', async () => assert.equal((await api('POST', '/first-register', { body: next })).status, 403));
  await check('관리자는 계정을 만든다', async () => {
    for (const u of [editor, support]) {
      const r = await api('POST', '', { token: bossToken, body: u });
      assert.equal(r.status, 201, r.message);
      assert.deepEqual(r.json.doc.roles, u.roles);
      u.id = r.json.doc.id;
    }
  });
  await check('사용 종료일을 비우면 6월 30일로 들어간다', async () => {
    const r = await api('POST', '', { token: bossToken, body: { ...make('temp', ['editor']), validUntil: undefined } });
    assert.match(r.json.doc.validUntil, /^\d{4}-06-30T/);
    assert(new Date(r.json.doc.validUntil) > new Date());
    assert.equal((await api('DELETE', `/${r.json.doc.id}`, { token: bossToken })).status, 200);
  });
  await check('역할 없이 계정을 만들 수 없다', async () => assert.equal((await api('POST', '', { token: bossToken, body: { ...make('none', []), roles: [] } })).status, 400));

  await check('글 작성자는 자기 계정만 본다', async () => {
    editorToken = await tokenOf(editor);
    const r = await api('GET', '', { token: editorToken });
    assert.deepEqual(r.json.docs.map((d) => d.id), [editor.id]);
  });
  await check('글 작성자는 스스로 관리자가 되거나 기한을 늘릴 수 없다', async () => {
    await api('PATCH', `/${editor.id}`, { token: editorToken, body: { roles: ['admin'], validUntil: '2098-01-01T12:00:00.000Z' } });
    const { json } = await api('GET', `/${editor.id}`, { token: bossToken });
    assert.deepEqual(json.roles, ['editor']);
    assert.equal(json.validUntil, FUTURE);
  });
  await check('글 작성자는 계정을 만들거나 지우거나 남의 것을 고칠 수 없다', async () => {
    assert.equal((await api('POST', '', { token: editorToken, body: make('x', ['editor']) })).status, 403);
    assert.equal((await api('DELETE', `/${support.id}`, { token: editorToken })).status, 403);
    assert.equal((await api('DELETE', `/${editor.id}`, { token: editorToken })).status, 403);
    assert.notEqual((await api('PATCH', `/${support.id}`, { token: editorToken, body: { name: '바뀜' } })).status, 200);
    assert.equal((await api('GET', `/${support.id}`, { token: bossToken })).json.name, 'support');
  });
  await check('자기 이름과 비밀번호는 바꾼다', async () => {
    editor.password = pw();
    const r = await api('PATCH', `/${editor.id}`, { token: editorToken, body: { name: '글쓴이', password: editor.password } });
    assert.equal(r.status, 200, r.message);
    editorToken = await tokenOf(editor);
  });
  await check('비밀번호를 짧게 바꿀 수 없다', async () => assert.equal((await api('PATCH', `/${editor.id}`, { token: editorToken, body: { password: '123456789' } })).status, 400));

  await check('마지막 관리자는 지우거나 낮추거나 기한을 끝낼 수 없다', async () => {
    for (const r of [
      await api('DELETE', `/${boss.id}`, { token: bossToken }),
      await api('PATCH', `/${boss.id}`, { token: bossToken, body: { roles: ['editor'] } }),
      await api('PATCH', `/${boss.id}`, { token: bossToken, body: { validUntil: PAST } }),
    ]) {
      assert.equal(r.status, 400);
      assert.match(r.message, /관리자가 한 명도/);
    }
  });
  await check('기한이 지난 계정은 로그인도, 쓰던 화면도 막힌다', async () => {
    const r = await api('PATCH', `/${editor.id}`, { token: bossToken, body: { validUntil: PAST } });
    assert.equal(r.status, 200, r.message);
    const again = await login(editor);
    assert.equal(again.status, 403);
    assert.match(again.message, /사용 기한이 지난/);
    assert.equal((await api('GET', '', { token: editorToken })).status, 403);
  });
  await check('기한이 지난 계정도 비밀번호가 틀리면 기한 이야기를 하지 않는다', async () => {
    const r = await login({ ...editor, password: 'wrong-password' });
    assert.equal(r.status, 401);
  });
  await check('인수인계: 다음 관리자를 만들면 이전 관리자를 끝낼 수 있다', async () => {
    const made = await api('POST', '', { token: bossToken, body: next });
    assert.equal(made.status, 201, made.message);
    next.id = made.json.doc.id;
    const nextToken = await tokenOf(next);
    assert.equal((await api('PATCH', `/${boss.id}`, { token: nextToken, body: { validUntil: PAST } })).status, 200);
    assert.equal((await login(boss)).status, 403);
    assert.equal((await api('GET', '', { token: bossToken })).status, 403);
  });
  await check('모든 관리자의 기한이 지나도 관리자는 들어갈 수 있다 (다른 역할은 막힘)', async () => {
    await db.query('UPDATE users SET valid_until = $1', [PAST]);
    const token = await tokenOf(next);
    assert.equal((await api('GET', '', { token })).status, 200);
    assert.equal((await login(support)).status, 403);
    await db.query('UPDATE users SET valid_until = $1', [FUTURE]);
  });
  await check('다른 사이트에서 온 요청은 로그인 쿠키가 있어도 받지 않는다', async () => {
    const Cookie = `payload-token=${await tokenOf(next)}`;
    assert.equal((await api('GET', '/me', { headers: { Cookie, Origin: URL_ } })).json.user?.id, next.id);
    assert.equal((await api('GET', '/me', { headers: { Cookie, Origin: 'https://evil.example' } })).json.user, null);
  });
  // 여기부터 글쓰기
  await db.query('UPDATE users SET valid_until = $1', [FUTURE]);
  const writer = await tokenOf(editor);
  const helper = await tokenOf(support);
  const chief = await tokenOf(next);
  const today = (days = 0) => new Date(Date.now() + days * 864e5).toISOString();
  const notice = { title: '시험 공지입니다', tag: '공지', publishedAt: today(), body: '첫 줄\n둘째 줄 💚' };
  const upload = (bytes, name, type, token = writer) => {
    const body = new FormData();
    body.append('_payload', JSON.stringify({ alt: '시험 사진' }));
    body.append('file', new Blob([bytes], { type }), name);
    return call('POST', '/media', { token, body });
  };
  let photo, id;

  await check('큰 사진을 올리면 가로 1440px WebP로 줄어든다', async () => {
    const jpg = await sharp({ create: { width: 3000, height: 3750, channels: 3, background: '#0b4538' } }).jpeg().toBuffer();
    const r = await upload(jpg, '한글 이름.jpg', 'image/jpeg');
    assert.equal(r.status, 201, r.message);
    photo = r.json.doc;
    assert.deepEqual([photo.mimeType, photo.width, photo.height], ['image/webp', 1440, 1800]);
    const file = await fetch(`${URL_}/api/media/file/${encodeURIComponent(photo.filename)}`);
    assert.equal(file.status, 200);
    assert.equal(file.headers.get('content-type'), 'image/webp');
  });
  await check('사진인 척하는 웹 문서와 SVG는 받지 않는다', async () => {
    const html = '<!doctype html><html><script>alert(1)</script></html>';
    assert.equal((await upload(html, 'a.html', 'text/html')).status, 400);
    assert.equal((await upload(html, 'a.jpg', 'image/jpeg')).status, 400);
    assert.equal((await upload('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>', 'a.svg', 'image/svg+xml')).status, 400);
  });
  await check('로그인하지 않으면 글과 사진 목록을 API로 볼 수 없다', async () => {
    for (const c of ['notices', 'minutes', 'partners', 'events', 'schedules', 'faqs', 'pledges', 'bylaws', 'media', 'globals/council']) {
      assert.equal((await call('GET', `/${c}`)).status, 403, c);
    }
    assert.equal((await call('POST', '/notices', { body: notice })).status, 403);
  });
  await check('임시 저장한 공지는 홈페이지에 나오지 않는다', async () => {
    const r = await call('POST', '/notices?draft=true', { token: writer, body: { ...notice, _status: 'draft', photos: [photo.id] } });
    assert.equal(r.status, 201, r.message);
    id = r.json.doc.id;
    assert.equal((await page(`/notices/${id}`)).status, 404);
    for (const url of ['/', '/notices', '/search.json']) assert.doesNotMatch((await page(url)).text, /시험 공지입니다/, url);
  });
  await check('게시하면 메인, 목록, 상세, 검색에 바로 나온다', async () => {
    const r = await call('PATCH', `/notices/${id}`, { token: writer, body: { _status: 'published' } });
    assert.equal(r.status, 200, r.message);
    assert.equal(r.json.doc.editedBy, '글쓴이');
    for (const url of ['/', '/notices', '/search.json', `/notices/${id}`]) assert.match((await page(url)).text, /시험 공지입니다/, url);
    const { text } = await page(`/notices/${id}`);
    assert.match(text, /둘째 줄 💚/);
    assert(text.includes(encodeURIComponent(photo.filename)));
  });
  await check('게시한 글을 고치다 임시 저장해도 홈페이지는 그대로다', async () => {
    const r = await call('PATCH', `/notices/${id}?draft=true`, { token: writer, body: { title: '고치는 중인 제목', _status: 'draft' } });
    assert.equal(r.status, 200, r.message);
    const { text } = await page('/notices');
    assert.match(text, /시험 공지입니다/);
    assert.doesNotMatch(text, /고치는 중인 제목/);
  });
  await check('이전 버전으로 되돌릴 수 있다', async () => {
    await call('PATCH', `/notices/${id}`, { token: writer, body: { body: '잘못 고친 글', _status: 'published' } });
    const { json } = await call('GET', `/notices/versions?where[parent][equals]=${id}&limit=50`, { token: writer });
    const old = json.docs.find((v) => v.version.body === notice.body && v.version._status === 'published');
    const r = await call('POST', `/notices/versions/${old.id}`, { token: writer });
    assert.equal(r.status, 200, r.message);
    assert.match((await page(`/notices/${id}`)).text, /둘째 줄 💚/);
  });
  await check('회의록은 공지와 별개이고, PDF를 붙일 수 있다', async () => {
    assert.doesNotMatch((await page('/minutes')).text, /시험 공지입니다/);
    assert.equal((await call('POST', '/minutes', { token: writer, body: { title: '빈 회의록', date: today() } })).status, 400);
    const pdf = await upload(fs.readFileSync('seed/student-bylaws.pdf'), '제1차 회의록.pdf', 'application/pdf');
    assert.equal(pdf.status, 201, pdf.message);
    const photoAsFile = await call('POST', '/minutes', { token: writer, body: { title: '잘못', date: today(), files: [photo.id], _status: 'published' } });
    assert.equal(photoAsFile.status, 400);
    const r = await call('POST', '/minutes', { token: writer, body: { title: '시험 회의록', date: '2026-03-02T12:00:00.000Z', files: [pdf.json.doc.id], _status: 'published' } });
    assert.equal(r.status, 201, r.message);
    const list = (await page('/minutes')).text;
    assert.match(list, /시험 회의록/);
    assert.match(list, /2026학년도 1학기/);
    assert.match((await page(`/minutes/${r.json.doc.id}`)).text, /제1차 회의록/);
    assert.match((await page('/search.json')).text, /시험 회의록/);
    for (const url of ['/', '/notices']) assert.doesNotMatch((await page(url)).text, /시험 회의록/, url);
  });
  await check('건의 담당자는 글을 읽기만 한다', async () => {
    assert.equal((await call('GET', `/notices/${id}`, { token: helper })).status, 200);
    assert.equal((await call('POST', '/notices', { token: helper, body: notice })).status, 403);
    assert.equal((await call('PATCH', `/notices/${id}`, { token: helper, body: { title: 'x' } })).status, 403);
    assert.equal((await call('PATCH', `/notices/${id}`, { token: helper, body: { deletedAt: today() } })).status, 403);
    assert.equal((await call('POST', '/globals/council', { token: helper, body: { phone: '1' } })).status, 403);
    assert.equal((await upload(await sharp({ create: { width: 9, height: 9, channels: 3, background: '#fff' } }).png().toBuffer(), 'x.png', 'image/png', helper)).status, 403);
  });
  await check('위험한 주소와 다른 사이트 주소는 막는다', async () => {
    for (const externalUrl of ['javascript:alert(1)', '//evil.example', 'data:text/html,x']) {
      assert.equal((await call('POST', '/notices', { token: writer, body: { ...notice, externalUrl } })).status, 400, externalUrl);
    }
    assert.equal((await call('POST', '/notices', { token: writer, body: { ...notice, instagramUrl: 'https://evil.example/p/1' } })).status, 400);
  });
  await check('홈페이지 주소를 통째로 붙여 넣으면 뒷부분만 남긴다', async () => {
    const r = await call('POST', '/schedules', { token: writer, body: { title: '시험 일정', date: today(3), href: `${URL_}/notices/${id}` } });
    assert.equal(r.json.doc.href, `/notices/${id}`);
    assert.match((await page('/')).text, /시험 일정/);
  });
  await check('마감일이 지나면 「모집 중」이 종료로 바뀐다', async () => {
    const event = { title: '시험 행사', type: '모집', meta: '누구나', until: today(), _status: 'published', applyUrl: 'https://example.com/apply' };
    const made = await call('POST', '/events', { token: writer, body: event });
    assert.equal(made.status, 201, made.message);
    const url = `/events/${made.json.doc.id}`;
    assert.match((await page(url)).text, /참가 신청하기/);
    await call('PATCH', url, { token: writer, body: { until: today(-1) } });
    const { text } = await page(url);
    assert.match(text, /접수 종료/);
    assert.doesNotMatch(text, /참가 신청하기/);
  });
  await check('회칙은 장과 조를 찾을 수 있어야 저장된다', async () => {
    const law = { title: '시험 회칙', group: '총학생회' };
    assert.equal((await call('POST', '/bylaws', { token: writer, body: { ...law, body: '그냥 글' } })).status, 400);
    assert.equal((await call('POST', '/bylaws', { token: writer, body: { ...law, body: '제1장 총칙\n제1조(명칭) 시험용이다.\n부칙\n제1조 (시행일)\n오늘부터' } })).status, 201);
    assert.match((await page('/bylaws')).text, /시험용이다/);
  });
  await check('지운 글은 휴지통으로 가고, 완전히 지우는 것은 관리자만 한다', async () => {
    assert.equal((await call('PATCH', `/notices/${id}`, { token: writer, body: { deletedAt: today() } })).status, 200);
    assert.equal((await page(`/notices/${id}`)).status, 404);
    assert.doesNotMatch((await page('/notices')).text, /시험 공지입니다/);
    assert.equal((await call('DELETE', `/notices/${id}?trash=true`, { token: writer })).status, 403);
    assert.equal((await call('DELETE', `/notices/${id}?trash=true`, { token: chief })).status, 200);
  });
  await check('기한이 지난 글 작성자는 글도 쓰지 못한다', async () => {
    await db.query('UPDATE users SET valid_until = $1 WHERE id = $2', [PAST, editor.id]);
    assert.equal((await call('POST', '/notices', { token: writer, body: notice })).status, 403);
    await db.query('UPDATE users SET valid_until = $1', [FUTURE]);
  });

  await check('비밀번호를 5번 틀리면 잠긴다', async () => {
    for (let i = 0; i < 5; i++) await login({ ...support, password: 'wrong-password' });
    assert.notEqual((await login(support)).status, 200);
  });
  await check('비밀번호 정보는 어디에도 나오지 않는다', async () => {
    const text = JSON.stringify((await api('GET', '', { token: await tokenOf(next) })).json);
    assert.doesNotMatch(text, /"(hash|salt|password|resetPasswordToken)"/);
  });
  await check('홈페이지는 그대로 열리고 없는 주소는 404', async () => {
    assert.equal((await fetch(`${URL_}/`)).status, 200);
    const r = await fetch(`${URL_}/no-such-page`);
    assert.equal(r.status, 404);
    assert.match(await r.text(), /선문대학교 총학생회/);
  });
  console.log(process.exitCode ? '\n실패한 시험이 있습니다' : `\n시험 ${count}개 모두 통과`);
} finally {
  server.kill();
  await db.end();
  fs.rmSync(media, { recursive: true, force: true });
}
if (process.exitCode) console.log(log.split('\n').filter((l) => /error/i.test(l)).slice(0, 10).join('\n'));
process.exit();
