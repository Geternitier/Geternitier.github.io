import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4321').origin;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const issues = [];
const dimensions = [[375, 812], [390, 844], [430, 932], [768, 1024]];
const controls = [
  '.site-header a', '.site-header button', '.scroll-cue', '.recent a', '.recent button', '.directory a',
  '.directory button', '.row-trigger', '.toc-fab', '.article-pagination a', '.bank-switch a',
  'dialog:modal button', 'dialog:modal a', 'dialog:modal input',
].join(',');

async function audit(page) {
  await page.evaluate(() => Promise.all([...document.querySelectorAll('dialog:modal')].flatMap((sheet) =>
    sheet.getAnimations().map((animation) => animation.finished))));
  const result = await page.evaluate((selector) => {
    const small = [];
    for (const element of document.querySelectorAll(selector)) {
      const { width, height } = element.getBoundingClientRect();
      if (!width && !height) continue;
      if (width < 44 || height < 44) small.push([element.outerHTML.slice(0, 80), width, height]);
    }
    return { overflow: document.documentElement.scrollWidth - innerWidth, small };
  }, controls);
  assert.deepEqual(result, { overflow: 0, small: [] }, page.url() + JSON.stringify(result));
}

function monitor(page) {
  page.on('pageerror', (error) => issues.push([page.url(), error.message]));
  page.on('console', (message) => { if (message.type() === 'error') issues.push([page.url(), message.text()]); });
  page.on('requestfailed', (request) => issues.push([page.url(), request.url(), request.failure().errorText]));
  page.on('response', (response) => { if (response.status() >= 400) issues.push([response.url(), response.status()]); });
}

