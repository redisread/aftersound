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
export const music = works.filter((work) => work.kind === 'music');

export function getWorkById(id: string): Work | undefined {
  return works.find((work) => work.id === id);
}

export function getWorksByKind(kind: WorkKind): Work[] {
  return works.filter((work) => work.kind === kind);
}

export function getDoubanSearchUrl(work: Work): string {
  if (work.doubanUrl) return work.doubanUrl;
  const query = encodeURIComponent(`${work.title} ${work.creator.name}`);
  if (work.kind === 'film') return `https://search.douban.com/movie/subject_search?search_text=${query}&cat=1002`;
  if (work.kind === 'book') return `https://search.douban.com/book/subject_search?search_text=${query}&cat=1001`;
  if (work.kind === 'music') return `https://search.douban.com/music/subject_search?search_text=${query}&cat=1003`;
  return `https://www.douban.com/search?q=${query}`;
}

export function workSearchText(work: Work): string {
  return [
    work.title,
    work.titleOriginal,
    work.creator.name,
    work.genres.join(' '),
    ...work.people.map((person) => `${person.name} ${person.role}`),
    ...work.quotes.map((quote) => `${quote.text} ${quote.speaker ?? ''} ${quote.source ?? ''}`),
  ].filter(Boolean).join(' ');
}
