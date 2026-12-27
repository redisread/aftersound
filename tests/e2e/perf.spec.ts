import { expect, test } from '@playwright/test';

function trackFonts(page: import('@playwright/test').Page) {
  const responses: { url: string; bytes: number }[] = [];
  page.on('response', async (response) => {
    if (response.request().resourceType() !== 'font') return;
    const headers = await response.allHeaders();
    responses.push({ url: response.url(), bytes: Number(headers['content-length'] ?? 0) });
  });
  return responses;
}

async function waitForFonts(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

function totalBytes(responses: { bytes: number }[]) {
  return responses.reduce((total, response) => total + response.bytes, 0);
}

test.describe('performance delivery', () => {
  test('home uses inline CSS and a small local font set', async ({ page }) => {
    const fonts = trackFonts(page);
    const stylesheets: string[] = [];
    page.on('request', (request) => {
      if (request.resourceType() === 'stylesheet') stylesheets.push(request.url());
    });

    await page.goto('/');
    await expect.poll(() => fonts.length, { timeout: 10_000 }).toBeGreaterThan(0);
    await waitForFonts(page);

    expect(fonts.every((font) => font.url.includes('/fonts/sub/'))).toBe(true);
    expect(fonts.some((font) => font.url.includes('/fonts/H4ch'))).toBe(false);
    expect(totalBytes(fonts)).toBeLessThan(100 * 1024);
    expect(stylesheets.some((url) => /\/_astro\/.*\.css(?:$|\?)/.test(url))).toBe(false);
    await expect.poll(async () => page.evaluate(() => {
      const title = document.querySelector<HTMLElement>('[data-random-title]');
      return title ? document.fonts.check('600 1em "Noto Serif SC"', title.textContent ?? '') : false;
    }), { timeout: 10_000 }).toBe(true);
  });

  test('detail loads local cover and all three font families', async ({ page }) => {
    const fonts = trackFonts(page);
    await page.goto('/work/cinema-paradiso/');
    await waitForFonts(page);

    expect(fonts.every((font) => font.url.includes('/fonts/sub/'))).toBe(true);
    expect(totalBytes(fonts)).toBeLessThan(130 * 1024);
    await expect(page.locator('.work-cover img')).toHaveAttribute('src', /^\/covers\/film\//);
    await expect.poll(() => page.locator('.work-cover img').evaluate((image) => (image as HTMLImageElement).naturalWidth), { timeout: 10_000 }).toBeGreaterThan(0);
    await expect.poll(() => page.evaluate(() => document.fonts.check('600 1em "Noto Serif SC"', document.querySelector('h1')?.textContent ?? ''))).toBe(true);
    await expect.poll(() => page.evaluate(() => document.fonts.check('italic 400 1em "Cormorant Garamond"', document.querySelector('.detail__original')?.textContent ?? ''))).toBe(true);
    await expect.poll(() => page.evaluate(() => document.fonts.check('400 1em "IBM Plex Mono"', 'AFTERSOUND'))).toBe(true);
  });

  test('browse loads the next font block when pagination reveals it', async ({ page }) => {
    const fonts = trackFonts(page);
    await page.goto('/browse/');
    await waitForFonts(page);
    const initialCount = fonts.length;
    expect(totalBytes(fonts)).toBeLessThan(250 * 1024);

    await page.getByRole('button', { name: '下一页' }).click();
    await expect(page.locator('[data-page]')).toHaveText('2 / 6');
    await expect.poll(() => fonts.length, { timeout: 10_000 }).toBeGreaterThan(initialCount);
    await expect.poll(async () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-work-card]:not([hidden]) .work-card__title strong')]
      .every((element) => document.fonts.check('600 1em "Noto Serif SC"', element.textContent ?? ''))), { timeout: 10_000 }).toBe(true);
  });

  test('random work font is injected before the resolved title is shown', async ({ page }) => {
    const fonts = trackFonts(page);
    await page.goto('/');
    await page.getByRole('button', { name: /换一部|换一本/ }).click();
    await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 4_000 });
    await expect.poll(async () => page.evaluate(() => {
      const title = document.querySelector<HTMLElement>('[data-random-title]');
      return title ? document.fonts.check('600 1em "Noto Serif SC"', title.textContent ?? '') : false;
    }), { timeout: 10_000 }).toBe(true);
    expect(fonts.every((font) => font.url.includes('/fonts/sub/'))).toBe(true);
  });
});
