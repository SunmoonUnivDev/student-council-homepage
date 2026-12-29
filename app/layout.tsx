import type { Metadata, Viewport } from 'next';
import { DM_Sans, Gowun_Batang, Noto_Sans_KR } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Toaster } from '@/components/Soon';
import './globals.css';

const noto = Noto_Sans_KR({ variable: '--font-noto', preload: false });
const dm = DM_Sans({ variable: '--font-dm', subsets: ['latin'] });
const gowun = Gowun_Batang({ variable: '--font-gowun', weight: '700', preload: false });

export const metadata: Metadata = {
  title: { default: '선문대학교 총학생회 채움', template: '%s | 선문대학교 총학생회 채움' },
  description: '선문대학교 제41대 총학생회 채움. 공지사항, 제휴 혜택, 건의 게시판, 행사와 설문을 한곳에서 볼 수 있습니다.',
  // 시안이라 검색 엔진에 나오지 않게 막아 둔다. 정식 공개할 때 지운다.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#0b4538' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" id="top" className={`${noto.variable} ${dm.variable} ${gowun.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-6 focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="content" className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
