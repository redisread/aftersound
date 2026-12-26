import { describe, expect, it } from 'vitest';
import { books, films, searchWorks, workSearchText, works } from './works';

describe('works loader', () => {
  it('loads the complete catalogue and keeps film/book partitions', () => {
    expect(works).toHaveLength(141);
    expect(films).toHaveLength(12);
    expect(books).toHaveLength(129);
    expect(new Set(works.map((work) => work.id)).size).toBe(141);
    expect(films.every((work) => work.kind === 'film')).toBe(true);
    expect(books.every((work) => work.kind === 'book')).toBe(true);
  });

  it('creates searchable text from creators, people, and quotes', () => {
    const film = films.find((work) => work.id === 'cinema-paradiso');
    expect(film).toBeDefined();
    expect(workSearchText(film!)).toContain(film!.creator.name);
    expect(workSearchText(film!)).toContain(film!.quotes[0].text);
    expect(workSearchText(film!)).toContain(film!.creator.role);
  });

  it.each([
    ['片名', '天堂电影院', 'cinema-paradiso'],
    ['书名', '1984', '1984'],
    ['作者', '乔治·奥威尔', '1984'],
    ['导演', '朱塞佩·托纳多雷', 'cinema-paradiso'],
    ['台词或书摘', '谁控制过去', '1984'],
  ])('searches by %s', (_label, query, id) => {
    expect(searchWorks(query).some((work) => work.id === id)).toBe(true);
  });

  it('returns all works for an empty query', () => {
    expect(searchWorks('')).toHaveLength(141);
    expect(searchWorks('   ')).toHaveLength(141);
  });
});
