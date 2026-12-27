import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.dirname(root);
const distRoot = path.join(projectRoot, 'dist');
const cacheRoot = path.join(projectRoot, 'src', 'generated', 'fonts');
const distFontsRoot = path.join(distRoot, 'fonts', 'sub');
const userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const pageSize = 24;
const maxTextLength = 500;

const namedEntities = {
  amp: '&',
  apos: "'",
  copy: '©',
  hellip: '…',
  laquo: '«',
  larr: '←',
  ldquo: '“',
  lsquo: '‘',
  mdash: '—',
  middot: '·',
  nbsp: ' ',
  ndash: '–',
  quot: '"',
  rarr: '→',
  rdquo: '”',
  rsaquo: '›',
  rsquo: '’',
  times: '×',
};

const cssFamilies = {
  noto: 'family=Noto+Serif+SC:wght@400;500;600',
  latin: 'family=Cormorant+Garamond:ital,wght@1,400&family=IBM+Plex+Mono:wght@400',
};

function ensureDirectory(directory) {
  fs.mkdirSync(directory, { recursive: true });
}

function decodeEntities(value) {
  return value.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity[0] === '#') {
      const codePoint = entity[1].toLowerCase() === 'x'
        ? Number.parseInt(entity.slice(2), 16)
        : Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match;
    }
    return namedEntities[entity] ?? match;
  });
}

function visibleSegments(html) {
  const segments = [];
  const skipped = /<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi;
  let lastIndex = 0;
  for (const match of html.matchAll(skipped)) {
    segments.push(html.slice(lastIndex, match.index));
    lastIndex = match.index + match[0].length;
  }
  segments.push(html.slice(lastIndex));
  return segments.join(' ');
}

function isUsefulGlyph(character) {
  return character > ' ' && character !== '\u00a0' && character !== '\u200b' && character !== '\ufeff';
}

function addText(set, value) {
  for (const character of String(value ?? '')) {
    if (isUsefulGlyph(character)) set.add(character);
  }
}

function textGlyphs(html) {
  const text = visibleSegments(html);
  const placeholders = [...text.matchAll(/\bplaceholder\s*=\s*["']([^"']*)["']/gi)]
    .map((match) => decodeEntities(match[1]));
  const stripped = text.replace(/<[^>]+>/g, ' ');
  const set = new Set();
  addText(set, decodeEntities(stripped));
  placeholders.forEach((placeholder) => addText(set, placeholder));
  return set;
}

function decodeJavaScriptEscapes(value) {
  return value
    .replace(/\\u\{([0-9a-fA-F]+)\}/g, (_, codePoint) => String.fromCodePoint(Number.parseInt(codePoint, 16)))
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, codePoint) => String.fromCodePoint(Number.parseInt(codePoint, 16)))
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, codePoint) => String.fromCodePoint(Number.parseInt(codePoint, 16)));
}

function javascriptStringGlyphs(source) {
  const set = new Set();
  const stringLiteral = /(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g;
  for (const match of source.matchAll(stringLiteral)) {
    const value = decodeJavaScriptEscapes(match[2]);
    if (/[\u0080-\uffff]/u.test(value)) addText(set, value);
  }
  return set;
}

function pageJavaScriptGlyphs(html) {
  const set = new Set();
  const inlineScript = /<script(?![^>]*\btype\s*=\s*["']application\/json["'])(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(inlineScript)) {
    for (const character of javascriptStringGlyphs(match[1])) set.add(character);
  }
  const sourcePattern = /<script[^>]*\bsrc\s*=\s*["'](\/_astro\/[^"]+)["'][^>]*>/gi;
  for (const match of html.matchAll(sourcePattern)) {
    const sourcePath = path.join(distRoot, match[1].slice(1));
    if (!fs.existsSync(sourcePath)) continue;
    for (const character of javascriptStringGlyphs(fs.readFileSync(sourcePath, 'utf8'))) set.add(character);
  }
  return set;
}

function sortedCharacters(characters) {
  return [...characters].sort((a, b) => {
    const difference = a.codePointAt(0) - b.codePointAt(0);
    return difference || a.localeCompare(b);
  }).join('');
}

function chunkCharacters(characters) {
  const chunks = [];
  for (let index = 0; index < characters.length; index += maxTextLength) {
    chunks.push(characters.slice(index, index + maxTextLength));
  }
  return chunks;
}

function isLatinOrSymbol(character) {
  const codePoint = character.codePointAt(0);
  return codePoint <= 0x024f || (codePoint >= 0x2000 && codePoint <= 0x2bff);
}

function hashText(text, length = 12) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, length);
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .trim();
}

