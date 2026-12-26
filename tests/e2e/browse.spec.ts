import { expect, test } from '@playwright/test';

test.describe('browse catalogue', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/browse/');
  });

  test('shows the mixed 141-work catalogue and disabled music filter', async ({ page }) => {
    await expect(page.locator('[data-work-card]')).toHaveCount(141);
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
    await expect(page.locator('[data-visible-count]')).toHaveText('141');
    await expect(page.locator('[data-kind="film"]')).toHaveCount(12);
    await expect(page.locator('[data-kind="book"]')).toHaveCount(129);
    await expect(page.getByRole('button', { name: '音乐 · 即将' })).toBeDisabled();
  });

  test('filters and searches by title, author, director, and quote', async ({ page }) => {
    const search = page.locator('[data-search]');
    await page.getByRole('button', { name: '电影' }).click();
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(12);
    await expect(page.locator('[data-work-card]:not([hidden])[data-kind="film"]')).toHaveCount(12);

    await page.getByRole('button', { name: '全部' }).click();
    for (const [query, title] of [['1984', '1984'], ['乔治·奥威尔', '1984'], ['朱塞佩·托纳多雷', '天堂电影院'], ['谁控制过去', '1984']] as const) {
      await search.fill(query);
      const visibleCards = page.locator('[data-work-card]:not([hidden])');
      await expect(visibleCards.first()).toBeVisible();
      await expect(visibleCards.locator('h2').first()).toHaveText(title);
    }
  });

  test('reveals a hover preview and paginates results', async ({ page }) => {
    const firstCard = page.locator('[data-work-card]:not([hidden])').first();
    await firstCard.hover();
    await expect(firstCard.locator('[data-card-preview]')).toBeVisible();

    await page.locator('[data-search]').fill('');
    await page.getByRole('button', { name: '下一页' }).click();
    await expect(page.locator('[data-page]')).toHaveText('2 / 6');
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
    await expect(page.getByRole('button', { name: '上一页' })).toBeEnabled();
    await page.getByRole('button', { name: '上一页' }).click();
    await expect(page.locator('[data-page]')).toHaveText('1 / 6');
  });
});
