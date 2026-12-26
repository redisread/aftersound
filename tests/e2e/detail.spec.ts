import { expect, test } from '@playwright/test';

test.describe('work details', () => {
  test('film detail includes cover, title, metadata, story, people, quotes, and Douban fallback', async ({ page }) => {
    await page.goto('/work/cinema-paradiso/');
    await expect(page.locator('.work-cover')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('天堂电影院');
    await expect(page.locator('.detail__meta')).toContainText('朱塞佩·托纳多雷');
    await expect(page.getByRole('heading', { name: '故事' })).toBeVisible();
    await expect(page.locator('[data-story]')).toContainText('二战后的西西里小镇');
    await expect(page.getByRole('heading', { name: '主演' })).toBeVisible();
    await expect(page.locator('.people li')).toHaveCount(4);
    await expect(page.getByRole('heading', { name: '五句话，留在心里。' })).toBeVisible();
    await expect(page.locator('[data-quote-attribution]')).toHaveCount(4);
    await expect(page.locator('[data-quote-attribution]').first()).toContainText('阿尔弗雷多 ·');
    await expect(page.getByRole('link', { name: /去豆瓣看看/ })).toHaveAttribute('href', /douban\.com\/search\?q=/);
    await expect(page.getByRole('link', { name: /去豆瓣看看/ })).toHaveAttribute('target', '_blank');
  });

  test('book detail uses book attribution fallback and metadata', async ({ page }) => {
    await page.goto('/work/1984/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('1984');
    await expect(page.locator('.detail__meta')).toContainText('乔治·奥威尔');
    await expect(page.getByRole('heading', { name: '人物' })).toBeVisible();
    await expect(page.locator('[data-quote-attribution]').first()).toContainText('第一部');
    await expect(page.getByRole('link', { name: /去豆瓣看看/ })).toHaveAttribute('href', /douban\.com\/search\?q=/);
  });
});