function cssFontNames(css) {
  return [...css.matchAll(/url\(\/fonts\/sub\/([0-9a-f]{12}\.woff2)\)/g)].map((match) => match[1]);
}

function firstNotoFont(css) {
  const match = css.match(/font-family:'Noto Serif SC'[^}]*src:url\(\/fonts\/sub\/([0-9a-f]{12}\.woff2)\)/);
  return match ? `/fonts/sub/${match[1]}` : '';
}

async function fetchWithRetry(url, options, label, attempts = 4) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;
      const body = (await response.text()).slice(0, 180);
      lastError = new Error(`${label} returned HTTP ${response.status}: ${body}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt + 1 < attempts) await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
  }
  throw new Error(`Unable to fetch ${label} after ${attempts} attempts. ${lastError?.message ?? ''}`);
}

const fontDownloads = new Map();
async function downloadFont(url) {
  if (fontDownloads.has(url)) return fontDownloads.get(url);
  const pending = (async () => {
    const response = await fetchWithRetry(url, { headers: { 'User-Agent': userAgent } }, `font ${url}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    const name = `${crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 12)}.woff2`;
    const filePath = path.join(cacheRoot, name);
    if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, bytes);
    return name;
  })();
  fontDownloads.set(url, pending);
  return pending;
}

async function fetchCss(family, characters) {
  const url = `https://fonts.googleapis.com/css2?${cssFamilies[family]}&text=${encodeURIComponent(characters)}&display=swap`;
  const response = await fetchWithRetry(url, { headers: { 'User-Agent': userAgent } }, `${family} Google Fonts CSS`);
  return response.text();
}

