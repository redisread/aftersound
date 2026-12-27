import { expect, test, type Page } from '@playwright/test';

type FontResponse = { generation: number; url: string; bytes: number };
type PlatformFont = { familyName: string; postScriptName: string; isCustomFont: boolean; glyphCount: number };

type FontTracker = {
  responses: FontResponse[];
  pending: Set<Promise<void>>;
  beginNavigation: () => number;
  responsesFor: (generation: number) => FontResponse[];
};

function trackFonts(page: Page): FontTracker {
  const tracker: FontTracker = { responses: [], pending: new Set(), beginNavigation: () => 0, responsesFor: () => [] };
  let generation = 0;
  const requestGenerations = new WeakMap<object, number>();
  tracker.beginNavigation = () => { generation += 1; return generation; };
  tracker.responsesFor = (target) => tracker.responses.filter((response) => response.generation === target);
  page.on('request', (request) => {
    if (request.resourceType() === 'font') requestGenerations.set(request, generation);
  });
  page.on('requestfinished', (request) => {
    if (request.resourceType() !== 'font') return;
    const requestGeneration = requestGenerations.get(request) ?? generation;
    const pendingResponse = (async () => {
      try {
        const response = await request.response();
        if (!response || !response.ok()) return;
        const body = await response.body();
        tracker.responses.push({ generation: requestGeneration, url: response.url(), bytes: body.length });
      } catch {
        // Redirected or failed font requests do not contribute to the byte budget.
      }
    })();
    tracker.pending.add(pendingResponse);
    void pendingResponse.finally(() => tracker.pending.delete(pendingResponse));
  });
  return tracker;
}

async function waitForFonts(page: Page, tracker: FontTracker) {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await Promise.all([...tracker.pending]);
    const count = tracker.responses.length;
    await page.waitForTimeout(300);
    if (tracker.pending.size === 0 && tracker.responses.length === count) return;
  }
  await Promise.all([...tracker.pending]);
}

async function documentFontResponses(page: Page, tracker: FontTracker, generation: number) {
  const urls = new Set(await page.evaluate(() => {
    const names = new Set<string>();
    const style = document.querySelector<HTMLStyleElement>('style[data-fonts]');
    if (!style?.sheet) return [];
    try {
      for (const rule of [...style.sheet.cssRules]) {
        for (const match of rule.cssText.matchAll(/url\(["']?([^)\'" ]+)/g)) {
          const url = new URL(match[1], document.baseURI).href;
          if (url.endsWith('.woff2')) names.add(url);
        }
      }
    } catch {
      // The first same-origin inline style is expected in this static build.
    }
    return [...names];
  }));
  return tracker.responsesFor(generation).filter((response) => urls.has(response.url));
}

function totalBytes(responses: FontResponse[]) {
  return responses.reduce((total, response) => total + response.bytes, 0);
}

async function createFontAuditor(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  return {
    async fontsFor(selector: string): Promise<PlatformFont[]> {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
      if (!nodeId) throw new Error(`无法找到字体审计节点: ${selector}`);
      const result = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
      return result.fonts as PlatformFont[];
    },
  };
}

function expectCustomSerif(fonts: PlatformFont[], text: string | null = '') {
  expect(fonts.some((font) => font.isCustomFont && font.glyphCount > 0 && font.familyName.includes('Noto Serif SC'))).toBe(true);
  const whitespaceGlyphs = [...(text ?? '')].filter((character) => /\s/u.test(character)).length;
  const songtiGlyphs = fonts
    .filter((font) => /Songti SC/i.test(font.familyName))
    .reduce((total, font) => total + font.glyphCount, 0);
  expect(songtiGlyphs).toBeLessThanOrEqual(whitespaceGlyphs);
}

function expectCustomFamily(fonts: PlatformFont[], family: string) {
  expect(fonts.some((font) => font.isCustomFont && font.glyphCount > 0 && font.familyName.includes(family))).toBe(true);
}

async function expectCustomSerifCharacters(page: Page, auditor: Awaited<ReturnType<typeof createFontAuditor>>, selector: string) {
  const text = await page.locator(selector).first().textContent() ?? '';
  const characters = [...text].filter((character) => !/\s/u.test(character));
  await page.evaluate(({ sourceSelector, values }) => {
    const source = document.querySelector<HTMLElement>(sourceSelector);
    if (!source) throw new Error(`无法找到字体审计节点: ${sourceSelector}`);
    const computed = getComputedStyle(source);
    const host = document.createElement('span');
    host.dataset.fontAudit = '';
    host.style.cssText = 'position:fixed;inset:0 auto auto 0;z-index:9999;display:block;white-space:pre;';
    host.style.fontFamily = computed.fontFamily;
    host.style.fontSize = computed.fontSize;
    host.style.fontWeight = computed.fontWeight;
    host.style.fontStyle = computed.fontStyle;
    host.style.lineHeight = computed.lineHeight;
    values.forEach((value, index) => {
      const character = document.createElement('span');
      character.dataset.fontAuditChar = String(index);
      character.textContent = value;
      host.append(character);
    });
    document.body.append(host);
  }, { sourceSelector: selector, values: characters });
  try {
    for (let index = 0; index < characters.length; index += 1) {
      const fonts = await auditor.fontsFor(`[data-font-audit-char="${index}"]`);
      expect(fonts.some((font) => font.isCustomFont && font.glyphCount > 0 && font.familyName.includes('Noto Serif SC'))).toBe(true);
    }
  } finally {
    await page.locator('[data-font-audit]').evaluate((node) => node.remove());
  }
}

