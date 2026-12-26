import { expect, test } from '@playwright/test';

test('home previous and next controls follow random history', async ({ page }) => {
  await page.goto('/');
  const title = page.locator('[data-random-title]');
  const trigger = page.locator('[data-random-trigger]');
  const previous = page.locator('[data-random-prev]');
  const next = page.locator('[data-random-next]');
  const status = page.locator('[data-motion-status]');

  const firstTitle = await title.textContent();
  await trigger.click();
  await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 4_000 });
  const secondTitle = await title.textContent();
  expect(secondTitle).not.toBe(firstTitle);
  await expect(page).toHaveTitle(`余响 · ${secondTitle}`);
  await expect(previous).toBeEnabled();
  await expect(next).toBeDisabled();
  await expect(status).toHaveText(`已换到《${secondTitle}》`);

  await previous.click();
  await expect(previous).toBeDisabled({ timeout: 500 });
  await expect(next).toBeDisabled({ timeout: 500 });
  await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 4_000 });
  await expect(title).toHaveText(firstTitle ?? '');
  await expect(page).toHaveTitle(`余响 · ${firstTitle}`);
  await expect(status).toHaveText(`已换到《${firstTitle}》`);
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.click();
  await expect(previous).toBeDisabled({ timeout: 500 });
  await expect(next).toBeDisabled({ timeout: 500 });
  await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 4_000 });
  await expect(title).toHaveText(secondTitle ?? '');
  await expect(previous).toBeEnabled();
  await expect(next).toBeDisabled();
});
