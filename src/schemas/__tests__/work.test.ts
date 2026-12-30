import { describe, expect, it } from 'vitest';
import { WorkSchema } from '../work';

const validWork = {
  id: 'test-film',
  kind: 'film' as const,
  title: '测试电影',
  creator: { role: '导演', name: '导演' },
  year: 2020,
  genres: ['剧情'],
  rating: 8,
  synopsis: '简介',
  cover: { bg: '#111' },
  people: [{ role: '主演', name: '演员' }],
  quotes: [{ text: '一句话' }, { text: '第二句' }, { text: '第三句' }],
  meta: {
    player: {
      platform: 'spotify' as const,
      embedUrl: 'https://open.spotify.com/embed/track/57DldLQx7nHGaeb3cwBgMp',
      externalUrl: 'https://open.spotify.com/track/57DldLQx7nHGaeb3cwBgMp',
    },
  },
};

describe('WorkSchema', () => {
  it('accepts a valid film work with quotes and people', () => {
    expect(WorkSchema.safeParse(validWork).success).toBe(true);
  });

  it('accepts music without a rating', () => {
    const result = WorkSchema.safeParse({ ...validWork, id: 'test-music', kind: 'music', rating: undefined });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.rating).toBeUndefined();
  });

  it('requires ratings for films and books', () => {
    expect(WorkSchema.safeParse({ ...validWork, rating: undefined }).success).toBe(false);
    expect(WorkSchema.safeParse({ ...validWork, kind: 'book', rating: undefined }).success).toBe(false);
  });

  it.each([
    ['missing quotes', { quotes: undefined }],
    ['empty quotes', { quotes: [] }],
    ['an unknown kind', { kind: 'podcast' }],
    ['an invalid id', { id: 'Not A Slug' }],
    ['a non-integral year', { year: 2020.5 }],
    ['a rating over ten', { rating: 10.1 }],
    ['an embed on an untrusted host', {
      meta: {
        player: {
          platform: 'youtube',
          embedUrl: 'https://open.spotify.com/embed/track/57DldLQx7nHGaeb3cwBgMp',
          externalUrl: 'https://www.youtube.com/watch?v=FK1C78KnQwU',
        },
      },
    }],
    ['an insecure player URL', {
      meta: {
        player: {
          platform: 'spotify',
          embedUrl: 'http://open.spotify.com/embed/track/57DldLQx7nHGaeb3cwBgMp',
          externalUrl: 'https://open.spotify.com/track/57DldLQx7nHGaeb3cwBgMp',
        },
      },
    }],
  ])('rejects %s', (_label, patch) => {
    expect(WorkSchema.safeParse({ ...validWork, ...patch }).success).toBe(false);
  });
});
