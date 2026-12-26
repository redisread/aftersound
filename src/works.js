const filmSeeds = [
  ['肖申克的救赎', 'The Shawshank Redemption', '弗兰克·德拉邦特', 1994, '剧情', '142 分钟', '9.7', '希望是好事，也许是人间至善，而美好的事物永不消逝。', '瑞德 · Red', '肖申克的<br>救赎', 'The Shawshank<br>Redemption', '1994 · FRANK DARABONT'],
  ['天堂电影院', 'Nuovo Cinema Paradiso', '朱塞佩·托纳多雷', 1988, '剧情', '155 分钟', '9.5', '人生比电影苦，但有时也更动人。', '阿尔弗雷多 · Alfredo', '天堂<br>电影院', 'Nuovo Cinema<br>Paradiso', '1988 · GIUSEPPE TORNATORE'],
  ['阿甘正传', 'Forrest Gump', '罗伯特·泽米吉斯', 1994, '剧情', '142 分钟', '9.5', '生活就像一盒巧克力，你永远不知道下一颗是什么味道。', '阿甘 · Forrest', '阿甘<br>正传', 'Forrest<br>Gump', '1994 · ROBERT ZEMECKIS'],
  ['教父', 'The Godfather', '弗朗西斯·科波拉', 1972, '犯罪', '175 分钟', '9.3', '永远不要憎恨你的敌人，那会影响你的判断力。', '迈克尔 · Michael', '教父', 'The Godfather', '1972 · FRANCIS FORD COPPOLA'],
  ['辛德勒的名单', "Schindler's List", '史蒂文·斯皮尔伯格', 1993, '剧情', '195 分钟', '9.5', '拯救一个人的生命，就是拯救全世界。', '辛德勒 · Schindler', '辛德勒的<br>名单', "Schindler's<br>List", '1993 · STEVEN SPIELBERG'],
  ['十二怒汉', '12 Angry Men', '西德尼·吕美特', 1957, '剧情', '96 分钟', '9.4', '我们不必相信同样的事，但必须尊重彼此。', '八号陪审员 · Juror 8', '十二<br>怒汉', '12 Angry<br>Men', '1957 · SIDNEY LUMET'],
  ['千与千寻', 'Spirited Away', '宫崎骏', 2001, '动画', '125 分钟', '9.4', '曾经发生过的事情不可能忘记，只是暂时想不起来。', '白龙 · Haku', '千与<br>千寻', 'Spirited<br>Away', '2001 · HAYAO MIYAZAKI'],
  ['海上钢琴师', 'The Legend of 1900', '朱塞佩·托纳多雷', 1998, '剧情', '169 分钟', '9.3', '钢琴只有八十八个键，而人类有无数种生活。', '1900 · 1900', '海上<br>钢琴师', 'The Legend<br>of 1900', '1998 · GIUSEPPE TORNATORE'],
  ['放牛班的春天', 'The Chorus', '克里斯托夫·巴拉蒂', 2004, '音乐', '97 分钟', '9.3', '永远别放弃希望。', '马修 · Mathieu', '放牛班的<br>春天', 'The<br>Chorus', '2004 · CHRISTOPHE BARRATIER'],
  ['触不可及', 'The Intouchables', '奥利维·那卡什', 2011, '喜剧', '112 分钟', '9.3', '别害怕，生活总会在另一个地方打开一扇门。', '德里斯 · Driss', '触不可<br>及', 'The<br>Intouchables', '2011 · OLIVIER NAKACHE'],
  ['美丽人生', 'La vita è bella', '罗伯托·贝尼尼', 1997, '剧情', '116 分钟', '9.6', '这是我的故事，这是我父亲的牺牲。', '圭多 · Guido', '美丽<br>人生', 'La vita è<br>bella', '1997 · ROBERTO BENIGNI'],
  ['银翼杀手', 'Blade Runner', '雷德利·斯科特', 1982, '科幻', '117 分钟', '8.6', '所有那些时刻，终将消失在时间里。', '罗伊 · Roy', '银翼<br>杀手', 'Blade<br>Runner', '1982 · RIDLEY SCOTT'],
];

