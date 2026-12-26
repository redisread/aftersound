import { expect, test } from '@playwright/test';

test.describe('random home', () => {
  test('renders a work and exposes both navigation states', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/余响/);
    await expect(page.getByRole('navigation', { name: '主导航' })).toContainText('导航');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('[data-home-kind]')).toHaveText(/正在放映|正在翻阅/);
    await expect(page.getByRole('button', { name: /换一部|换一本/ }).first()).toBeVisible();
    await expect(page.locator('.home__quote')).toBeVisible();
  });

  test('switches between film and book with reduced-motion cross-fade and aria-live', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const initialKind = await page.locator('[data-home-kind]').textContent();
    const initialTitle = await page.getByRole('heading', { level: 1 }).textContent();
    const change = page.locator('.home__actions [data-random-trigger]');
    await change.click();

    const reveal = page.locator('[data-random-reveal]');
    await expect(reveal).toHaveAttribute('data-motion', 'reduced');
    await expect(reveal).toHaveClass(/is-active/);
    await expect.poll(() => page.locator('[data-random-live]').textContent()).toMatch(/已换到《.+》/);
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(initialTitle ?? '');
    await expect(page.locator('[data-home-kind]')).not.toHaveText(initialKind ?? '');
    await expect(change).toHaveAttribute('aria-label', /换一部|换一本/);
    await expect(reveal).not.toHaveClass(/is-active/);
  });

  test('moves to the previous and next work without leaving the home page', async ({ page }) => {
    await page.goto('/');
    const initialTitle = await page.getByRole('heading', { level: 1 }).textContent();
    await page.getByRole('button', { name: '下一部' }).click();
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(initialTitle ?? '');
    const nextTitle = await page.getByRole('heading', { level: 1 }).textContent();
    await page.getByRole('button', { name: '上一部' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(initialTitle ?? '');
    await expect(page).toHaveURL(/\/$/);
    expect(nextTitle).not.toBe(initialTitle);
  });
});
