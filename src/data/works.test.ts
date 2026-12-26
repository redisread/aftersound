import { describe, expect, it } from 'vitest';
import { books, films, works, workSearchText } from './works';

describe('works loader', () => {
  it('loads both media kinds', () => {
    expect(films.length).toBe(12);
    expect(books.length).toBe(129);
    expect(works.length).toBe(141);
  });

  it('creates searchable text from creators and quotes', () => {
    const film = films[0];
    expect(workSearchText(film)).toContain(film.creator.name);
    expect(workSearchText(film)).toContain(film.quotes[0].text);
  });
});
