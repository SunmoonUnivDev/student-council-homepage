/**
 * 조직도와 연락처. 회장 이름은 선문대신문 인터뷰, 부서는 총학생회 회칙 제18조를 따랐다.
 * 값이 없는 칸은 화면에 "확인 후 공개"로 나온다.
 */
export const LEADERS: { role: string; name?: string; note?: string }[] = [
  { role: '총학생회장', name: '김민주', note: '영상예술학과' },
  { role: '부총학생회장' },
];

export const DEPARTMENTS = [
  { name: '총무국', duty: '서무와 회계 등 집행부 예산' },
  { name: '기획국', duty: '주요 사업과 공약, 행정' },
  { name: '복지국', duty: '교내 학생 복지' },
  { name: '교육국', duty: '학업과 관련된 사업, 조사와 건의' },
  { name: '문화국', duty: '체육, 문화, 예술, 취미 활동' },
  { name: '홍보국', duty: '홈페이지와 SNS 관리, 홍보와 섭외' },
];

export const CONTACTS: { label: string; value?: string }[] = [
  { label: '찾아오시는 길', value: '선문대학교 아산캠퍼스 학생회관 2층 210A호' },
  { label: '전화' },
  { label: '이메일' },
  { label: '운영 시간' },
];
