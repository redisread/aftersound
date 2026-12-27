import { expect, test } from '@playwright/test';

test.describe('browse catalogue', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/browse/');
  });

  test('renders the mixed 388-work list with music available', async ({ page }) => {
    await expect(page.locator('[data-work-card]')).toHaveCount(388);
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
    await expect(page.locator('[data-visible-count]')).toHaveText('388');
    await expect(page.locator('.work-list [data-kind="film"]')).toHaveCount(252);
    await expect(page.locator('.work-list [data-kind="book"]')).toHaveCount(124);
    await expect(page.locator('.work-list [data-kind="music"]')).toHaveCount(12);
    await expect(page.getByRole('button', { name: '音乐' })).toBeEnabled();
  });

  test('filters by kind and searches title, author, director, and quote', async ({ page }) => {
    await page.getByRole('button', { name: '电影' }).click();
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
    await expect(page.locator('[data-visible-count]')).toHaveText('252');
    await expect(page.locator('[data-page]')).toHaveText('1 / 11');

    await page.getByRole('button', { name: '全部' }).click();
    const search = page.locator('[data-search]');
    const cases = [
      { query: '1984', count: 1, titles: ['1984'] },
      { query: '乔治·奥威尔', count: 2, titles: ['1984', '动物农场'] },
      { query: '朱塞佩·托纳多雷', count: 3, titles: ['天堂电影院', '西西里的美丽传说', '海上钢琴师'] },
      { query: '谁控制过去就控制未来', count: 1, titles: ['1984'] },
    ] as const;
    for (const item of cases) {
      await search.fill(item.query);
      const visible = page.locator('[data-work-card]:not([hidden])');
      await expect(visible).toHaveCount(item.count);
      await expect(page.locator('[data-visible-count]')).toHaveText(String(item.count));
      for (const title of item.titles) await expect(visible.filter({ hasText: title })).toHaveCount(1);
    }
  });

  test('updates the hover preview and paginates the matching list', async ({ page }) => {
    const search = page.locator('[data-search]');
    await search.fill('天堂电影院');
    const card = page.locator('[data-work-card]:not([hidden])');
    await card.hover();
    await expect(page.locator('[data-preview]')).toBeVisible();
    await expect(page.locator('[data-preview-title]')).toHaveText('天堂电影院');
    await expect(page.locator('[data-preview-link]')).toHaveAttribute('href', '/work/cinema-paradiso/');
    await expect(page.locator('[data-preview]')).toHaveAttribute('data-kind', 'film');

    await search.fill('');
    const firstPageId = await page.locator('[data-work-card]:not([hidden])').first().getAttribute('data-work-id');
    await page.getByRole('button', { name: '下一页' }).click();
    await expect(page.locator('[data-page]')).toHaveText('2 / 17');
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
    await expect(page.locator('[data-work-card]:not([hidden])').first()).not.toHaveAttribute('data-work-id', firstPageId ?? '');
    await page.getByRole('button', { name: '上一页' }).click();
    await expect(page.locator('[data-page]')).toHaveText('1 / 17');
  });
});
