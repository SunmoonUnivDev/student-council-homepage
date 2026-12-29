'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { buttonClass, Icon } from '@/components/ui';
import { FORM_CATEGORIES } from '@/lib/data/board';
import { DRAFT_KEY, type Draft } from '@/lib/draft';
import { LINKS } from '@/lib/site';

const MAX_LENGTH = 1000;
const MAX_PHOTOS = 3;
const MAX_SIZE = 10 * 1024 * 1024;

function Label({ required, children }: { required?: boolean; children: ReactNode }) {
  return (
    <span className="mb-3 flex items-center gap-2 text-18 font-bold">
      {children}
      <span
        className={`rounded-[4px] border px-2 text-13 font-bold ${required ? 'border-danger text-danger' : 'border-edge text-ink-3'}`}
      >
        {required ? '필수' : '선택'}
      </span>
    </span>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  return children ? (
    <span id={id} className="mt-2 block text-15 font-medium text-danger">
      {children}
    </span>
  ) : null;
}

const field = (error?: string) =>
  `block w-full rounded-12 border bg-white px-5 text-16 outline-none placeholder:text-ink-2 focus:border-accent focus:ring-1 focus:ring-accent lg:px-6 lg:text-17 ${
    error ? 'border-danger ring-1 ring-danger' : 'border-field'
  }`;

function Choices({ name, options, value, onChange }: { name: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <label
          key={o}
          className="flex h-[46px] items-center rounded-6 border border-edge px-5 text-17 font-bold text-ink-2 transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent lg:px-6"
        >
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
          {o}
        </label>
      ))}
    </div>
  );
}

type Errors = Partial<Record<'title' | 'content' | 'photos' | 'email' | 'consent', string>>;

