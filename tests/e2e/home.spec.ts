import { expect, test } from '@playwright/test';

test('home shows the random work experience', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/余响/);
  await expect(page.getByRole('navigation', { name: '主导航' })).toContainText('导航');
  await expect(page.getByRole('button', { name: /换一部|换一本/ })).toBeVisible();
  await expect(page.locator('.home__quote')).toBeVisible();
});

test('browse filters works by media kind', async ({ page }) => {
  await page.goto('/browse/');
  await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
  await page.getByRole('button', { name: '电影' }).click();
  await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
  await expect(page.locator('[data-visible-count]')).toHaveText('251');
});

test('work detail has five-line section and douban link', async ({ page }) => {
  await page.goto('/work/cinema-paradiso/');
  await expect(page.getByRole('heading', { name: '五句话，留在心里。' })).toBeVisible();
  await expect(page.locator('.quote-item')).toHaveCount(4);
  await expect(page.getByRole('link', { name: /去豆瓣看看/ })).toHaveAttribute('target', '_blank');
});

test('random motion updates busy label and announces the settled target', async ({ page }) => {
  await page.goto('/');
  const trigger = page.locator('[data-random-trigger]');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-label', /放映中…|翻页中…/);
  await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 4_000 });
  await expect(page.locator('[data-motion-status]')).toHaveText(/^已换到《.+》$/);
  await expect(trigger).toHaveAttribute('aria-label', /换一部|换一本/);
});

test('reduced motion crossfades and announces within the short path', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const trigger = page.locator('[data-random-trigger]');
  await trigger.click();
  await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 1_000 });
  await expect(page.locator('[data-motion-status]')).toHaveText(/^已换到《.+》$/);
  await expect(trigger).toHaveAttribute('aria-label', /换一部|换一本/);
});