test.describe('performance delivery', () => {
  test('home uses inline CSS, local subsets, and real Noto rendering', async ({ page }) => {
    const fonts = trackFonts(page);
    const stylesheets: string[] = [];
    page.on('request', (request) => {
      if (request.resourceType() === 'stylesheet') stylesheets.push(request.url());
    });

    const navigation = fonts.beginNavigation();
    await page.goto('/');
    await waitForFonts(page, fonts);
    const responses = await documentFontResponses(page, fonts, navigation);
    const auditor = await createFontAuditor(page);

    expect(responses.every((font) => font.url.includes('/fonts/sub/'))).toBe(true);
    expect(responses.some((font) => font.url.includes('/fonts/H4ch'))).toBe(false);
    expect(totalBytes(responses)).toBeLessThan(100 * 1024);
    expect(stylesheets.some((url) => /\/_astro\/.*\.css(?:$|\?)/.test(url))).toBe(false);
    for (const selector of ['.brand__name', '.site-nav a', '.home__kicker', '[data-random-title]', '.home__quote', '.home__manifesto p']) {
      expectCustomSerif(await auditor.fontsFor(selector), await page.locator(selector).first().textContent());
    }
  });

  test('detail loads local cover and all three font families', async ({ page }) => {
    const fonts = trackFonts(page);
    const navigation = fonts.beginNavigation();
    await page.goto('/work/cinema-paradiso/');
    await waitForFonts(page, fonts);
    const responses = await documentFontResponses(page, fonts, navigation);
    const auditor = await createFontAuditor(page);

    expect(responses.every((font) => font.url.includes('/fonts/sub/'))).toBe(true);
    expect(totalBytes(responses)).toBeLessThan(130 * 1024);
    await expect(page.locator('.work-cover img')).toHaveAttribute('src', /^\/covers\/film\//);
    await expect.poll(() => page.locator('.work-cover img').evaluate((image) => (image as HTMLImageElement).naturalWidth), { timeout: 10_000 }).toBeGreaterThan(0);
    expectCustomSerif(await auditor.fontsFor('.detail h1'), await page.locator('.detail h1').textContent());
    expectCustomFamily(await auditor.fontsFor('.detail__original'), 'Cormorant Garamond');
    expectCustomSerif(await auditor.fontsFor('.detail__synopsis'), await page.locator('.detail__synopsis').textContent());
  });

  test('browse hides later pages in SSR and renders the next font block on pagination', async ({ browser }) => {
    const isolatedBrowser = await browser.browserType().launch();
    const context = await isolatedBrowser.newContext({ baseURL: 'http://127.0.0.1:4321', serviceWorkers: 'block' });
    const page = await context.newPage();
    const fonts = trackFonts(page);
    const navigation = fonts.beginNavigation();
    await page.goto('/browse/');
    await expect(page.locator('[data-work-card]:not([hidden])')).toHaveCount(24);
    await expect.poll(() => page.locator('style[data-fonts]').count()).toBeGreaterThan(0);
    await waitForFonts(page, fonts);
    const auditor = await createFontAuditor(page);
    const firstTitle = page.locator('[data-work-card]:not([hidden]) .work-card__title strong').first();
    expectCustomSerif(await auditor.fontsFor('.browse h1'), await page.locator('.browse h1').textContent());
    expectCustomSerif(await auditor.fontsFor('[data-work-card]:not([hidden]) .work-card__title strong'), await firstTitle.textContent());
    await expectCustomSerifCharacters(page, auditor, '[data-work-card]:not([hidden]) blockquote');
    expectCustomSerif(await auditor.fontsFor('[data-preview-title]'), await page.locator('[data-preview-title]').textContent());
    const initialResponses = await documentFontResponses(page, fonts, navigation);
    const initialCount = initialResponses.length;
    expect(initialResponses.length).toBeGreaterThan(0);
    expect(initialResponses.every((response) => response.url.includes('/fonts/sub/'))).toBe(true);
    const initialBytes = totalBytes(initialResponses);
    expect(initialBytes).toBeLessThan(250 * 1024);

    await page.getByRole('button', { name: '下一页' }).click();
    await expect(page.locator('[data-page]')).toHaveText('2 / 16');
    const visibleTitle = page.locator('[data-work-card]:not([hidden]) .work-card__title strong').first();
    await visibleTitle.scrollIntoViewIfNeeded();
    await waitForFonts(page, fonts);
    const pageTwoResponses = await documentFontResponses(page, fonts, navigation);
    // Chromium can match a later unicode-range block during the initial layout, so pagination may reuse it.
    expect(pageTwoResponses.length).toBeGreaterThanOrEqual(initialCount);
    expect(pageTwoResponses.every((response) => response.url.includes('/fonts/sub/'))).toBe(true);
    await expectCustomSerifCharacters(page, auditor, '[data-work-card]:not([hidden]) .work-card__title strong');
    expectCustomSerif(await auditor.fontsFor('[data-work-card]:not([hidden]) .work-card__title strong'), await visibleTitle.textContent());
    await context.close();
    await isolatedBrowser.close();
  });

  test('random work font is injected before the resolved title is shown', async ({ page }) => {
    const fonts = trackFonts(page);
    const navigation = fonts.beginNavigation();
    await page.goto('/');
    await page.getByRole('button', { name: /换一部|换一本/ }).click();
    await expect(page.locator('[data-random-root]')).toHaveAttribute('data-random-stage', 'resolved', { timeout: 4_000 });
    await waitForFonts(page, fonts);
    const responses = fonts.responsesFor(navigation);
    expect(responses.every((font) => font.url.includes('/fonts/sub/'))).toBe(true);
    const auditor = await createFontAuditor(page);
    expectCustomSerif(await auditor.fontsFor('[data-random-title]'), await page.locator('[data-random-title]').textContent());
  });
});
