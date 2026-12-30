import { asset } from '@/lib/site';

export const Logo = () => (
  <div className="brand-logo">
    <img src={asset('/images/logo-mark.webp')} alt="" width={56} height={56} />
    선문대학교 총학생회 운영자
  </div>
);

export const Icon = () => <img src={asset('/images/logo-mark.webp')} alt="운영자 첫 화면" width={28} height={28} />;

export const LoginNote = () => (
  <p className="login-note">총학생회 운영자만 쓰는 화면입니다. 비밀번호를 잊었다면 관리자에게 새 비밀번호를 요청하세요.</p>
);
