'use client';

import { Button, useAllFormFields, useDocumentInfo, useEditDepth, useNav } from '@payloadcms/ui';
import { reduceFieldsToValues } from 'payload/shared';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PREVIEW_READY, type PreviewMessage, type PreviewView } from '../lib/preview';

type Settings = { open: boolean; device: 'phone' | 'pc'; view: PreviewView };
const KEY = 'council-preview';
const WIDTH = { phone: 390, pc: 1280 };

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="preview-choice">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/** 글을 쓰는 동안 옆에 실제 화면을 띄운다. 저장하지 않은 내용도 바로 보이고, 새 글에서도 된다. */
export function PreviewButton() {
  const { collectionSlug } = useDocumentInfo();
  const depth = useEditDepth();
  const { setNavOpen } = useNav();
  const [fields] = useAllFormFields();
  const [{ open, device, view }, setSettings] = useState<Settings>({ open: false, device: 'phone', view: 'detail' });
  const [ready, setReady] = useState(false);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const frame = useRef<HTMLIFrameElement>(null);
  const area = useRef<HTMLDivElement>(null);

  // 새 글을 저장하면 화면이 새로 열리므로, 열어 둔 상태를 기억한다.
  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) setSettings(JSON.parse(saved));
  }, []);
  const change = (next: Partial<Settings>) =>
    setSettings((s) => {
      const settings = { ...s, ...next };
      sessionStorage.setItem(KEY, JSON.stringify(settings));
      return settings;
    });

  const show = open && depth <= 1;
  useEffect(() => {
    if (!show) return;
    document.body.classList.add('preview-open');
    setNavOpen(false); // 왼쪽 메뉴를 접어 글 쓰는 칸을 넓힌다
    const listen = (e: MessageEvent) => {
      if (e.origin === location.origin && e.source === frame.current?.contentWindow && e.data?.type === PREVIEW_READY) setReady(true);
    };
    const observer = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }));
    window.addEventListener('message', listen);
    if (area.current) observer.observe(area.current);
    return () => {
      document.body.classList.remove('preview-open');
      if (window.innerWidth > 1024) setNavOpen(true);
      window.removeEventListener('message', listen);
      observer.disconnect();
      setReady(false);
    };
  }, [show, setNavOpen]);

  // 휴대폰 화면은 좁아도 되므로, 그만큼 글 쓰는 칸을 넓게 쓴다.
  useEffect(() => {
    document.body.style.setProperty('--preview-width', device === 'phone' ? '440px' : '52vw');
  }, [device]);

  useEffect(() => {
    if (!show || !ready) return;
    const timer = setTimeout(() => {
      const message: PreviewMessage = { type: 'council-preview', view, doc: reduceFieldsToValues(fields, true) };
      frame.current?.contentWindow?.postMessage(message, location.origin);
    }, 120);
    return () => clearTimeout(timer);
  }, [show, ready, view, fields]);

  if (depth > 1) return null; // 다른 글 안에서 작게 연 입력 창에는 넣지 않는다
  const width = WIDTH[device];
  const scale = Math.min(1, box.width / width);

  return (
    <>
      <Button buttonStyle="secondary" size="medium" margin={false} onClick={() => change({ open: !open })} aria-pressed={open}>
        {open ? '미리보기 닫기' : '미리보기'}
      </Button>
      {show &&
        createPortal(
          <aside className="preview-panel" aria-label="미리보기">
            <div className="preview-panel__bar">
              <Choice label="볼 화면" value={view} onChange={(v) => change({ view: v })} options={[['detail', '상세 화면'], ['card', '목록']]} />
              <Choice label="기기" value={device} onChange={(d) => change({ device: d })} options={[['phone', '휴대폰'], ['pc', 'PC']]} />
              <span className="preview-panel__note">아직 저장되지 않은 내용도 보입니다</span>
              <Button buttonStyle="secondary" size="small" margin={false} onClick={() => change({ open: false })}>
                닫기
              </Button>
            </div>
            <div ref={area} className="preview-panel__area">
              <iframe
                ref={frame}
                title="미리보기"
                src={`/preview/${collectionSlug}`}
                style={{ width, height: scale ? box.height / scale : 0, transform: `scale(${scale})`, marginLeft: (box.width - width * scale) / 2 }}
              />
            </div>
          </aside>,
          document.body,
        )}
    </>
  );
}
