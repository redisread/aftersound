import { expect, test } from '@playwright/test';

test('about explains the excerpt principle, music notes, and static source boundary', async ({ page }) => {
  await page.goto('/about/');
  await expect(page).toHaveTitle('关于 · 余响');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('散场之后');
  await expect(page.getByRole('heading', { name: '摘录原则' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '来源与链接' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '停在声音这里' })).toBeVisible();
  await expect(page.getByText('不提供歌词、播放控制或外部音乐服务接入')).toBeVisible();
});

test('unknown routes render the custom 404 page with a random link', async ({ page }) => {
  const response = await page.goto('/does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByText('这段余响')).toBeVisible();
  await expect(page.getByRole('link', { name: /回到随机/ })).toHaveAttribute('href', '/');
});
