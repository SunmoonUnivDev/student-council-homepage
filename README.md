# 선문대학교 총학생회 홈페이지

선문대학교 총학생회 홈페이지의 화면(프론트엔드)입니다. 피그마 「디자인」, 「디자인(휴대폰)」 페이지를 그대로 옮겼습니다.

- 주소: https://sunmoonunivdev.github.io/student-council-homepage/
- 지금은 **디자인 확인용 시안**이라 검색 엔진에 나오지 않게 막아 두었습니다(`app/layout.tsx`의 `robots`).

## 기술

Next.js(정적 내보내기) · React · TypeScript · Tailwind CSS. `main`에 올리면 GitHub Actions가 GitHub Pages로 배포합니다.

## 실행

```
npm install
npm run dev
```

http://localhost:3000 에서 볼 수 있습니다. `npm run build`를 하면 `out` 폴더에 정적 파일이 만들어집니다.

## 내용 고치기

글과 업체 정보는 모두 `lib/data` 안에 있습니다.

| 파일 | 내용 |
|---|---|
| `partners.ts` | 제휴 업체 9곳 (사진은 `public/images/partners/<slug>.webp`) |
| `notices.ts` | 공지 목록, 주요 일정, 회의록 |
| `posts.json` | 공지·제휴 상세에 나오는 인스타그램 글 (사진은 `public/images/posts/<slug>/1.webp`부터) |
| `events.ts` | 행사와 설문 (`open: true`면 신청 버튼이 보임) |
| `pledges.ts` | 공약별 세부 사업과 상태(완료, 진행 중, 예정, 일정 미공개), 진행 기록, 기준일 |
| `board.ts` | 건의 게시판 글 — **전부 예시** |
| `council.ts` | 조직도와 연락처 (값이 없는 칸은 "확인 후 공개"로 나옴) |
| `faq.ts` | 자주 묻는 질문 |
| `bylaws.json` | 학생자치단체 회칙 12개 원문 (받기용 PDF는 `public/files/student-bylaws.pdf`) |

메뉴와 바깥 링크는 `lib/site.ts`, 색과 글자 크기는 `app/globals.css`에 있습니다.

## 아직 연결하지 않은 것 (백엔드)

- 건의 접수와 저장, 사진 올리기, 이메일 알림: 지금은 입력 확인까지만 하고 어디에도 보내지 않습니다.
- 학교 계정(SSO) 로그인과 비공개 글 열람
- 운영자 화면(Payload CMS)
- 개인정보처리방침, 영어 화면
