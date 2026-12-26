const text = (root, id, value) => {
  const element = root.querySelector(`#${id}`);
  if (element) element.textContent = value;
};

const setCoverMode = (root, kind) => {
  const cover = root.querySelector('#work-cover');
  if (cover) cover.className = `cover ${kind === 'film' ? 'film-cover' : 'book-cover'}`;
};

const sharedPrepare = (root, work, index) => {
  root.dataset.kind = work.kind;
  text(root, 'work-title', work.title);
  text(root, 'work-original', work.original);
  text(root, 'work-meta', work.meta);
  text(root, 'work-quote', `“${work.quote}”`);
  text(root, 'work-attribution', `—— ${work.attribution}`);
  text(root, 'work-count', `05 LINES · ${work.kind === 'film' ? '电影' : '书'}《${work.title}》`);
  const coverTitle = root.querySelector('#cover-title');
  const coverOriginal = root.querySelector('#cover-original');
  if (coverTitle) coverTitle.innerHTML = work.coverTitle;
  if (coverOriginal) coverOriginal.innerHTML = work.coverOriginal;
  text(root, 'cover-meta', work.coverMeta);
  text(root, 'cover-index', `SLIDE ${String(index + 1).padStart(2, '0')} / 141`);
  text(root, 'slide-caption', `余响 · SLIDE ${String(index + 1).padStart(2, '0')} / 141`);
  text(root, 'slide-meta', `${work.kind === 'film' ? '电影' : '书'} · 5 句话 · 豆瓣 ${work.rating}`);
  text(root, 'work-position', `NO. ${String(index + 1).padStart(2, '0')} / 141`);
  const previous = root.querySelector('#previous-work');
  const next = root.querySelector('#next-work');
  if (previous) {
    previous.querySelector('strong').textContent = work.previousLabel;
  }
  if (next) {
    next.querySelector('strong').textContent = work.nextLabel;
  }
  const cover = root.querySelector('#work-cover');
  if (cover) cover.setAttribute('aria-label', `${work.title}${work.kind === 'film' ? '海报' : '封面'}`);
  const detail = root.querySelector('#detail-action');
  if (detail) detail.href = `/work/${work.id}`;
};

export const filmAdapter = Object.freeze({
  kind: 'film',
  labels: Object.freeze({ idle: '换一部', busy: '放映中…' }),
  prepare(root, work, index) {
    sharedPrepare(root, work, index);
    setCoverMode(root, 'film');
    text(root, 'work-kind', '● 正在放映 · 电影');
    text(root, 'motion-hint', '点击「换一部」：胶片过片动画');
  },
});

export const bookAdapter = Object.freeze({
  kind: 'book',
  labels: Object.freeze({ idle: '换一本', busy: '翻页中…' }),
  prepare(root, work, index) {
    sharedPrepare(root, work, index);
    setCoverMode(root, 'book');
    text(root, 'work-kind', '● 正在翻阅 · 书');
    text(root, 'motion-hint', '点击「换一本」：目录抽卡动画');
  },
});

/** The third adapter is deliberately an interface slot, not an implementation. */
export const motionAdapters = Object.freeze({ film: filmAdapter, book: bookAdapter, music: undefined });