async function buildSubset(characters) {
  if (!characters) return { css: '', files: [], notoUrl: '' };
  const latinCharacters = [...characters].filter(isLatinOrSymbol).join('');
  const cssRequests = [fetchCss('noto', characters)];
  if (latinCharacters) cssRequests.push(fetchCss('latin', latinCharacters));
  const remoteCss = await Promise.all(cssRequests);
  const remoteUrls = [...new Set(remoteCss.flatMap((css) => [...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1].replace(/^['"]|['"]$/g, ''))))];
  const localNames = new Map(await Promise.all(remoteUrls.map(async (url) => [url, await downloadFont(url)])));
  const css = minifyCss(remoteCss.map((value) => value.replace(/url\(([^)]+)\)/g, (_, url) => `url(/fonts/sub/${localNames.get(url.replace(/^['"]|['"]$/g, ''))})`)).join('\n'));
  const files = [...new Set([...localNames.values()])];
  return { css, files, notoUrl: firstNotoFont(css) };
}

function cachedSubset(characters) {
  const key = hashText(characters);
  const cssPath = path.join(cacheRoot, `${key}.css`);
  if (!fs.existsSync(cssPath)) return null;
  const css = fs.readFileSync(cssPath, 'utf8');
  const files = [...new Set(cssFontNames(css))];
  if (files.some((file) => !fs.existsSync(path.join(cacheRoot, file)))) return null;
  return { css, files, notoUrl: firstNotoFont(css), key };
}

async function getSubset(characters) {
  const cached = cachedSubset(characters);
  if (cached) return cached;
  let subset;
  try {
    subset = await buildSubset(characters);
  } catch (error) {
    throw new Error(`字体子集 ${hashText(characters)} (${characters.length} 字符) 缺失，且无法联网补取。${error.message}`, { cause: error });
  }
  const key = hashText(characters);
  fs.writeFileSync(path.join(cacheRoot, `${key}.css`), subset.css);
  return { ...subset, key };
}

async function mapPool(items, limit, callback) {
  const result = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const index = next;
      next += 1;
      if (index >= items.length) return;
      result[index] = await callback(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return result;
}

function allHtmlFiles() {
  const files = [];
  function visit(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const filePath = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(filePath);
      else if (entry.isFile() && entry.name.endsWith('.html')) files.push(filePath);
    }
  }
  visit(distRoot);
  return files;
}

function pageGlyphs(html) {
  return new Set([...textGlyphs(html), ...pageJavaScriptGlyphs(html)]);
}

function addWorkFields(set, work) {
  const values = [
    work.title,
    work.titleOriginal,
    work.creator?.role,
    work.creator?.name,
    work.year,
    work.genres?.join(' / '),
    work.cover?.title,
    work.cover?.author,
    work.quote,
    work.speaker,
  ];
  values.forEach((value) => addText(set, value));
}

function addHomeWorkFields(set, work) {
  addWorkFields(set, work);
}

function readRandomWorks(homeHtml) {
  const match = homeHtml.match(/<script[^>]*id="random-index"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error('首页缺少 random-index 数据，无法生成作品字体子集。');
  return JSON.parse(match[1]);
}

function attribute(card, name) {
  const match = card.match(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return match ? decodeEntities(match[1]) : '';
}

function browseGlyphBlocks(html) {
  const cardPattern = /<a\s+class="work-card"[\s\S]*?<\/a>/g;
  const cards = [...html.matchAll(cardPattern)].map((match) => match[0]);
  const baseHtml = html.replace(cardPattern, ' ');
  const base = pageGlyphs(baseHtml);
  const cardSets = cards.map((card) => {
    const set = textGlyphs(card);
    const kind = attribute(card, 'data-kind');
    const year = attribute(card, 'data-year');
    [
      attribute(card, 'data-title'),
      attribute(card, 'data-creator'),
      year,
      attribute(card, 'data-rating'),
      attribute(card, 'data-cover-title'),
      attribute(card, 'data-cover-author'),
      attribute(card, 'data-quote'),
      `余响 · ${kind === 'book' ? 'BOOK' : 'FILM'} ${year}`,
      '“”·',
    ].forEach((value) => addText(set, value));
    return set;
  });
  const blocks = [];
  const covered = new Set();
  const pageCount = Math.ceil(cards.length / pageSize);
  for (let page = 0; page < pageCount; page += 1) {
    const wanted = page === 0 ? [...base] : [];
    const start = page * pageSize;
    const rows = cardSets.slice(start, start + pageSize);
    if (page === 0) rows.push(...cardSets.slice(0, pageSize));
    rows.forEach((set) => wanted.push(...set));
    const block = new Set(wanted.filter((character) => !covered.has(character)));
    block.forEach((character) => covered.add(character));
    blocks.push(sortedCharacters(block));
  }
  for (const character of base) {
    if (!covered.has(character)) {
      blocks[0] += character;
      covered.add(character);
    }
  }
  blocks[0] = sortedCharacters(new Set(blocks[0]));
  return blocks;
}

function injectHead(html, css, preload, extra = '') {
  const addition = `<style data-fonts>${css}</style>${preload ? `<link rel="preload" as="font" type="font/woff2" href="${preload}" crossorigin>` : ''}${extra}`;
  if (!html.includes('</head>')) throw new Error('HTML 缺少 </head>，无法注入字体。');
  return html.replace('</head>', `${addition}</head>`);
}

function injectPagedHead(html, cssPages, preload) {
  const styles = cssPages.map((css, index) => index
    ? `<script type="application/octet-stream" data-font-page="${index}">${Buffer.from(css).toString('base64')}</script>`
    : `<style data-fonts>${css}</style>`
  ).join('');
  const addition = `${styles}${preload ? `<link rel="preload" as="font" type="font/woff2" href="${preload}" crossorigin>` : ''}`;
  if (!html.includes('</head>')) throw new Error('HTML 缺少 </head>，无法注入字体。');
  return html.replace('</head>', `${addition}</head>`);
}

function writeHtml(filePath, content) {
  fs.writeFileSync(filePath, content);
}

ensureDirectory(cacheRoot);
if (!fs.existsSync(distRoot)) throw new Error(`找不到构建产物目录 ${distRoot}`);

const homePath = path.join(distRoot, 'index.html');
const homeHtml = fs.readFileSync(homePath, 'utf8');
const randomWorks = readRandomWorks(homeHtml);
const homeBaseSet = pageGlyphs(homeHtml);
const homeWorkSets = new Map(randomWorks.map((work) => {
  const set = new Set();
  addHomeWorkFields(set, work);
  return [work.id, set];
}));
const allWorkSets = new Map(randomWorks.map((work) => {
  const set = new Set();
  addWorkFields(set, work);
  return [work.id, set];
}));
const htmlFiles = allHtmlFiles();
const workPages = htmlFiles.filter((filePath) => filePath.includes(`${path.sep}work${path.sep}`));
const jobs = [];
const workCharacters = new Map();

for (const filePath of workPages) {
  const workId = path.basename(path.dirname(filePath));
  const html = fs.readFileSync(filePath, 'utf8');
  const detailCharacters = new Set([...pageGlyphs(html), ...(allWorkSets.get(workId) ?? [])]);
  const detailSorted = sortedCharacters(detailCharacters);
  const homeOnlyCharacters = new Set([...homeWorkSets.get(workId) ?? []].filter((character) => !homeBaseSet.has(character)));
  const homeSorted = sortedCharacters(homeOnlyCharacters);
  workCharacters.set(workId, homeSorted);
  jobs.push({ key: `work:${workId}`, characters: detailSorted });
  jobs.push({ key: `home-work:${workId}`, characters: homeSorted });
}

const homeCharacters = sortedCharacters(homeBaseSet);
jobs.push({ key: 'home', characters: homeCharacters });

const browsePath = path.join(distRoot, 'browse', 'index.html');
const browseHtml = fs.readFileSync(browsePath, 'utf8');
const browseBlocks = browseGlyphBlocks(browseHtml);
browseBlocks.forEach((characters, index) => jobs.push({ key: `browse:${index}`, characters }));

for (const [key, relativePath] of [['about', path.join('about', 'index.html')], ['404', '404.html']]) {
  const filePath = path.join(distRoot, relativePath);
  const html = fs.readFileSync(filePath, 'utf8');
  jobs.push({ key, characters: sortedCharacters(pageGlyphs(html)) });
}

const built = await mapPool(jobs, 8, async (job) => {
  const chunks = chunkCharacters(job.characters).map((chunk) => sortedCharacters(chunk));
  const subsets = await Promise.all(chunks.map((chunk) => getSubset(chunk)));
  return {
    ...job,
    subsets,
    css: subsets.map((subset) => subset.css).join(''),
    files: [...new Set(subsets.flatMap((subset) => subset.files))],
    notoUrl: subsets.map((subset) => subset.notoUrl).find(Boolean) ?? '',
  };
});

const byKey = new Map(built.map((job) => [job.key, job]));
const usedCss = new Set();
const usedFiles = new Set();
for (const job of built) {
  job.subsets.forEach((subset) => {
    usedCss.add(`${subset.key}.css`);
    subset.files.forEach((file) => usedFiles.add(file));
  });
}

fs.rmSync(path.join(distRoot, 'fonts'), { recursive: true, force: true });
ensureDirectory(distFontsRoot);
for (const file of usedFiles) fs.copyFileSync(path.join(cacheRoot, file), path.join(distFontsRoot, file));

const homeFontIndex = {};
for (const [workId, characters] of workCharacters) {
  const workJob = byKey.get(`home-work:${workId}`);
  const worksetHash = hashText(characters);
  const worksetPath = path.join(distFontsRoot, `${worksetHash}.css`);
  fs.writeFileSync(worksetPath, workJob.css);
  homeFontIndex[workId] = `/fonts/sub/${worksetHash}.css`;
}

const homeJob = byKey.get('home');
writeHtml(homePath, injectHead(homeHtml, homeJob.css, homeJob.notoUrl, `<script type="application/json" id="font-index">${JSON.stringify(homeFontIndex)}</script>`));
const browseJobs = browseBlocks.map((_, index) => byKey.get(`browse:${index}`));
writeHtml(browsePath, injectPagedHead(browseHtml, browseJobs.map((job) => job.css), browseJobs[0].notoUrl));
for (const filePath of workPages) {
  const workId = path.basename(path.dirname(filePath));
  const job = byKey.get(`work:${workId}`);
  writeHtml(filePath, injectHead(fs.readFileSync(filePath, 'utf8'), job.css, job.notoUrl));
}
for (const [key, relativePath] of [['about', path.join('about', 'index.html')], ['404', '404.html']]) {
  const job = byKey.get(key);
  const filePath = path.join(distRoot, relativePath);
  writeHtml(filePath, injectHead(fs.readFileSync(filePath, 'utf8'), job.css, job.notoUrl));
}

for (const entry of fs.readdirSync(cacheRoot)) {
  const filePath = path.join(cacheRoot, entry);
  if (!entry.endsWith('.css') && !entry.endsWith('.woff2')) continue;
  if ((entry.endsWith('.css') && !usedCss.has(entry)) || (entry.endsWith('.woff2') && !usedFiles.has(entry))) fs.rmSync(filePath);
}

const totalBytes = [...usedFiles].reduce((total, file) => total + fs.statSync(path.join(cacheRoot, file)).size, 0);
console.log(`Generated ${jobs.length} page font jobs, ${usedFiles.size} woff2 files, ${(totalBytes / 1024).toFixed(1)} KiB`);
console.log(`Browse blocks: ${browseBlocks.map((block) => block.length).join(', ')}`);
