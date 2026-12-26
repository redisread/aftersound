import { parse } from 'yaml';
import { WorkSchema, type Work, type WorkKind } from '../schemas/work';

type WorkDocument = Record<string, string>;

const workDocuments = import.meta.glob('./works/*/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as WorkDocument;

function parseWorkDocument(content: string, filename: string): Work {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`作品文档缺少 frontmatter: ${filename}`);

  try {
    return WorkSchema.parse(parse(match[1]));
  } catch (error) {
    throw new Error(`作品文档校验失败: ${filename}\n${String(error)}`, { cause: error });
  }
}

export const works: Work[] = Object.entries(workDocuments)
  .map(([filename, content]) => parseWorkDocument(content, filename))
  .sort((a, b) => (b.publishedDate ?? '').localeCompare(a.publishedDate ?? '') || a.title.localeCompare(b.title, 'zh-CN'));

export const films = works.filter((work) => work.kind === 'film');
export const books = works.filter((work) => work.kind === 'book');

export function getWorkById(id: string): Work | undefined {
  return works.find((work) => work.id === id);
}

export function getWorksByKind(kind: WorkKind): Work[] {
  return works.filter((work) => work.kind === kind);
}

export function getDoubanSearchUrl(work: Work): string {
  if (work.doubanUrl) return work.doubanUrl;
  const detail = work.kind === 'film' ? work.creator.name : work.creator.name;
  return `https://www.douban.com/search?q=${encodeURIComponent(`${work.title} ${detail}`)}`;
}

export function workSearchText(work: Work): string {
  return [
    work.title,
    work.titleOriginal,
    work.creator.role,
    work.creator.name,
    work.genres.join(' '),
    ...work.people.map((person) => `${person.name} ${person.role}`),
    ...work.quotes.map((quote) => `${quote.text} ${quote.speaker ?? ''} ${quote.source ?? ''}`),
  ].filter(Boolean).join(' ');
}

export function searchWorks(query: string, source: readonly Work[] = works): Work[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [...source];
  return source.filter((work) => workSearchText(work).toLocaleLowerCase().includes(normalizedQuery));
}

export function quoteAttribution(work: Work, quote: Work['quotes'][number]): string {
  const speaker = quote.speaker ?? (work.kind === 'film' ? '影片台词' : work.creator.name);
  const detail = quote.timestamp ?? quote.source ?? (work.kind === 'film' ? '00:00:00' : '摘录');
  return `${speaker} · ${detail}`;
}
