import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4321').origin;
const $ = (path) => new URL(path, origin).href;
const chrome = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
const banned = ['可编辑代码', '双层沙盒', '只读对照', '自定义 JSON', '实时运行'];
const pages = [
  ['/notes/cs-ds-linear-lists/', ['kmp']],
  ['/notes/cs-ds-trees/', ['rebuild', 'huffman']],
  ['/notes/cs-ds-graphs/', ['dijkstra', 'prim']],
  ['/notes/cs-ds-searching/', ['avl', 'rbt', 'bplus']],
  ['/notes/cs-ds-sorting/', ['quick-sort', 'heap-sort']],
];

function bump(value) {
  if (Array.isArray(value)) return value.length ? [bump(value[0]), ...value.slice(1)] : value;
  if (value && typeof value === 'object') {
    const copy = { ...value };
    const key = Object.keys(copy)[0];
    if (key) copy[key] = bump(copy[key]);
    return copy;
  }
  if (typeof value === 'number') return value + 3;
  if (typeof value === 'string' && value.length) return `${value.slice(0, -1)}Z`;
  return value;
}

const browser = await chromium.launch(chrome);
const problems = [];
const samples = [];
try {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width, height },
        isMobile: width < 1024,
        hasTouch: width < 1024,
        colorScheme: theme,
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      const page = await context.newPage();
      page.setDefaultTimeout(15000);
      page.on('pageerror', (error) => problems.push(`${width}/${theme} ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`${width}/${theme} ${message.text()}`);
      });
      page.on('requestfailed', (request) => {
        if (request.failure()?.errorText !== 'net::ERR_ABORTED') problems.push(`${request.url()} ${request.failure()?.errorText}`);
      });
      await page.goto($('/categories/cs/data-structures/'), { waitUntil: 'load' });
      await page.waitForFunction((theme) => document.documentElement.dataset.theme === theme, theme);
      assert.equal(await page.locator('.chip-package[aria-current="page"] h3').innerText(), '数据结构');
      assert.equal(await page.locator('.bank-tile').count(), 6);
      assert.equal(await page.locator('.directory').innerText().then((text) => text.includes('梳理线性表')), false);
      await page.evaluate(() => { window.__spaSentinel = 'same'; });
      for (const path of ['/categories/cs/computer-networks/', '/categories/cs/computer-systems/', '/categories/cs/data-structures/']) {
        await page.locator(`.chip-package[href="${path}"]`).click();
        await page.waitForURL($(path));
        assert.equal(await page.evaluate(() => window.__spaSentinel), 'same');
      }
      await page.keyboard.press('Control+k');
      const dialog = page.locator('dialog:modal');
      await dialog.waitFor();
      await dialog.locator('input').fill('线性表');
      const hit = dialog.locator('.search-results a[href^="/notes/cs-ds-linear-lists"]');
      await hit.first().waitFor();
      await hit.first().click();
      await page.waitForURL((dest) => dest.pathname === '/notes/cs-ds-linear-lists/');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, `${width}/${theme} search`);

      for (const [path, ids] of pages) {
        await page.goto($(path), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        const audit = await page.evaluate(async (banned) => {
          const prose = document.querySelector('.prose');
          const text = prose.innerText;
          const images = [...prose.querySelectorAll('img[data-diagram]')];
          await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
          const failures = [];
          if (banned.some((phrase) => text.includes(phrase))) failures.push('filler');
          if (text.includes('**')) failures.push('stars');
          if (prose.querySelector('.katex-error')) failures.push('katex');
          for (const image of images) {
            if (image.dataset.diagram !== 'A' || !image.naturalWidth) failures.push(image.alt || 'image');
          }
          for (const caption of prose.querySelectorAll('.table-caption')) {
            const table = caption.previousElementSibling;
            const box = caption.getBoundingClientRect();
            if (!table?.matches('.table-scroll') || table.getBoundingClientRect().bottom > box.top + 1
              || Math.abs(box.width - prose.getBoundingClientRect().width) > 1) failures.push(caption.textContent);
          }
          const inline = [...prose.querySelectorAll('.katex:not(.katex-display *)')];
          const scrollbars = inline.filter((element) => /auto|scroll/.test(getComputedStyle(element).overflowX)).length;
          return {
            failures, scrollbars,
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        }, banned);
        assert.deepEqual(audit.failures, [], `${width}/${theme} ${path}`);
        assert.equal(audit.scrollbars, 0, path);
        assert.equal(audit.overflow, 0, path);

        for (const id of ids) {
          const root = page.locator(`[data-algo="${id}"]`);
          await root.scrollIntoViewIfNeeded();
          if (await root.getAttribute('data-collapsed') !== 'false') await root.locator('[data-toggle]').click();
          assert.deepEqual(await root.locator('.wb-icon').allInnerTexts(), ['', '']);
          assert.deepEqual(await root.locator('.wb-go span').allInnerTexts(), ['运行', '全测']);
          const look = await root.evaluate((node) => {
            const run = getComputedStyle(node.querySelector('[data-run]'));
            const all = getComputedStyle(node.querySelector('[data-all]'));
            const gutter = node.querySelector('.wb-gutter');
            const code = node.querySelector('[data-js]');
            const gutterStyle = getComputedStyle(gutter);
            const codeStyle = getComputedStyle(code);
            const contentTop = (element, style) => element.getBoundingClientRect().top + parseFloat(style.borderTopWidth) + parseFloat(style.paddingTop);
            const svg = node.querySelector('svg.wb-svg');
            const view = svg?.getAttribute('viewBox')?.split(/[\s,]+/).map(Number) ?? [];
            const circle = svg?.querySelector('circle');
            const weights = [...(svg?.querySelectorAll('.weight') ?? [])].map((item) => item.getBoundingClientRect());
            let overlap = false;
            for (let i = 0; i < weights.length; i += 1) {
              for (let j = i + 1; j < weights.length; j += 1) {
                const left = weights[i];
                const right = weights[j];
                if (left.left < right.right - 1 && right.left < left.right - 1 && left.top < right.bottom - 1 && right.top < left.bottom - 1) overlap = true;
              }
            }
            return {
              runBg: run.backgroundColor,
              allBg: all.backgroundColor,
              runPad: parseFloat(run.paddingLeft),
              allBorder: parseFloat(all.borderTopWidth),
              font: gutterStyle.fontSize === codeStyle.fontSize && gutterStyle.lineHeight === codeStyle.lineHeight && gutterStyle.fontFamily === codeStyle.fontFamily,
              delta: Math.abs(contentTop(gutter, gutterStyle) - contentTop(code, codeStyle)),
              out: getComputedStyle(node.querySelector('[data-out]')).display,
              viewW: view[2] ?? 0,
              viewH: view[3] ?? 0,
              ratio: circle && svg ? circle.getBoundingClientRect().width / svg.getBoundingClientRect().width : 0,
              overlap,
              reds: svg?.querySelectorAll('.node.is-red').length ?? 0,
              blacks: svg?.querySelectorAll('.node.is-black').length ?? 0,
              red: svg?.querySelector('.node.is-red') ? getComputedStyle(svg.querySelector('.node.is-red')).fill : '',
              black: svg?.querySelector('.node.is-black') ? getComputedStyle(svg.querySelector('.node.is-black')).fill : '',
              input: node.querySelector('[data-input]').value,
            };
          });
          assert.notEqual(look.runBg, 'rgba(0, 0, 0, 0)', id);
          assert.notEqual(look.runBg, look.allBg, id);
          assert.ok(look.runPad > 2, id);
          assert.equal(look.allBorder, 1, id);
          assert.equal(look.font, true, id);
          assert.ok(look.delta < 1.5, `${id} gutter ${look.delta}`);
          assert.equal(look.out, 'none', id);
          if (look.viewW) {
            assert.ok(look.viewW >= 280 && look.viewH >= 149, `${id} ${look.viewW}x${look.viewH}`);
            if (look.ratio) assert.ok(look.ratio < 0.16, `${id} ratio ${look.ratio}`);
          }
          if (id === 'dijkstra') {
            assert.equal(look.overlap, false, 'weight overlap');
            assert.match(look.input, /\[0, 1, 1\]/);
          }
          if (id === 'rebuild') assert.match(look.input, /\["A", "B", "D", "E", "C", "F"\]/);
          if (id === 'rbt') {
            assert.ok(look.reds > 0 && look.blacks > 0, 'red-black nodes');
            assert.notEqual(look.red, look.black);
            assert.match(look.input, /\[10, 20, 30\]/);
          }
          if (id === 'kmp') {
            await root.locator('[data-js]').evaluate((element) => { element.focus(); element.setSelectionRange(0, 0); });
            await page.keyboard.press('Tab');
            assert.equal((await root.locator('[data-js]').inputValue()).startsWith('  '), true);
          }
          const layout = await root.evaluate((node) => {
            const box = node.getBoundingClientRect();
            const head = node.querySelector('.wb-head').getBoundingClientRect();
            const fold = node.querySelector('[data-fold]').getBoundingClientRect();
            const code = node.querySelector('.wb-code').getBoundingClientRect();
            const stage = node.querySelector('.wb-stage').getBoundingClientRect();
            const svg = node.querySelector('svg.wb-svg')?.getBoundingClientRect();
            const json = node.querySelector('.wb-json').getBoundingClientRect();
            return {
              h: box.height,
              head: head.height,
              fold: fold.right <= head.right + 0.75 && fold.left >= head.left - 0.75,
              code: code.height,
              stage: stage.height,
              side: Math.abs(code.top - stage.top) < 1.5 && Math.abs(code.height - stage.height) < 1.5 && Math.abs(stage.left - code.right) < 2,
              svg: svg?.height ?? 0,
              json: json.height,
            };
          });
          assert.equal(layout.fold, true, `${id} controls clipped`);
          assert.equal(await root.locator('.wb-tools').isVisible(), true, id);
          if (width === 1440) {
            assert.ok(layout.h <= 290, `${id} open ${layout.h}`);
            assert.ok(Math.abs(layout.code - 228) <= 1.5, `${id} code ${layout.code}`);
            assert.equal(layout.side, true, `${id} split ${layout.code}/${layout.stage}`);
            if (layout.svg) assert.ok(layout.svg <= 126 && layout.svg >= 116, `${id} svg ${layout.svg}`);
            if (layout.svg) assert.ok(layout.json <= 72 && layout.json >= 64, `${id} json ${layout.json}`);
          } else {
            assert.ok(layout.code <= 176, `${id} mobile code ${layout.code}`);
            assert.ok(layout.svg === 0 || (layout.svg <= 146 && layout.svg >= 120), `${id} mobile svg ${layout.svg}`);
            assert.ok(layout.json <= 98 && layout.json >= 64, `${id} mobile json ${layout.json}`);
          }
          if (id === 'kmp' || id === 'dijkstra' || id === 'rbt') {
            samples.push({ width, theme, id, phase: 'open', h: Math.round(layout.h), head: Math.round(layout.head), code: Math.round(layout.code), svg: Math.round(layout.svg), json: Math.round(layout.json) });
          }
          await root.locator('[data-lang="cpp"]').click();
          assert.equal(await root.locator('[data-cpp]').isVisible(), true);
          assert.equal(await root.locator('[data-js]').isHidden(), true);
          await root.locator('[data-lang="js"]').click();
          await root.locator('[data-copy]').click();
          await root.locator('[data-copy].is-copied').waitFor();
          const entry = await root.getAttribute('data-entry');
          await root.locator('[data-run]').click();
          await page.waitForFunction((id) => document.querySelector(`[data-algo="${id}"] [data-out]`)?.textContent?.startsWith('PASS'), id);
          if (width === 1440) {
            const ran = await root.evaluate((node) => node.getBoundingClientRect().height);
            assert.ok(ran <= 370, `${id} ran ${ran}`);
            if (id === 'kmp' || id === 'dijkstra' || id === 'rbt') samples.push({ width, theme, id, phase: 'ran', h: Math.round(ran) });
          }
          await root.locator('[data-all]').click();
          await page.waitForFunction((id) => {
            const text = document.querySelector(`[data-algo="${id}"] [data-out]`)?.textContent ?? '';
            return text.includes('PASS') && !text.includes('FAIL');
          }, id);
          const before = await root.locator('svg.wb-svg').count() ? await root.locator('svg.wb-svg').innerHTML() : '';
          if (before) {
            const next = bump(JSON.parse(await root.locator('[data-input]').inputValue()));
            await root.locator('[data-input]').fill(JSON.stringify(next));
            await page.waitForFunction(({ id, before }) => {
              const svg = document.querySelector(`[data-algo="${id}"] svg.wb-svg`)?.innerHTML ?? '';
              return svg !== before;
            }, { id, before });
            await root.locator('[data-input]').fill('{');
            await page.waitForFunction((id) => document.querySelector(`[data-algo="${id}"] [data-viz-note]`)?.textContent === '无法绘制', id);
            await root.locator('[data-case]').selectOption('0');
          }
          const starter = await root.locator('[data-js]').evaluate((element) => element.defaultValue);
          const previous = await root.locator('[data-out]').textContent();
          await root.locator('[data-js]').fill(`${starter}\nfunction ${entry}(){ return { changed: true }; }`);
          await root.locator('[data-run]').click();
          await page.waitForFunction(({ id, previous }) => {
            const text = document.querySelector(`[data-algo="${id}"] [data-out]`)?.textContent ?? '';
            return text !== previous && !text.startsWith('PASS');
          }, { id, previous });
          await root.locator('[data-js]').fill(`function ${entry}(){ while(true){} }`);
          await root.locator('[data-run]').click();
          await page.waitForFunction((id) => (document.querySelector(`[data-algo="${id}"] [data-out]`)?.textContent ?? '').includes('熔断'), id);
          await root.locator('[data-reset]').click();
          assert.equal(await root.locator('[data-js]').inputValue(), starter);
          await root.locator('[data-toggle]').click();
          assert.equal(await root.getAttribute('data-collapsed'), 'true');
          assert.equal(await root.locator('.wb-body').isHidden(), true);
          assert.equal(await root.locator('.wb-tools').isHidden(), true, id);
          if (width === 1440) {
            const closed = await root.evaluate((node) => node.getBoundingClientRect().height);
            assert.ok(closed <= 42, `${id} closed ${closed}`);
            if (id === 'kmp' || id === 'dijkstra' || id === 'rbt') samples.push({ width, theme, id, phase: 'closed', h: Math.round(closed * 10) / 10 });
          }
        }
      }
      if (await page.locator('.toc a[data-heading]').count()) {
        await page.locator('[data-workbench] [data-toggle]').first().click();
        await page.waitForTimeout(200);
        const aligned = await page.evaluate(() => {
          const current = document.querySelector('.toc a[aria-current]');
          if (!current) return false;
          const id = decodeURIComponent((current.getAttribute('href') ?? '').slice(1));
          const buffer = document.querySelector('[data-row-buffer]');
          const header = document.querySelector('.site-header');
          const compact = window.innerWidth < 1024;
          const offset = compact ? header.offsetHeight + buffer.offsetHeight : buffer.getBoundingClientRect().bottom;
          const line = window.scrollY + offset + 33;
          const headings = [...document.querySelectorAll('.toc a[data-heading]')]
            .map((link) => document.getElementById(link.dataset.heading))
            .filter(Boolean);
          let expected = headings[0];
          for (const heading of headings) {
            if (heading.getBoundingClientRect().top + window.scrollY <= line + 1) expected = heading;
          }
          return expected?.id === id;
        });
        assert.equal(aligned, true, `${width}/${theme} toc`);
      }
      console.log(JSON.stringify({ width, theme, ok: true, samples: samples.filter((item) => item.width === width && item.theme === theme) }));
      await context.close();
    }
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
