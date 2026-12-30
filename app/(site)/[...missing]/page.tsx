import { notFound } from 'next/navigation';

// 홈페이지와 운영자 화면의 레이아웃이 따로라서, 없는 주소를 홈페이지 404 화면으로 보낸다.
export default function Missing() {
  notFound();
}
