export type MotionKind = 'film' | 'book' | 'music';

export interface MotionAdapter {
  readonly kind: MotionKind;
  readonly labels: Readonly<{ idle: string; busy: string }>;
  prepare(root: HTMLElement): void;
}

const filmAdapter: MotionAdapter = Object.freeze({
  kind: 'film',
  labels: Object.freeze({ idle: '换一部', busy: '放映中…' }),
  prepare(root: HTMLElement) {
    root.dataset.motionTrack = 'film';
  },
});

const bookAdapter: MotionAdapter = Object.freeze({
  kind: 'book',
  labels: Object.freeze({ idle: '换一本', busy: '翻页中…' }),
  prepare(root: HTMLElement) {
    root.dataset.motionTrack = 'book';
  },
});

const musicAdapter: MotionAdapter = Object.freeze({
  kind: 'music',
  labels: Object.freeze({ idle: '换一首', busy: '落针中…' }),
  prepare(root: HTMLElement) {
    root.dataset.motionTrack = 'music';
  },
});

export const motionAdapters: Readonly<Record<MotionKind, MotionAdapter | undefined>> = Object.freeze({
  film: filmAdapter,
  book: bookAdapter,
  music: musicAdapter,
});
