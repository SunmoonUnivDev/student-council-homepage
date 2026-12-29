import type { NextConfig } from 'next';

// GitHub Pages는 /저장소이름 아래에서 열리므로 배포할 때만 basePath를 붙인다.
const config: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
