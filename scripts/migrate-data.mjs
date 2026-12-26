import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { parse, stringify } = require('/Users/victor/Desktop/PARA/Project/github/daily-movie/node_modules/yaml');

const movieRoot = '/Users/victor/Desktop/PARA/Project/github/daily-movie/src/data/movies';
const bookRoot = '/Users/victor/Desktop/PARA/Project/github/daily-book/src/data/books';
const outputRoot = '/Users/victor/Desktop/PARA/Project/github/aftersound/src/data/works';

function readFrontmatter(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`Missing frontmatter: ${file}`);
  return parse(match[1]);
}

function writeWork(kind, sourceName, data) {
  const target = path.join(outputRoot, kind, sourceName);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `---\n${stringify(data)}---\n`, 'utf8');
}

for (const filename of fs.readdirSync(movieRoot).filter((file) => file.endsWith('.md'))) {
  const movie = readFrontmatter(path.join(movieRoot, filename));
  writeWork('film', filename, {
    id: movie.id,
    kind: 'film',
    title: movie.title,
    ...(movie.titleOriginal ? { titleOriginal: movie.titleOriginal } : {}),
    creator: { role: '导演', name: movie.director.name },
    year: movie.year,
    genres: movie.genre,
    rating: movie.rating,
    synopsis: movie.synopsis,
    cover: { url: movie.cover.url, bg: movie.cover.bg },
    people: movie.cast.map((person) => ({ role: person.role, name: person.name, ...(person.avatar ? { avatar: person.avatar } : {}) })),
    quotes: movie.quotes.map((quote) => ({
      text: quote.text,
      ...(quote.speaker ? { speaker: quote.speaker } : {}),
      ...(quote.timestamp ? { timestamp: quote.timestamp } : {}),
    })),
    ...(movie.doubanUrl ? { doubanUrl: movie.doubanUrl } : {}),
    publishedDate: movie.publishedDate,
    meta: { duration: movie.duration },
  });
}

const palettes = [
  ['#1d2831', '#8d5b45'], ['#27221e', '#9f4932'], ['#202a24', '#6d7f64'],
  ['#2b2330', '#8a5d7e'], ['#18272b', '#557d7d'], ['#30261d', '#a27645'],
];
for (const filename of fs.readdirSync(bookRoot).filter((file) => file.endsWith('.md'))) {
  const book = readFrontmatter(path.join(bookRoot, filename));
  const palette = palettes[book.id.length % palettes.length];
  const data = {
    id: book.id,
    kind: 'book',
    title: book.title,
    creator: { role: '作者', name: book.author },
    year: book.year,
    genres: [book.category],
    rating: book.rating,
    synopsis: book.desc,
    cover: { bg: `linear-gradient(145deg, ${palette[0]}, ${palette[1]})`, title: book.coverTitle, author: book.coverAuthor },
    people: [{ role: '作者', name: book.author }],
    quotes: book.quotes.map((quote) => ({ text: quote.text, source: quote.page })),
    ...(book.publishedDate ? { publishedDate: book.publishedDate } : {}),
    meta: { pages: book.pages, category: book.category },
  };
  writeWork('book', filename, data);
}

console.log(`Migrated ${fs.readdirSync(path.join(outputRoot, 'film')).length} films and ${fs.readdirSync(path.join(outputRoot, 'book')).length} books.`);
