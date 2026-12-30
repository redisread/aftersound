import { describe, expect, it } from 'vitest';
import { books, films, getDoubanSearchUrl, music, works, workSearchText } from './works';

function searchWorks(query: string) {
  const normalized = query.trim().toLocaleLowerCase();
  return works.filter((work) => workSearchText(work).toLocaleLowerCase().includes(normalized));
}

describe('works loader', () => {
  it('loads all 388 works and splits films, books, and music', () => {
    expect(works).toHaveLength(388);
    expect(films).toHaveLength(252);
    expect(books).toHaveLength(124);
    expect(music).toHaveLength(12);
    expect(new Set(works.map((work) => work.id)).size).toBe(388);
    const identities = works.map((work) => `${work.kind}|${work.title}|${work.creator.name}|${work.year}`);
    expect(new Set(identities).size).toBe(works.length);
    expect(films.every((work) => work.kind === 'film')).toBe(true);
    expect(books.every((work) => work.kind === 'book')).toBe(true);
    expect(music.every((work) => work.kind === 'music')).toBe(true);
    expect(music.every((work) => work.quotes.every((quote) => !quote.text.includes('歌词')))).toBe(true);
  });

  it('keeps music as static, versioned notes with only verified playback fields', () => {
    expect(music.every((work) => work.rating === undefined)).toBe(true);
    expect(music.every((work) => work.meta?.trackId && work.meta.storefront && work.meta.version && work.meta.album && work.meta.externalUrl)).toBe(true);
    expect(music.every((work) => work.quotes.every((quote) => !quote.timestamp))).toBe(true);

    const playableIds = music.filter((work) => work.meta?.player).map((work) => work.id).sort();
    expect(playableIds).toEqual([
      'akira-kosemura-summer-ghost',
      'chen-hongyu-ideal-thirty',
      'hua-chengyu-dialogue-with-mars',
      'liang-bo-sunset-boulevard',
      'lost-train-palomas-blancos',
      'miserable-faith-road-song',
      'passenger-let-her-go-acoustic',
      'zhao-lei-i-remember',
    ].sort());
    expect(music.filter((work) => !work.meta?.player).map((work) => work.id).sort()).toEqual([
      'jay-chou-cant-open-mouth',
      'khalil-fong-three-person-tour',
      'steve-chou-qing-hua',
      'yoga-lin-lying',
    ].sort());
  });


  it('keeps quote text unique within each work', () => {
    for (const work of works) {
      const quoteTexts = work.quotes.map((quote) => quote.text);
      expect(new Set(quoteTexts).size, work.id).toBe(quoteTexts.length);
    }
  });

  it.each([
    ['片名', '天堂电影院', ['cinema-paradiso']],
    ['书名', '1984', ['1984']],
    ['作者', '乔治·奥威尔', ['1984', 'animal-farm']],
    ['导演', '朱塞佩·托纳多雷', ['cinema-paradiso', 'douban-1292001', 'douban-1292402']],
    ['台词', '谁控制过去就控制未来', ['1984']],
  ])('matches %s without returning unrelated works', (_label, query, expectedIds) => {
    const matches = searchWorks(query).map((work) => work.id);
    expect(matches).toEqual(expectedIds);
  });

  it('matches all works that share a director name', () => {
    const matches = searchWorks('朱塞佩·托纳多雷');
    expect(matches).toHaveLength(3);
    expect(matches.map((work) => work.id)).toEqual(['cinema-paradiso', 'douban-1292001', 'douban-1292402']);
    expect(matches.some((work) => work.id === '1984')).toBe(false);
  });

  it('loads an imported film with its minimal source fields', () => {
    const work = works.find((item) => item.id === 'douban-6985810');
    expect(work).toMatchObject({
      kind: 'film',
      title: '狩猎',
      quotes: [{ text: 'Look into my eyes.', speaker: '卢卡斯' }],
    });
    expect(work?.people).toEqual(expect.arrayContaining([{ role: 'Lucas', name: 'Mads Mikkelsen' }]));
    expect(work?.people.length).toBeGreaterThanOrEqual(2);
    expect(work?.quotes).toHaveLength(1);
    expect(work?.cover.url).toMatch(/^\/covers\/film\/douban-6985810\.[0-9a-f]{8}\.webp$/);
    expect(work?.publishedDate).toBeUndefined();
  });

  it('uses a direct Douban URL when present', () => {
    const work = { ...films[0], doubanUrl: 'https://movie.douban.com/subject/1295644/' };
    expect(getDoubanSearchUrl(work)).toBe(work.doubanUrl);
  });

  it('falls back to a kind-specific Douban search URL when a link is absent', () => {
    const film = works.find((item) => item.id === 'cinema-paradiso');
    const book = works.find((item) => item.id === '1984');
    const song = music.find((item) => item.id === 'zhao-lei-i-remember');
    expect(film).toBeDefined();
    expect(book).toBeDefined();
    expect(song).toBeDefined();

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

    const musicUrl = getDoubanSearchUrl(song!);
    expect(musicUrl.startsWith('https://search.douban.com/music/subject_search?')).toBe(true);
    expect(new URL(musicUrl).searchParams.get('cat')).toBe('1003');
    const musicQuery = new URL(musicUrl).searchParams.get('search_text') ?? '';
    expect(musicQuery).toContain(song!.title);
    expect(musicQuery).toContain(song!.creator.name);
  });
});
