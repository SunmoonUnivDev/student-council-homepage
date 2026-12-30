/** 운영자 화면(cms/PreviewButton)과 미리보기 화면(components/Preview)이 주고받는 말 */
export const PREVIEWABLE = ['notices', 'minutes', 'partners', 'events'] as const;
export type Previewable = (typeof PREVIEWABLE)[number];
export const isPreviewable = (slug?: string): slug is Previewable => PREVIEWABLE.includes(slug as Previewable);

export type PreviewView = 'detail' | 'card';
export type PreviewMessage = { type: 'council-preview'; view: PreviewView; doc: Record<string, unknown> };
export const PREVIEW_READY = 'council-preview-ready';
