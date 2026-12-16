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

        assert.equal(await page.locator('[data-wb-dock]').count(), 1, path);
        for (const id of ids) {
          const root = page.locator(`[data-algo="${id}"]`);
          const dock = page.locator('[data-wb-dock]');
          const trigger = root.locator('[data-wb-trigger]');
          await root.scrollIntoViewIfNeeded();
          if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click();
          await dock.waitFor({ state: 'visible' });
          assert.equal(await trigger.getAttribute('data-active'), 'true', id);
          assert.equal(await dock.locator('[data-cpp]').isVisible(), true, `${id} default cpp`);
          assert.equal(await dock.locator('[data-js]').isHidden(), true, `${id} default js hidden`);
          await dock.locator('[data-lang="js"]').click();
          assert.deepEqual(await dock.locator('.wb-icon').allInnerTexts(), ['', '']);
          assert.deepEqual(await dock.locator('.wb-go span').allInnerTexts(), ['运行', '全测']);
          assert.equal(await dock.locator('[data-wb-close]').getAttribute('aria-label'), '关闭执行台');
          const look = await dock.evaluate((node) => {
            const run = getComputedStyle(node.querySelector('[data-run]'));
            const all = getComputedStyle(node.querySelector('[data-all]'));
            const gutter = node.querySelector('.wb-gutter');
            const code = node.querySelector('[data-js]');
            const gutterStyle = getComputedStyle(gutter);
            const codeStyle = getComputedStyle(code);
            const contentTop = (element, style) => element.getBoundingClientRect().top + parseFloat(style.borderTopWidth) + parseFloat(style.paddingTop);
            const svg = node.querySelector('.wb-viz').hidden ? null : node.querySelector('svg.wb-svg');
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
            const main = document.querySelector('.reading-main').getBoundingClientRect();
            const box = node.getBoundingClientRect();
            const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height'));
            const buffer = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--buffer-height'));
            return {
              runBg: run.backgroundColor,
              allBg: all.backgroundColor,
              runPad: parseFloat(run.paddingLeft),
              allBorder: parseFloat(all.borderTopWidth),
              font: gutterStyle.fontSize === codeStyle.fontSize && gutterStyle.lineHeight === codeStyle.lineHeight && gutterStyle.fontFamily === codeStyle.fontFamily,
              delta: Math.abs(contentTop(gutter, gutterStyle) - contentTop(code, codeStyle)),
              out: getComputedStyle(node.querySelector('[data-out]')).display,
              scrollbar: getComputedStyle(code).scrollbarWidth,
              viewW: view[2] ?? 0,
              viewH: view[3] ?? 0,
              ratio: circle && svg ? circle.getBoundingClientRect().width / svg.getBoundingClientRect().width : 0,
              overlap,
              reds: svg?.querySelectorAll('.node.is-red').length ?? 0,
              blacks: svg?.querySelectorAll('.node.is-black').length ?? 0,
              red: svg?.querySelector('.node.is-red') ? getComputedStyle(svg.querySelector('.node.is-red')).fill : '',
              black: svg?.querySelector('.node.is-black') ? getComputedStyle(svg.querySelector('.node.is-black')).fill : '',
              input: node.querySelector('[data-input]').value,
              left: box.left,
              mainRight: main.right,
              width: box.width,
              height: box.height,
              bottom: box.bottom,
              viewHpx: window.innerHeight,
              expectedH: window.innerHeight - header - buffer - 24,
              backdropHidden: document.querySelector('[data-wb-backdrop]').hidden,
              asideDisplay: getComputedStyle(document.querySelector('.reading-aside')).display,
              locked: document.documentElement.classList.contains('wb-lock'),
              overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
              code: node.querySelector('.wb-code').getBoundingClientRect().height,
              svg: svg ? svg.getBoundingClientRect().height : 0,
              json: node.querySelector('.wb-json').getBoundingClientRect().height,
            };
          });
          assert.notEqual(look.runBg, 'rgba(0, 0, 0, 0)', id);
          assert.notEqual(look.runBg, look.allBg, id);
          assert.ok(look.runPad > 2, id);
          assert.equal(look.allBorder, 1, id);
          assert.equal(look.font, true, id);
          assert.ok(look.delta < 1.5, `${id} gutter ${look.delta}`);
          assert.equal(look.out, 'none', id);
          assert.equal(look.scrollbar, 'thin', id);
          assert.equal(look.overflow, 0, id);
          assert.ok(look.code >= 200 && look.code <= 320, `${id} code ${look.code}`);
          assert.ok(look.json >= 100, `${id} json ${look.json}`);
          if (look.viewW) {
            assert.ok(look.viewW >= 280 && look.viewH >= 149, `${id} ${look.viewW}x${look.viewH}`);
            if (look.ratio) assert.ok(look.ratio < 0.16, `${id} ratio ${look.ratio}`);
          }
          if (width === 1440) {
            assert.ok(look.left >= look.mainRight - 2, `${id} dock ${look.left} main ${look.mainRight}`);
            assert.equal(look.backdropHidden, true, id);
            assert.equal(look.locked, false, id);
            assert.equal(look.asideDisplay, 'none', id);
            assert.ok(look.width >= 420 && look.width <= 560, `${id} dock width ${look.width}`);
            assert.ok(Math.abs(look.height - look.expectedH) <= 8, `${id} dock height ${look.height} expected ${look.expectedH}`);
            if (look.svg) assert.ok(look.svg >= 165 && look.svg <= 195, `${id} svg ${look.svg}`);
          } else {
            assert.equal(look.backdropHidden, false, id);
            assert.equal(look.locked, true, id);
            assert.ok(Math.abs(look.height / height - 0.7) < 0.05, `${id} sheet ${look.height}`);
            assert.ok(Math.abs(look.bottom - height) <= 2, `${id} bottom ${look.bottom}`);
            assert.ok(look.svg === 0 || (look.svg >= 140 && look.svg <= 165), `${id} mobile svg ${look.svg}`);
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
          if (id === 'kmp' || id === 'dijkstra' || id === 'rbt') {
            samples.push({ width, theme, id, phase: 'open', h: Math.round(look.height), code: Math.round(look.code), svg: Math.round(look.svg), json: Math.round(look.json), dock: Math.round(look.width) });
          }
          if (id === 'kmp') {
            await dock.locator('[data-js]').evaluate((element) => { element.focus(); element.setSelectionRange(0, 0); });
            await page.keyboard.press('Tab');
            assert.equal((await dock.locator('[data-js]').inputValue()).startsWith('  '), true);
          }
          await dock.locator('[data-lang="cpp"]').click();
          assert.equal(await dock.locator('[data-cpp]').isVisible(), true);
          assert.equal(await dock.locator('[data-js]').isHidden(), true);
          await dock.locator('[data-lang="js"]').click();
          await dock.locator('[data-copy]').click();
          await dock.locator('[data-copy].is-copied').waitFor();
          const entry = await root.getAttribute('data-entry');
          await dock.locator('[data-run]').click();
          await page.waitForFunction(() => document.querySelector('[data-wb-dock] [data-out]')?.textContent?.startsWith('PASS'));
          const ioSplit = await dock.evaluate((node) => {
            const pane = node.querySelector('.wb-in').getBoundingClientRect();
            const viz = node.querySelector('.wb-viz');
            const out = node.querySelector('[data-out]').getBoundingClientRect();
            const vizSide = viz.hidden ? true : out.left >= viz.getBoundingClientRect().right - 2 && Math.abs(out.top - viz.getBoundingClientRect().top) <= 2;
            return { sideBySide: out.left >= pane.right - 2 && Math.abs(out.top - pane.top) <= 2 && vizSide, inW: pane.width, oW: out.width };
          });
          assert.equal(ioSplit.sideBySide, true, `${id} io split ${JSON.stringify(ioSplit)}`);
          await dock.locator('[data-all]').click();
          await page.waitForFunction(() => {
            const text = document.querySelector('[data-wb-dock] [data-out]')?.textContent ?? '';
            return text.includes('PASS') && !text.includes('FAIL');
          });
          const before = await dock.locator('svg.wb-svg').count() && await dock.locator('.wb-viz').isVisible()
            ? await dock.locator('svg.wb-svg').innerHTML()
            : '';
          if (before) {
            const next = bump(JSON.parse(await dock.locator('[data-input]').inputValue()));
            await dock.locator('[data-input]').fill(JSON.stringify(next));
            await page.waitForFunction((previous) => {
              const svg = document.querySelector('[data-wb-dock] svg.wb-svg')?.innerHTML ?? '';
              return svg !== previous;
            }, before);
            await dock.locator('[data-input]').fill('{');
            await page.waitForFunction(() => document.querySelector('[data-wb-dock] [data-viz-note]')?.textContent === '无法绘制');
            await dock.locator('[data-case]').selectOption('0');
          }
          const starter = await dock.locator('[data-js]').evaluate((element) => element.defaultValue);
          const previous = await dock.locator('[data-out]').textContent();
          await dock.locator('[data-js]').fill(`${starter}\nfunction ${entry}(){ return { changed: true }; }`);
          await dock.locator('[data-run]').click();
          await page.waitForFunction((prior) => {
            const text = document.querySelector('[data-wb-dock] [data-out]')?.textContent ?? '';
            return text !== prior && !text.startsWith('PASS');
          }, previous);
          await dock.locator('[data-js]').fill(`function ${entry}(){ while(true){} }`);
          await dock.locator('[data-run]').click();
          await page.waitForFunction(() => (document.querySelector('[data-wb-dock] [data-out]')?.textContent ?? '').includes('熔断'));
          await dock.locator('[data-reset]').click();
          assert.equal(await dock.locator('[data-js]').inputValue(), starter);
          if (id === 'kmp') {
            const edited = `${starter}\n/* keep */`;
            await dock.locator('[data-js]').fill(edited);
            const other = page.locator('[data-wb-trigger]').nth(1);
            if (width === 1440) await other.click();
            else await other.evaluate((element) => { if (element instanceof HTMLElement) element.click(); });
            await page.waitForFunction(() => document.querySelector('[data-wb-trigger][data-active="true"]')?.closest('[data-algo]')?.getAttribute('data-algo') !== 'kmp');
            if (width === 1440) await trigger.click();
            else await trigger.evaluate((element) => { if (element instanceof HTMLElement) element.click(); });
            await page.waitForFunction(() => document.querySelector('[data-wb-trigger][data-active="true"]')?.closest('[data-algo]')?.getAttribute('data-algo') === 'kmp');
            assert.equal(await dock.locator('[data-js]').inputValue(), edited);
            await dock.locator('[data-reset]').click();
          }
          if (width === 1440 && id === 'kmp') await page.keyboard.press('Escape');
          else if (width === 1440 && id === 'dijkstra') await trigger.click();
          else if (width !== 1440 && id === 'kmp') await page.locator('[data-wb-backdrop]').click({ position: { x: 20, y: 20 } });
          else await dock.locator('[data-wb-close]').click();
          await dock.waitFor({ state: 'hidden' });
          assert.equal(await trigger.getAttribute('aria-expanded'), 'false', id);
          assert.equal(await trigger.getAttribute('data-active'), null, id);
          assert.equal(await page.evaluate(() => document.documentElement.classList.contains('wb-lock')), false, id);
          const triggerH = await trigger.evaluate((node) => node.getBoundingClientRect().height);
          assert.ok(triggerH >= 40 && triggerH <= 44, `${id} trigger ${triggerH}`);
          if (width === 1440) {
            assert.equal(await page.locator('[data-reading]').getAttribute('data-wb-open'), null, id);
            const asideDisplay = await page.locator('.reading-aside').evaluate((node) => getComputedStyle(node).display);
            assert.notEqual(asideDisplay, 'none', id);
          }
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, id);
        }
      }
      if (await page.locator('.toc a[data-heading]').count()) {
        await page.locator('[data-wb-trigger]').first().click();
        await page.waitForTimeout(400);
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
