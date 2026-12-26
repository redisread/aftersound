import { describe, expect, it } from 'vitest';
import { WorkSchema } from '../work';

describe('WorkSchema', () => {
  it('accepts a film work with quotes and people', () => {
    const result = WorkSchema.safeParse({
      id: 'test-film',
      kind: 'film',
      title: '测试电影',
      creator: { role: '导演', name: '导演' },
      year: 2020,
      genres: ['剧情'],
      rating: 8,
      synopsis: '简介',
      cover: { bg: '#111' },
      people: [{ role: '主演', name: '演员' }],
      quotes: [{ text: '一句话' }, { text: '第二句' }, { text: '第三句' }],
    });
    expect(result.success).toBe(true);
  });

  it('rejects a work without any quotes', () => {
    expect(WorkSchema.safeParse({
      id: 'bad', kind: 'book', title: '书', creator: { role: '作者', name: '人' },
      year: 2020, genres: ['小说'], rating: 8, synopsis: '简介', cover: { bg: '#111' },
      people: [{ role: '作者', name: '人' }], quotes: [],
    }).success).toBe(false);
  });
});
