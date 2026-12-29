'use client';

import { useEffect, useState, type ReactNode } from 'react';

const EVENT = 'site-toast';
export const toast = (message: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));

/** 백엔드나 자료가 없어 아직 동작하지 않는 버튼. 누르면 이유를 알려 준다. */
export function SoonButton({ message, className, children }: { message: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => toast(message)}>
      {children}
    </button>
  );
}

export function Toaster() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(''), 3200);
    };
    window.addEventListener(EVENT, show);
    return () => {
      window.removeEventListener(EVENT, show);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-5 bottom-6 z-50 flex justify-center">
      {message && (
        <p className="rounded-8 bg-ink px-5 py-3 text-15 font-medium text-white shadow-lg">{message}</p>
      )}
    </div>
  );
}
