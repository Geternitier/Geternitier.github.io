import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4321').origin;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const issues = [];

function watch(page) {
  page.on('pageerror', (error) => issues.push(['page', page.url(), error.message]));
  page.on('console', (message) => { if (message.type() === 'error') issues.push(['console', page.url(), message.text()]); });
  page.on('requestfailed', (request) => {
    const reason = request.failure()?.errorText ?? '';
    if (reason !== 'net::ERR_ABORTED') issues.push(['request', request.url(), reason]);
  });
  page.on('response', (response) => { if (response.status() >= 400) issues.push(['status', response.url(), response.status()]); });
}

async function settle(page) {
  await page.locator('[data-home-array].is-ready').waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function clickCenter(page, locator) {
  const point = await locator.evaluate((node) => {
    node.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    const box = node.getBoundingClientRect();
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    const hit = document.elementFromPoint(x, y);
    if (hit !== node && !node.contains(hit)) throw new Error(`click covered by ${hit?.outerHTML?.slice(0, 80) ?? 'nothing'}`);
    return { x, y };
  });
  if ((page.viewportSize()?.width ?? 1440) < 1024) await page.touchscreen.tap(point.x, point.y);
  else await page.mouse.click(point.x, point.y);
}

try {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({
        viewport: { width, height },
        isMobile: width < 1024,
        hasTouch: width < 1024,
        colorScheme: theme,
      });
      page.setDefaultTimeout(30000);
      watch(page);
      await page.addInitScript((choice) => localStorage.setItem('theme', choice), theme);
      assert.equal((await page.goto(origin + '/'))?.status(), 200);
      await settle(page);
      const flow = await page.evaluate(() => {
        const hero = document.querySelector('#top');
        const notes = document.querySelector('#recent-notes');
        return {
          order: Boolean(hero.compareDocumentPosition(notes) & Node.DOCUMENT_POSITION_FOLLOWING),
          cue: document.querySelector('.scroll-cue')?.tagName,
          collapse: Boolean(document.querySelector('[aria-controls="hero"], .bridge')),
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      assert.deepEqual(flow, { order: true, cue: 'A', collapse: false, overflow: 0 }, `${width} ${theme}`);
      assert.deepEqual(await page.locator('[data-sort]').allTextContents().then((labels) => labels.map((label) => label.trim())), ['最近更新', '章节顺序']);
      assert.equal(await page.locator('[data-sort="words"]').count(), 0);
      const inventory = await page.locator('[data-home-array]').evaluate((node) => ({
        ranks: node.dataset.ranks,
        chips: node.dataset.chips,
        banks: node.dataset.banks,
        words: node.dataset.words,
        benches: node.dataset.benches,
      }));
      assert.deepEqual(inventory, { ranks: '3', chips: '6', banks: '39', words: '164898', benches: '41' });
      assert.equal(await page.locator('.home-rank').count(), 3);
      assert.equal(await page.locator('a.home-topic').count(), 6);
      assert.equal(await page.locator('.home-bank').count(), 39);
      const boxes = await page.locator('.home-rank').evaluateAll((nodes) => nodes.map((node) => {
        const box = node.getBoundingClientRect();
        return [box.width >= 44, box.height >= 44, box.width > 0];
      }));
      assert.ok(boxes.every((box) => box.every(Boolean)), `${width} ranks ${JSON.stringify(boxes)}`);
      assert.equal(await page.locator('.home-rows li:not([hidden])').count(), 7);
      assert.equal(await page.locator('.home-rows li:not([hidden]) strong').first().innerText(), '定积分');

      await page.locator('.scroll-cue').click();
      await page.waitForFunction(() => scrollY > 40);
      await page.mouse.wheel(0, -4000);
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForFunction(() => scrollY === 0);

      await page.locator('.home-rank[data-rank="RK2"]').click();
      await page.waitForFunction(() => document.querySelectorAll('.home-rows li:not([hidden])').length === 5);
      assert.equal(await page.locator('.home-rank[data-rank="RK2"]').getAttribute('aria-pressed'), 'true');
      await page.locator('.home-rank[data-rank="RK2"]').click();
      await page.waitForFunction(() => document.querySelectorAll('.home-rows li:not([hidden])').length === 7);

      await page.locator('a.home-topic[data-chip="RK1·CHP2"]').click();
      await page.waitForFunction(() => document.querySelectorAll('.home-rows li:not([hidden])').length === 6);
      assert.equal(await page.locator('[data-sort="order"]').getAttribute('aria-pressed'), 'true');
      const chapter = await page.locator('.home-rows li:not([hidden])').evaluateAll((nodes) => nodes.map((node) => [node.dataset.address, node.querySelector('strong').textContent]));
      assert.deepEqual(chapter.map(([address]) => address), ['RK1·CHP2·BK01', 'RK1·CHP2·BK02', 'RK1·CHP2·BK03', 'RK1·CHP2·BK04', 'RK1·CHP2·BK05', 'RK1·CHP2·BK06']);
      assert.equal(chapter.at(-1)[1], '排序');
      assert.match(await page.locator('[data-scope-link]').getAttribute('href'), /data-structures/);

      if (width >= 1024) {
        await page.locator('.home-rows li:not([hidden]) a').nth(3).hover();
        await page.waitForFunction(() => document.querySelector('.address-bus a:last-child')?.textContent === 'RK1 › CHP2 › BK04');
        const directory = await page.locator('.home-directory').boundingBox();
        await page.locator('[data-fold]').click();
        const folded = await page.locator('.home-directory').boundingBox();
        assert.ok(folded.width <= 72 && folded.width < directory.width);
        await page.locator('[data-fold]').click();
      } else {
        const strip = await page.locator('.home-topics').evaluate((node) => ({
          overflow: getComputedStyle(node).overflowX,
          overscroll: getComputedStyle(node).overscrollBehaviorX,
          wide: node.scrollWidth >= node.clientWidth,
        }));
        assert.equal(strip.overflow, 'auto');
        assert.equal(strip.overscroll, 'contain');
        assert.equal(strip.wide, true);
        const small = await page.evaluate(() => [...document.querySelectorAll('.recent a, .recent button, .scroll-cue')].flatMap((node) => {
          const box = node.getBoundingClientRect();
          if (!box.width && !box.height) return [];
          return box.width < 44 || box.height < 44 ? [[node.outerHTML.slice(0, 70), box.width, box.height]] : [];
        }));
        assert.deepEqual(small, []);
        await page.locator('.home-rows li:not([hidden]) a').nth(3).focus();
        await page.waitForFunction(() => document.querySelector('.bus-trigger b')?.textContent?.includes('RK1 › CHP2 › BK04'));
      }

      await page.locator('[data-all]').first().click();
      await page.locator('[data-query]').fill('RK1·CHP2·BK06');
      await page.waitForFunction(() => document.querySelectorAll('.home-rows li:not([hidden])').length === 1);
      assert.equal(await page.locator('.home-rows li:not([hidden]) strong').innerText(), '排序');
      await page.locator('[data-query]').fill('');
      await clickCenter(page, page.locator('[data-page="1"]'));
      assert.match(await page.locator('[data-page-label]').innerText(), /^2 \/ 6$/);

      await page.keyboard.press('Control+k');
      await page.locator('#note-search').waitFor();
      assert.equal(await page.locator('#note-search').evaluate((dialog) => dialog.open), true);
      await page.keyboard.press('Escape');
      await page.locator('#note-search').waitFor({ state: 'hidden' });

      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, `${width} ${theme} overflow`);
      const homeScripts = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name).concat([...document.scripts].map((script) => script.src)));
      assert.equal(homeScripts.some((src) => /ds-algorithms|algo-runner/.test(src)), false, homeScripts.filter((src) => /ds-algorithms|algo-runner/.test(src)).join(' '));
      const link = page.locator('.home-rows li:not([hidden]) a.home-bank').first();
      const href = await link.getAttribute('href');
      await clickCenter(page, link);
      await page.waitForURL((url) => url.pathname.startsWith('/notes/'));
      assert.equal(new URL(page.url()).pathname, href);
      await page.close();
    }
  }

  const plain = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  watch(plain);
  assert.equal((await plain.goto(origin + '/'))?.status(), 200);
  assert.equal(await plain.locator('.home-rank').count(), 3);
  assert.equal(await plain.locator('a.home-topic').count(), 6);
  assert.equal(await plain.locator('.home-bank').count(), 39);
  const hidden = await plain.locator('.home-bank').evaluateAll((links) => links.filter((link) => link.closest('[hidden]') || !link.offsetParent).length);
  assert.equal(hidden, 0);
  await plain.close();
  assert.deepEqual(issues, []);
  console.log(JSON.stringify({ origin, cases: 4, banks: 39, benches: 41, issues: issues.length }));
} finally {
  await browser.close();
}