async function exercise(width, height, colorScheme) {
  const viewport = { width, height };
  const page = await browser.newPage({ viewport, isMobile: true, hasTouch: true, deviceScaleFactor: width === 390 ? 3 : 2, colorScheme });
  page.setDefaultTimeout(30000);
  monitor(page);
  const client = await page.context().newCDPSession(page);
  const touch = (type, x, y) => client.send('Input.dispatchTouchEvent', {
    type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }],
  });
  const go = async (path) => {
    assert.equal((await page.goto(origin + path)).status(), 200);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await audit(page);
  };
  const tap = (selector) => page.locator(selector).first().tap();
  const scroll = (top) => page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), top);
  const closed = () => page.locator('dialog:modal').waitFor({ state: 'detached' });

  await go('/');
  const header = await page.locator('.site-header').boundingBox();
  assert.ok(header.height >= 48 && header.height <= 52);
  const canvas = page.locator('canvas[role="img"]');
  const box = await canvas.boundingBox();
  const center = Math.round(width / 2);
  const y = Math.round(box.y + box.height * .65);
  assert.match(await canvas.evaluate((el) => getComputedStyle(el).touchAction), /pan-y/);
  await page.touchscreen.tap(center, box.y + 16);
  await page.waitForFunction(() => document.querySelector('[data-dram-row]').textContent === 'WL00');
  await touch('touchStart', center, y);
  const lens = page.locator('.touch-lens');
  await lens.waitFor();
  const lensBox = await lens.boundingBox();
  assert.ok(lensBox.y + lensBox.height < y && lensBox.width === 100);
  await touch('touchMove', center + 44, y);
  await page.waitForFunction((left) => document.querySelector('.touch-lens').getBoundingClientRect().left > left + 30, lensBox.x);
  await touch('touchEnd');
  await lens.waitFor({ state: 'hidden' });
  await touch('touchStart', center, y);
  for (let i = 1; i <= 7; i++) await touch('touchMove', center, y - i * 16);
  await page.waitForTimeout(180);
  await touch('touchEnd');
  await page.waitForFunction(() => scrollY > 50);
  await scroll(0);
  await page.waitForFunction(() => scrollY === 0);
  await tap('.bus-trigger');
  await audit(page);
  await tap('#bus-sheet a[href="/categories/"]');
  await page.waitForURL(origin + '/categories/');
  await audit(page);
  const documents = [];
  const record = (request) => { if (request.resourceType() === 'document') documents.push(request.url()); };
  page.on('request', record);
  await page.evaluate(() => { window.__spaSentinel = 'alive'; });
  for (const route of ['cs', 'cs/computer-systems', 'cs/computer-networks', 'politics', 'math', 'cs']) {
    await tap(`.directory a[href="/categories/${route}/"]`);
    await page.waitForURL(origin + '/categories/' + route + '/');
    assert.ok((await page.locator('.bank-tile').first().boundingBox()).y < height - 50);
    assert.equal(await page.locator('.directory p:not([role=status])').count(), 0);
    await audit(page);
  }
  await page.goBack();
  await page.waitForURL(origin + '/categories/math/');
  await page.goForward();
  await page.waitForURL(origin + '/categories/cs/');
  await tap('[data-sort="words"]');
  const words = await page.locator('.bank-stat').evaluateAll((els) => els.map((e) => Number(e.textContent.replace(/\D/g, ''))));
  assert.deepEqual(words, words.toSorted((a, b) => a - b));
  await tap('.bus-trigger');
  await tap('#bus-sheet a[href="/categories/politics/teaching/"]');
  await page.waitForURL(origin + '/categories/politics/teaching/');
  assert.equal(await page.evaluate(() => window.__spaSentinel), 'alive');
  page.off('request', record);
  assert.deepEqual(documents, []);

  await tap('.search-trigger');
  await page.locator('#search-input:focus').waitFor();
  await page.setViewportSize({ width, height: height - 300 });
  await page.waitForFunction(() => Math.abs(document.querySelector('#note-search').clientHeight - visualViewport.height) < 2);
  for (const query of ['唯物史观', '流水线', '行列式', 'TCP']) {
    await page.locator('#search-input').fill(query);
    const section = page.locator('.search-results a[href*="#"]').filter({ hasText: query }).first();
    await section.locator('mark').first().waitFor();
    await audit(page);
    if (query !== 'TCP') {
      await tap('.clear-search');
      assert.equal(await page.locator('#search-input').inputValue(), '');
    } else {
      // A late UDP figure above TCP must not displace the target of this deep link.
      await page.route('**/images/cs-themed/computer-networks/fig-5-1.svg', async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 650));
        await route.continue();
      }, { times: 1 });
      await section.tap();
      await page.waitForURL(/cs-net-transport-layer\/#/);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.waitForFunction(() => {
        const heading = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        return document.querySelector('[data-row-title]').textContent.includes('TCP')
          && Math.abs(heading.getBoundingClientRect().top - parseFloat(getComputedStyle(heading).scrollMarginTop)) < 3;
      });
    }
  }
  await page.setViewportSize(viewport);
  let formula = false, table = false, viewer = false;
  for (const slug of ['politics-xi-jinping-thought', 'cs-sys-processor', 'algebra-linear-systems', 'cs-net-network-layer']) {
    await go('/notes/' + slug + '/');
    await scroll(1450);
    await page.waitForFunction(() => document.querySelector('.site-header').getBoundingClientRect().bottom < 1
      && document.querySelector('.row-buffer').getBoundingClientRect().top < 1 && document.querySelector('progress').value > 0);
    await scroll(1390);
    await page.waitForFunction(() => document.querySelector('.site-header').getBoundingClientRect().top === 0);
    await tap('.row-trigger');
    await page.locator('#toc-sheet:modal').waitFor();
    await audit(page);
    assert.equal(await page.locator('html').evaluate((el) => getComputedStyle(el).overflowY), 'hidden');
    const handle = await page.locator('#toc-sheet .sheet-handle').boundingBox();
    await touch('touchStart', center, handle.y + 20);
    await touch('touchMove', center, handle.y + 136);
    await page.waitForTimeout(150);
    await touch('touchEnd');
    await closed();
    await tap('.toc-fab');
    await page.keyboard.press('Escape');
    await closed();
    await tap('.toc-fab');
    await page.touchscreen.tap(20, 20);
    await closed();
    await tap('.toc-fab');
    const toggle = page.locator('#toc-sheet .toc-toggle:visible').first();
    const expanded = await toggle.getAttribute('aria-expanded');
    await toggle.tap();
    assert.equal(await page.locator('#toc-sheet:modal').count(), 1);
    assert.notEqual(await toggle.getAttribute('aria-expanded'), expanded);
    await toggle.tap();
    await page.waitForTimeout(220);
    const links = page.locator('#toc-sheet a:visible');
    const target = links.nth(Math.floor(await links.count() / 2));
    const address = await target.getAttribute('data-row-address');
    await target.tap();
    await closed();
    await page.waitForFunction((address) => location.hash && document.querySelector('[data-open-row]').textContent === address, address);
    await page.waitForFunction(() => {
      const heading = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      return Math.abs(heading.getBoundingClientRect().top - parseFloat(getComputedStyle(heading).scrollMarginTop)) < 2;
    });
    await tap('.toc-fab');
    await page.waitForFunction(() => {
      const active = document.querySelector('#toc-sheet [aria-current]');
      const nav = active.closest('nav');
      const box = active.getBoundingClientRect(), rect = nav.getBoundingClientRect();
      return box.top >= rect.top - 1 && box.bottom <= rect.bottom + 1
        && (nav.scrollTop === 0 || nav.scrollTop + nav.clientHeight >= nav.scrollHeight - 1
          || Math.abs(box.top + box.height / 2 - rect.top - rect.height / 2) < 2);
    });
    await tap('#toc-sheet [data-sheet-close]');
    for (const selector of ['.table-scroll', '.katex-display']) {
      const track = page.locator(selector + '[data-right]').first();
      if (!await track.count()) continue;
      assert.equal(await track.evaluate((e) => getComputedStyle(e).scrollbarWidth), 'none');
      assert.match(await track.evaluate((e) => getComputedStyle(e).maskImage), /gradient/);
      await track.evaluate((e) => { e.scrollLeft = e.scrollWidth; });
      await page.locator(selector + '[data-left]:not([data-right])').first().waitFor();
      if (selector === '.table-scroll') table = true;
      else formula = true;
    }
    if (slug === 'cs-sys-processor') {
      const picture = page.locator('.prose img[data-diagram]').first();
      await picture.tap();
      await page.locator('#diagram-viewer:modal img').waitFor();
      await audit(page);
      const image = page.locator('.pan img');
      const base = await image.boundingBox();
      for (const scale of [1, 2, 4]) {
        await tap(`[data-zoom="${scale}"]`);
        assert.ok(Math.abs((await image.boundingBox()).width - base.width * scale) < 1);
      }
      const left = (await image.boundingBox()).x;
      await touch('touchStart', center, height / 2);
      await touch('touchMove', center + 55, height / 2);
      // Settle the drag before lifting so Chromium doesn't suppress the next tap as a fling.
      await page.waitForTimeout(150);
      await touch('touchEnd');
      assert.ok((await image.boundingBox()).x > left + 40);
      await tap('#diagram-viewer header button');
      await closed();
      await picture.tap();
      await page.keyboard.press('Escape');
      await closed();
      await picture.tap();
      await page.touchscreen.tap(10, 10);
      await closed();
      viewer = true;
    }
  }
  assert.ok(viewer && (width > 500 || (formula && table)), JSON.stringify({ viewer, formula, table }));
  const contrast = await page.evaluate(() => {
    const luminance = (rgb) => rgb.match(/\d+/g).slice(0, 3).reduce((total, n, i) => {
      const c = Number(n) / 255;
      return total + (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4) * [.2126, .7152, .0722][i];
    }, 0);
    const body = luminance(getComputedStyle(document.querySelector('.prose')).color);
    const bg = luminance(getComputedStyle(document.documentElement).backgroundColor);
    return (Math.max(body, bg) + .05) / (Math.min(body, bg) + .05);
  });
  assert.ok(contrast >= 4.5);
  await page.waitForLoadState('networkidle');
  await page.close();
  const noJs = await browser.newPage({ viewport, colorScheme, isMobile: true, javaScriptEnabled: false });
  monitor(noJs);
  await noJs.goto(origin + '/categories/');
  await noJs.waitForLoadState('networkidle');
  await noJs.locator('.dimm-core[href="/categories/cs/"]').click();
  await noJs.waitForLoadState('networkidle');
  await noJs.locator('.chip-package[href="/categories/cs/computer-systems/"]').click();
  await noJs.waitForURL(origin + '/categories/cs/computer-systems/');
  await noJs.locator('.bank-tile').first().waitFor();
  await noJs.waitForLoadState('networkidle');
  await noJs.close();
  console.log(JSON.stringify({ origin, width, height, colorScheme, contrast, table, formula, viewer, documentRequests: documents.length }));
}

try {
  await Promise.all(['light', 'dark'].map(async (theme) => {
    for (const [width, height] of dimensions) await exercise(width, height, theme);
  }));
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