export function PostForm() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [category, setCategory] = useState<string>(FORM_CATEGORIES[0]);
  const [visibility, setVisibility] = useState('공개');
  const [length, setLength] = useState(0);
  const [photos, setPhotos] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    const c = new URLSearchParams(location.search).get('category');
    if (c && (FORM_CATEGORIES as readonly string[]).includes(c)) setCategory(c);
  }, []);

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const picked = [...files];
    const photosError = picked.some((f) => !f.type.startsWith('image/'))
      ? '사진 파일만 올릴 수 있습니다.'
      : picked.some((f) => f.size > MAX_SIZE)
        ? '사진 한 장은 10MB를 넘을 수 없습니다.'
        : photos.length + picked.length > MAX_PHOTOS
          ? `사진은 최대 ${MAX_PHOTOS}장까지 올릴 수 있습니다.`
          : undefined;
    setErrors((e) => ({ ...e, photos: photosError }));
    if (!photosError) setPhotos((p) => [...p, ...picked]);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? '').trim();
    const next: Errors = {};
    if (!text('title')) next.title = '제목을 적어 주세요.';
    if (!text('content')) next.content = '내용을 적어 주세요.';
    if (text('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text('email'))) next.email = '이메일 주소를 다시 확인해 주세요.';
    if (!data.get('consent')) next.consent = '동의해야 접수할 수 있습니다.';
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const draft: Draft = {
      category,
      title: text('title'),
      visibility,
      date: `${d.getFullYear()}. ${pad(d.getMonth() + 1)}. ${pad(d.getDate())}`,
    };
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    router.push('/board/done');
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="flex flex-col gap-8">
      <p className="rounded-12 bg-cream px-5 py-4 text-16 font-medium text-warn">
        지금은 화면 확인용 시안이라 접수해도 총학생회에 전달되지 않습니다. 실제 건의는{' '}
        <a href={LINKS.kakao} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
          카카오톡 채널
        </a>
        로 보내 주세요.
      </p>

      <fieldset>
        <legend>
          <Label required>분류</Label>
        </legend>
        <Choices name="category" options={FORM_CATEGORIES} value={category} onChange={setCategory} />
      </fieldset>

      <label>
        <Label required>제목</Label>
        <input
          name="title"
          maxLength={100}
          required
          aria-invalid={!!errors.title}
          aria-describedby="title-error"
          placeholder="예) 자연관 3층 강의실 와이파이 끊김"
          className={`${field(errors.title)} h-14`}
        />
        <ErrorText id="title-error">{errors.title}</ErrorText>
      </label>

      <label>
        <Label>장소와 시간</Label>
        <input name="place" maxLength={100} placeholder="예) 자연관 301호, 평일 오전 수업 시간" className={`${field()} h-14`} />
      </label>

      <label>
        <Label required>내용</Label>
        <span className="relative block">
          <textarea
            name="content"
            maxLength={MAX_LENGTH}
            required
            rows={7}
            aria-invalid={!!errors.content}
            aria-describedby="content-error"
            onChange={(e) => setLength(e.target.value.length)}
            placeholder="언제, 어디서, 얼마나 자주 불편했는지 적어 주세요. 바라는 개선 방향도 함께 적어 주시면 전달이 쉬워요."
            className={`${field(errors.content)} resize-y pt-4 pb-11`}
          />
          <span className="pointer-events-none absolute right-5 bottom-3.5 bg-white text-15 text-ink-2">
            {length} / {MAX_LENGTH}
          </span>
        </span>
        <ErrorText id="content-error">{errors.content}</ErrorText>
      </label>

      <fieldset>
        <legend>
          <Label required>공개 설정</Label>
        </legend>
        <Choices name="visibility" options={['공개', '비공개']} value={visibility} onChange={setVisibility} />
        <p className="mt-3 text-15 text-ink-2">
          {visibility === '공개' ? '공개 글도 이름은 가운데 글자를 가려서 보여 줍니다.' : '비공개 글은 작성자와 총학생회만 볼 수 있습니다.'}
        </p>
      </fieldset>

      <div>
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            addPhotos(e.dataTransfer.files);
          }}
          className="block"
        >
          <Label>사진 첨부</Label>
          <span className="flex min-h-32 flex-col items-center justify-center gap-1.5 rounded-12 border border-dashed border-edge px-4 py-5 text-center hover:border-brand hover:bg-subtle has-focus-visible:outline-3 has-focus-visible:outline-accent">
            <input
              name="photos"
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              aria-describedby="photos-error"
              onChange={(e) => {
                addPhotos(e.target.files);
                e.target.value = '';
              }}
            />
            <Icon name="image" size={28} className="text-brand" />
            <span className="text-16 font-medium">사진을 끌어 놓거나 눌러서 선택 · 최대 3장, 장당 10MB</span>
            <span className="text-14 text-ink-2">타인의 얼굴이나 학번·연락처가 보이는 사진은 올리지 마세요.</span>
          </span>
        </label>
        <ErrorText id="photos-error">{errors.photos}</ErrorText>
        {photos.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {photos.map((f, i) => (
              <li key={f.name + i} className="flex items-center justify-between gap-3 rounded-8 bg-subtle py-1.5 pr-1.5 pl-4 text-15">
                <span className="truncate">{f.name}</span>
                <button
                  type="button"
                  aria-label={`${f.name} 빼기`}
                  onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                  className="grid size-9 shrink-0 place-items-center hover:text-accent"
                >
                  <Icon name="close" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <label>
        <Label>답변 알림 받을 이메일</Label>
        <input
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          placeholder="example@sunmoon.ac.kr"
          className={`${field(errors.email)} h-14`}
        />
        <ErrorText id="email-error">{errors.email}</ErrorText>
      </label>

      <div>
        <label className={`flex items-start gap-4 rounded-[14px] border px-5 py-5 lg:px-6 ${errors.consent ? 'border-danger' : 'border-line'}`}>
          <input
            name="consent"
            type="checkbox"
            required
            aria-invalid={!!errors.consent}
            aria-describedby="consent-error"
            className="mt-0.5 size-5.5 shrink-0 accent-brand"
          />
          <span>
            <span className="block text-16 font-bold">
              <span className="text-danger">[필수]</span> 개인정보 수집·이용에 동의합니다.
            </span>
            <span className="mt-1 block text-14 text-ink-2">
              수집 항목: 이메일(입력한 경우) · 이용 목적: 답변 알림 · 보관 기간: 답변 완료 후 파기
            </span>
          </span>
        </label>
        <ErrorText id="consent-error">{errors.consent}</ErrorText>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={`${buttonClass()} lg:min-h-13`}>
          접수하기
          <Icon name="chevron_right" />
        </button>
        <Link href="/board" className={`${buttonClass('secondary')} lg:min-h-13`}>
          취소
        </Link>
      </div>
    </form>
  );
}
