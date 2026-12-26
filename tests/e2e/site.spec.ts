import { expect, test } from '@playwright/test';

test('about explains the project and music reservation', async ({ page }) => {
  await page.goto('/about/');
  await expect(page).toHaveTitle(/关于 · 余响/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('散场之后');
  await expect(page.getByRole('heading', { name: '五句话原则' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '来源与链接' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '音乐，稍后' })).toBeVisible();
  await expect(page.getByText('音乐 · 即将', { exact: false })).toBeVisible();
});

test('custom 404 page provides a way back to random', async ({ page }) => {
  const response = await page.goto('/this-work-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByText('这段余响')).toBeVisible();
  await expect(page.getByRole('link', { name: /回到随机/ })).toHaveAttribute('href', '/');
});
