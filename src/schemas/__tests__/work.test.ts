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
};

describe('WorkSchema', () => {
  it('accepts a valid film work with quotes and people', () => {
    expect(WorkSchema.safeParse(validWork).success).toBe(true);
  });

  it('accepts the reserved music kind without adding it to the catalogue', () => {
    const result = WorkSchema.safeParse({ ...validWork, id: 'test-music', kind: 'music' });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.kind).toBe('music');
  });

  it.each([
    ['an empty id', { id: '' }],
    ['an unknown kind', { kind: 'podcast' }],
    ['a non-integral year', { year: 2020.5 }],
    ['a rating over ten', { rating: 10.1 }],
    ['a work without quotes', { quotes: [] }],
    ['a cover with an invalid URL', { cover: { bg: '#111', url: 'javascript:alert(1)' } }],
  ])('rejects %s', (_label, patch) => {
    expect(WorkSchema.safeParse({ ...validWork, ...patch }).success).toBe(false);
  });
});
