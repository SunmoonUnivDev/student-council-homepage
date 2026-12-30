# 선문대학교 총학생회 홈페이지

선문대학교 총학생회 홈페이지와 운영자 화면입니다. 홈페이지 화면은 피그마 「디자인」, 「디자인(휴대폰)」 페이지를 따랐습니다.

- 주소: https://sunmoonunivdev.github.io/student-council-homepage/
- 지금은 **디자인 확인용 시안**이라 검색 엔진에 나오지 않게 막아 두었습니다(`app/(site)/layout.tsx`의 `robots`).

## 기술

Next.js · React · TypeScript · Tailwind CSS · Payload CMS · PostgreSQL

> **`feat/cms` 브랜치입니다.** 지금 공개된 홈페이지는 `main`을 GitHub Pages로 올린 것이고, GitHub Pages에서는 서버를 돌릴 수 없습니다. 새 서버가 정해질 때까지 이 브랜치를 `main`에 합치지 마세요.

## 실행

Node.js 24.22.3 이상과 Docker가 필요합니다.

```
npm install
cp .env.example .env      # PAYLOAD_SECRET 채우기
npm run db                # 데이터베이스 켜기
npx payload migrate && npm run seed   # 처음 한 번만: 지금 글 옮기기
npm run dev
```

- 홈페이지: http://localhost:3000
- 운영자 화면: http://localhost:3000/admin (처음 들어가면 첫 관리자를 만듭니다)

| 명령 | 하는 일 |
|---|---|
| `npm run build` / `npm start` | 서버용으로 빌드하고 실행 (새 마이그레이션은 켜질 때 자동 적용) |
| `npm test` | 운영자 권한과 글쓰기 시험 (먼저 `npm run build`) |
| `npm run migrate:create -- 이름` | `cms/`를 고친 뒤 데이터베이스 변경 파일 만들기 |
| `npm run generate` | `cms/`를 고친 뒤 타입과 운영자 화면 목록 다시 만들기 |
| `npm run admin:reset -- 이메일` | 관리자가 모두 로그인하지 못할 때 복구 |

## 폴더

| 폴더 | 내용 |
|---|---|
| `app/(site)` | 홈페이지 화면 |
| `app/(payload)` | 운영자 화면 (Payload가 만든 파일) |
| `cms` | 운영자 화면에서 다루는 데이터와 권한 |
| `migrations` | 데이터베이스 변경 기록 |
| `media` | 운영자가 올린 사진과 파일. 저장소에 올리지 않으므로 **데이터베이스와 함께 백업**해야 합니다 |
| `docs` | [홈페이지 글 올리고 고치기](docs/글쓰기.md), [운영자 계정과 인수인계](docs/운영자-계정.md) |

## 내용 고치기

글과 사진은 운영자 화면(`/admin`)에서 고칩니다. 방법은 [홈페이지 글 올리고 고치기](docs/글쓰기.md)에 있습니다. 코드에 남아 있는 것은 아래뿐입니다.

| 파일 | 내용 |
|---|---|
| `lib/site.ts` | 메뉴 이름, 학교 홈페이지와 포털 주소 |
| `components/Banner.tsx` | 메인 배너 사진과 문구 |
| `app/(site)/about/page.tsx` | 총학생회 소개 글 |
| `lib/data/board.ts` | 건의 게시판 글. **전부 예시**이고 3단계에서 데이터베이스로 바뀝니다 |
| `app/(site)/globals.css` | 색과 글자 크기 |

`seed` 폴더는 2026년 12월까지 코드에 있던 글과 사진입니다. 새 데이터베이스에서 `npm run seed`를 한 번 실행하면 옮겨집니다. 이미 글이 있는 메뉴는 건너뜁니다.

## 아직 연결하지 않은 것 (백엔드)

- 건의 접수와 저장, 사진 올리기, 이메일 알림: 지금은 입력 확인까지만 하고 어디에도 보내지 않습니다.
- 학교 계정(SSO) 로그인과 비공개 글 열람
- 개인정보처리방침, 영어 화면
