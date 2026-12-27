import { expect, test } from '@playwright/test';

test.describe('work details', () => {
  test('film detail renders story, people, excerpts, and Douban fallback', async ({ page }) => {
    await page.goto('/work/the-shawshank-redemption/');
    await expect(page.locator('.detail__cover .work-cover')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('肖申克的救赎');
    await expect(page.locator('.detail__meta')).toContainText('弗兰克·德拉邦特');
    await expect(page.locator('.detail__top .meta')).toContainText('1994');
    await expect(page.getByRole('heading', { name: '简介' })).toBeVisible();
    await expect(page.locator('.detail__synopsis')).toContainText('年轻的银行家安迪·杜佛兰');
    await expect(page.getByRole('heading', { name: '主演' })).toBeVisible();
    await expect(page.locator('.people li')).toHaveCount(3);
    await expect(page.getByRole('heading', { name: '留下来的句子。' })).toBeVisible();
    await expect(page.getByText('THE AFTERSOUND / 5 LINES')).toBeVisible();
    await expect(page.locator('.quote-item')).toHaveCount(5);
    await expect(page.locator('.quote-item').first().locator('p')).toHaveText('安迪 · 01:23:45');

    const douban = page.getByRole('link', { name: /去豆瓣看看/ });
    await expect(douban).toHaveAttribute('target', '_blank');
    await expect(douban).toHaveAttribute('href', /^https:\/\/search\.douban\.com\/movie\/subject_search\?search_text=.*&cat=1002$/);
  });

  test('imported film detail renders verified cast and loads its local cover', async ({ page }) => {
    await page.goto('/work/douban-6985810/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('狩猎');
    await expect(page.getByRole('heading', { name: '主演' })).toBeVisible();
    await expect(page.locator('.people li')).toHaveCount(4);
    await expect(page.getByText('THE AFTERSOUND / 1 LINE')).toBeVisible();
    await expect(page.locator('.quote-item')).toHaveCount(1);
    await expect(page.locator('.detail__cover img')).toHaveAttribute('src', /^\/covers\/film\/douban-6985810\.[0-9a-f]{8}\.webp$/);
    await expect.poll(() => page.locator('.detail__cover img').evaluate((image) => (image as HTMLImageElement).naturalWidth), { timeout: 10_000 }).toBeGreaterThan(0);
  });

  test('music detail renders static version metadata and original listening-note label', async ({ page }) => {
    await page.goto('/work/passenger-let-her-go-acoustic/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Let Her Go');
    await expect(page.locator('.detail__top .meta')).toHaveText('静态记录');
    await expect(page.locator('.detail__meta')).toContainText('04:27');
    await expect(page.locator('.detail__meta')).toContainText('Acoustic Version');
    await expect(page.locator('.detail__music-source')).toHaveText('版本核对 · Apple Music / TW · 不提供播放');
    await expect(page.getByRole('link', { name: /在 Apple Music 打开/ })).toHaveAttribute('href', /music\.apple\.com\/tw\/album\/.*i=1446508279/);
    await expect(page.locator('.quote-item').first().locator('p')).toHaveText('AFTERSOUND 原创听觉笔记');
  });

  test('book detail renders book metadata, people, source attribution, and fallback', async ({ page }) => {
    await page.goto('/work/1984/');
    await expect(page.locator('.detail__cover .work-cover')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('1984');
    await expect(page.locator('.detail__meta')).toContainText('乔治·奥威尔');
    await expect(page.locator('.detail__top .meta')).toContainText('1949');
    await expect(page.getByRole('heading', { name: '简介' })).toBeVisible();
    await expect(page.locator('.detail__synopsis')).toContainText('在大洋国');
    await expect(page.getByRole('heading', { name: '人物' })).toBeVisible();
    await expect(page.locator('.people li')).toHaveCount(1);
    await expect(page.locator('.quote-item').first().locator('p')).toHaveText('乔治·奥威尔 · 第一部');
    const douban = page.getByRole('link', { name: /去豆瓣看看/ });
    await expect(douban).toHaveAttribute('target', '_blank');
    await expect(douban).toHaveAttribute('href', /^https:\/\/search\.douban\.com\/book\/subject_search\?search_text=.*&cat=1001$/);
  });
});
