import { describe, expect, it } from 'vitest';
import { books, films, getDoubanSearchUrl, works, workSearchText } from './works';

function searchWorks(query: string) {
  const normalized = query.trim().toLocaleLowerCase();
  return works.filter((work) => workSearchText(work).toLocaleLowerCase().includes(normalized));
}

describe('works loader', () => {
  it('loads all 136 works and splits films from books', () => {
    expect(works).toHaveLength(136);
    expect(films).toHaveLength(12);
    expect(books).toHaveLength(124);
    expect(new Set(works.map((work) => work.id)).size).toBe(136);
    const identities = works.map((work) => `${work.kind}|${work.title}|${work.creator.name}|${work.year}`);
    expect(new Set(identities).size).toBe(works.length);
    expect(films.every((work) => work.kind === 'film')).toBe(true);
    expect(books.every((work) => work.kind === 'book')).toBe(true);
    expect(works.every((work) => work.kind !== 'music')).toBe(true);
  });

  it.each([
    ['片名', '天堂电影院', ['cinema-paradiso']],
    ['书名', '1984', ['1984']],
    ['作者', '乔治·奥威尔', ['1984', 'animal-farm']],
    ['导演', '朱塞佩·托纳多雷', ['cinema-paradiso']],
    ['台词', '谁控制过去就控制未来', ['1984']],
  ])('matches %s without returning unrelated works', (_label, query, expectedIds) => {
    const matches = searchWorks(query).map((work) => work.id);
    expect(matches).toEqual(expectedIds);
  });

  it('does not match a query that only belongs to another field', () => {
    const matches = searchWorks('朱塞佩·托纳多雷');
    expect(matches).toHaveLength(1);
    expect(matches[0].id).toBe('cinema-paradiso');
    expect(matches.some((work) => work.id === '1984')).toBe(false);
  });

  it('uses a direct Douban URL when present', () => {
    const work = { ...films[0], doubanUrl: 'https://movie.douban.com/subject/1295644/' };
    expect(getDoubanSearchUrl(work)).toBe(work.doubanUrl);
  });

  it('falls back to a kind-specific Douban search URL when a link is absent', () => {
    const film = works.find((item) => item.id === 'cinema-paradiso');
    const book = works.find((item) => item.id === '1984');
    expect(film).toBeDefined();
    expect(book).toBeDefined();

    const filmUrl = getDoubanSearchUrl(film!);
    expect(filmUrl.startsWith('https://search.douban.com/movie/subject_search?')).toBe(true);
    expect(new URL(filmUrl).searchParams.get('cat')).toBe('1002');
    const filmQuery = new URL(filmUrl).searchParams.get('search_text') ?? '';
    expect(filmQuery).toContain(film!.title);
    expect(filmQuery).toContain(film!.creator.name);

    const bookUrl = getDoubanSearchUrl(book!);
    expect(bookUrl.startsWith('https://search.douban.com/book/subject_search?')).toBe(true);
    expect(new URL(bookUrl).searchParams.get('cat')).toBe('1001');
    const bookQuery = new URL(bookUrl).searchParams.get('search_text') ?? '';
    expect(bookQuery).toContain(book!.title);
    expect(bookQuery).toContain(book!.creator.name);
  });
});