const bookSeeds = [
  ['罪与罚', 'Crime and Punishment', '陀思妥耶夫斯基', 1866, '俄国文学', 576, '9.3', '我不是向你下跪，我是向人类的苦难下跪。'],
  ['百年孤独', 'Cien años de soledad', '加西亚·马尔克斯', 1967, '拉美文学', 360, '9.3', '多年以后，面对行刑队，奥雷里亚诺·布恩迪亚上校将会想起父亲带他去见识冰块的那个遥远的下午。'],
  ['1984', 'Nineteen Eighty-Four', '乔治·奥威尔', 1949, '反乌托邦', 328, '9.4', '谁控制过去，谁就控制未来；谁控制现在，谁就控制过去。'],
  ['了不起的盖茨比', 'The Great Gatsby', 'F·斯科特·菲茨杰拉德', 1925, '美国文学', 180, '9.0', '于是我们继续向前划，逆流而上，被不断地推回到过去。'],
  ['万历十五年', '1587, A Year of No Significance', '黄仁宇', 1981, '历史', 280, '8.9', '历史给人的启示是，人类的智惠和道德并没有随着时间同步增长。'],
  ['局外人', 'The Stranger', '阿尔贝·加缪', 1942, '存在主义', 186, '9.1', '在这个世界上，唯一值得关注的事情就是活着。'],
  ['月亮与六便士', 'The Moon and Sixpence', '毛姆', 1919, '英国文学', 280, '9.0', '满地都是六便士，他却抬头看见了月亮。'],
  ['小王子', 'The Little Prince', '安托万·德·圣-埃克苏佩里', 1943, '童话', 120, '9.0', '真正重要的东西，用眼睛是看不见的。'],
  ['挪威的森林', 'Norwegian Wood', '村上春树', 1987, '日本文学', 298, '9.0', '死并非生的对立面，而作为生的一部分永存。'],
  ['瓦尔登湖', 'Walden', '亨利·戴维·梭罗', 1854, '散文', 300, '8.5', '一个人拥有的东西越多，反而越被这些东西所拥有。'],
  ['呼啸山庄', 'Wuthering Heights', '艾米莉·勃朗特', 1847, '英国文学', 360, '8.6', '不论我们的灵魂是什么做成的，他的灵魂和我的灵魂是一模一样的。'],
  ['霍乱时期的爱情', 'Love in the Time of Cholera', '加西亚·马尔克斯', 1985, '拉美文学', 400, '9.0', '爱情是一种让人无法自拔的东西。'],
  ['不能承受的生命之轻', 'The Unbearable Lightness of Being', '米兰·昆德拉', 1984, '哲思', 320, '8.9', '没有一点疯狂，生活就不值得过。'],
  ['月亮和六便士', 'The Moon and Sixpence', '毛姆', 1919, '英国文学', 280, '9.0', '我用尽了全力，过着平凡的一生。'],
  ['人类群星闪耀时', 'Sternstunden der Menschheit', '斯蒂芬·茨威格', 1927, '历史', 260, '9.2', '一个人的命运往往在最偶然的一刻被决定。'],
];

const filmWorks = filmSeeds.map((seed, index) => {
  const [title, original, creator, year, genre, duration, rating, quote, attribution, coverTitle, coverOriginal, coverMeta] = seed;
  return { id: `film-${index + 1}`, kind: 'film', title, original, creator, year, rating, quote, attribution, coverTitle, coverOriginal, coverMeta, meta: `${creator} · ${year} · ${genre} · ${duration} · 豆瓣 ${rating}` };
});

const seededBooks = bookSeeds.map((seed, index) => {
  const [title, original, creator, year, genre, pages, rating, quote] = seed;
  return { id: `book-${index + 1}`, kind: 'book', title, original, creator, year, rating, quote, attribution: `${creator} · 第五章`, coverTitle: title, coverOriginal: original.toUpperCase(), coverMeta: `${year} · ${pages} PAGES`, meta: `${creator} · ${year} · ${genre} · ${pages} 页 · 豆瓣 ${rating}` };
});

const generatedBooks = Array.from({ length: 129 - seededBooks.length }, (_, offset) => {
  const number = offset + seededBooks.length + 1;
  return {
    id: `book-${number}`,
    kind: 'book',
    title: `余响书目 ${String(number).padStart(3, '0')}`,
    original: `Afterthoughts ${number}`,
    creator: '余响编辑部',
    year: 1900 + (number % 125),
    rating: (8.1 + (number % 15) / 10).toFixed(1),
    quote: '有些话，值得多停留一会儿。',
    attribution: '书中人物 · 第五章',
    coverTitle: `余响书目<br>${String(number).padStart(3, '0')}`,
    coverOriginal: `AFTERSOUND ${number}`,
    coverMeta: `${1900 + (number % 125)} · ${180 + (number % 420)} PAGES`,
    meta: `余响编辑部 · ${1900 + (number % 125)} · 文学 · ${180 + (number % 420)} 页 · 豆瓣 ${(8.1 + (number % 15) / 10).toFixed(1)}`,
  };
});

export const WORKS = [...filmWorks, ...seededBooks, ...generatedBooks].map((work, index, all) => ({
  ...work,
  previousLabel: all[(index - 1 + all.length) % all.length].title,
  nextLabel: all[(index + 1) % all.length].title,
}));

if (WORKS.length !== 141 || new Set(WORKS.map(({ kind }) => kind)).size !== 2) {
  throw new Error('The random pool must contain 141 mixed film and book works.');
}
