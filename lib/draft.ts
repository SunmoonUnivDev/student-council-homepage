/** 접수 폼에서 완료 화면으로 넘기는 값. 백엔드가 없어 브라우저 탭 안에만 잠깐 둔다(이메일·사진·내용은 담지 않는다). */
export type Draft = { category: string; title: string; visibility: string; date: string };
export const DRAFT_KEY = 'board-draft';
