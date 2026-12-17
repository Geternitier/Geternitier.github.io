import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { categories as rankMetadata, site, topics } from '../src/site.config.ts';
import { csDiagramNames } from '../src/utils/cs-diagrams.mjs';

// Run against npm run preview or pass the deployed origin. Uses installed Chrome.
const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4321').origin;
const undergraduateRoute = '/categories/math/undergraduate/';
const undergraduate = [
  ['set-theory', '集合论', 189],
  ['limits', '极限', 209],
  ['derivatives', '导数', 181, '拉格朗日'],
  ['definite-integrals', '定积分', 370],
  ['linear-algebra-outline', '线代提纲', 843, '齐次线性方程组'],
  ['analytic-geometry', '解析几何初步', 239],
  ['differential-equations', '微分方程', 141],
  ['multivariable-calculus', '多维微积分', 258],
  ['series', '级数', 220, '级数'],
  ['probability', '概率论', 326, '大数定律'],
  ['mathematical-statistics', '数理统计', 302],
].map(([slug, title, formulas, keyword], index) => ({
  url: '/notes/math-' + slug + '/', title, formulas, keyword, bank: 'BK' + String(index + 1).padStart(2, '0'),
}));
const categoryRoutes = ['/categories/', '/categories/math/', '/categories/math/advanced-algebra/',
  '/categories/cs/', '/categories/cs/computer-networks/', '/categories/cs/computer-systems/',
  '/categories/politics/', '/categories/politics/teaching/', '/categories/cs/data-structures/', undergraduateRoute];
const linearAlgebraAlias = '/categories/math/linear-algebra/';
const directoryDescriptions = [site, ...Object.values(rankMetadata), ...Object.values(topics)].map(({ description }) => description);
const politics = [
  ['politics-marxism-principles', '马克思主义基本原理', '唯物史观'],
  ['politics-mao-zedong-thought', '毛泽东思想', '新民主主义'],
  ['politics-xi-jinping-thought', '习近平思想', '中国式现代化'],
  ['politics-modern-chinese-history', '中国近现代史纲要', '鸦片战争'],
  ['politics-morality-and-law', '思想道德与法治', '法治思维'],
].map(([slug, title, keyword], index) => ({ url: `/notes/${slug}/`, title, keyword, bank: `BK0${index + 1}` }));
const wordsPattern = /^[\d,]+ 字$/;
const $ = (path) => new URL(path, origin).href;
const problems = [];
const expectedDiagrams = csDiagramNames();
const chrome = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
const browser = await chromium.launch(chrome);

function monitor(page) {
  page.on('pageerror', (error) => problems.push(`${page.url()}: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`${page.url()}: ${message.text()}`);
  });
  page.on('requestfailed', (request) => {
    if (request.failure()?.errorText !== 'net::ERR_ABORTED') problems.push(`${request.url()}: ${request.failure()?.errorText}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
}

async function open(page, path) {
  const response = await page.goto($(path), { waitUntil: 'load' });
  assert.equal(response?.status(), 200, path);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, path);
}

async function themeState(page, preference, resolved) {
  await page.waitForFunction(({ preference, resolved }) => {
    const state = document.documentElement.dataset;
    return state.themePreference === preference && state.theme === resolved;
  }, { preference, resolved }, { timeout: 3000 });
  assert.deepEqual(await page.evaluate(() => {
    const root = document.documentElement;
    return [root.dataset.themePreference, root.dataset.theme, getComputedStyle(root).colorScheme, getComputedStyle(root).backgroundColor];
  }), [preference, resolved, resolved, resolved === 'dark' ? 'rgb(17, 18, 21)' : 'rgb(255, 255, 255)']);
}

async function heroAndSearch(page, theme, entries) {
  await open(page, '/');
  await themeState(page, 'system', theme);
  const nav = await page.evaluate(() => {
    const brand = document.querySelector('.brand').getBoundingClientRect();
    const nav = document.querySelector('.site-nav').getBoundingClientRect();
    const toggle = document.querySelector('.theme-toggle').getBoundingClientRect();
    const bus = document.querySelector('.address-bus').getBoundingClientRect();
    const shortcut = document.querySelector('[data-shortcut]').getBoundingClientRect();
    const logo = document.querySelector('.brand-mark');
    const title = document.querySelector('.brand span');
    return [nav.left >= brand.right, toggle.right <= innerWidth, innerWidth < 1024 ? document.querySelector('.bus-trigger').clientWidth >= 44 : shortcut.width > 0, bus.right <= innerWidth,
      logo.clientWidth === (innerWidth < 1024 ? 29 : 33), title.scrollWidth <= title.clientWidth];
  });
  assert.ok(nav.every(Boolean), 'Header controls and address bus fit');
  assert.equal(await page.locator('.recent-bank-row').count(), entries.length);
  const recent = await page.locator('.recent-bank-row').evaluateAll((links) => links.map((link) => [
    link.pathname, link.querySelector('.home-count').textContent,
  ]));
  const words = new Map(entries.map((entry) => [entry.url, entry.words]));
  for (const [path, count] of recent) assert.equal(Number(count.replace(/[^\d]/g, '')), words.get(path));
  const byBank = (chip) => page.locator(`.recent-bank-row[data-chip="${chip}"]`).evaluateAll((links) =>
    links.map((link) => [link.dataset.bank, link.pathname]).sort(([a], [b]) => a.localeCompare(b)).map(([, path]) => path));
  assert.deepEqual(await byBank('RK0·CHP1'), undergraduate.map(({ url }) => url));
  assert.deepEqual(await byBank('RK2·CHP0'), politics.map(({ url }) => url));

  const canvas = page.locator('canvas[role="img"]');
  await page.waitForFunction(() => document.querySelector('[data-dram-bank]').textContent.includes('×'));
  const colors = () => canvas.evaluate((element) => {
    const { data } = element.getContext('2d').getImageData(0, 0, element.width, element.height);
    let gold = 0;
    let blue = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 80) continue;
      if (data[i] - data[i + 2] > 20) gold++;
      if (data[i + 2] - data[i] > 20) blue++;
    }
    return gold > blue && gold > 200 ? 'dark' : blue > gold && blue > 200 ? 'light' : 'empty';
  });
  assert.equal(await colors(), theme);
  const phase = await page.locator('[data-dram-row]').innerText();
  const initialBrand = await page.locator('.brand-mark').first().screenshot();
  const toggle = page.locator('[data-theme-toggle]');
  await toggle.click();
  await themeState(page, 'light', 'light');
  await toggle.click();
  await themeState(page, 'dark', 'dark');
  assert.equal(await colors(), 'dark');
  assert.equal(await page.locator('[data-dram-row]').innerText(), phase);
  await toggle.click();
  await themeState(page, 'system', theme);
  await page.emulateMedia({ colorScheme: theme === 'dark' ? 'light' : 'dark' });
  const alternate = theme === 'dark' ? 'light' : 'dark';
  await themeState(page, 'system', alternate);
  assert.equal(await colors(), alternate);
  assert.ok(!(await page.locator('.brand-mark').first().screenshot()).equals(initialBrand), 'Brand follows the effective page theme');
  await page.emulateMedia({ colorScheme: theme });
  await themeState(page, 'system', theme);
  await toggle.click();
  if (theme === 'dark') await toggle.click();
  assert.equal(await page.evaluate(() => localStorage.getItem('theme')), theme);

  // Inspect the first head task, before links, the body, or the app's modules.
  await page.addInitScript(() => {
    window.__firstTheme = new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        const root = document.documentElement;
        if (!root?.dataset.theme) return;
        observer.disconnect();
        resolve({ theme: root.dataset.theme, scheme: root.style.colorScheme, body: Boolean(document.body) });
      });
      observer.observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-theme'] });
    });
  });
  await page.reload({ waitUntil: 'load' });
  await themeState(page, theme, theme);
  assert.deepEqual(await page.evaluate(() => window.__firstTheme), { theme, scheme: theme, body: false });
  await page.waitForFunction(() => document.querySelector('[data-dram-bank]').textContent.includes('×'));
  assert.equal(await colors(), theme);
  await page.emulateMedia({ colorScheme: alternate });
  await themeState(page, theme, theme);
  await page.emulateMedia({ colorScheme: theme });
  assert.equal(await page.locator('.scroll-cue span').evaluate((element) => getComputedStyle(element).animationName), 'none');

  await page.keyboard.press('Control+k');
  const dialog = page.locator('dialog:modal');
  await dialog.waitFor();
  await dialog.locator('input').fill('处理器');
  await dialog.locator('mark').first().waitFor();
  const result = dialog.locator('.search-results a').first();
  assert.match(await result.locator('.search-result-meta span').innerText(), wordsPattern);
  await page.keyboard.press('ArrowDown');
  assert.equal(await result.evaluate((element) => element === document.activeElement), true);
  await page.keyboard.press('ArrowUp');
  assert.equal(await dialog.locator('input').evaluate((element) => element === document.activeElement), true);
  await page.keyboard.press('Escape');
  assert.equal(await dialog.count(), 0);

  for (const { url, keyword, title } of [...politics, ...undergraduate.filter((note) => note.keyword)]) {
    await page.keyboard.press('Meta+k');
    await dialog.locator('input').fill(keyword);
    const hit = dialog.locator(`.search-results a[href^="${url}"]`);
    assert.equal(await hit.locator('strong').innerText(), title);
    await hit.click();
    await page.waitForURL((dest) => dest.pathname === url);
    assert.equal(await page.locator('h1').innerText(), title);
  }
}

async function directoryState(page, path) {
  const [, , rank, topic] = path.split('/');
  const seoDescription = topics[topic]?.description ?? rankMetadata[rank]?.description ?? site.description;
  const directory = page.locator('.directory');
  const text = await directory.innerText();
  assert.deepEqual(directoryDescriptions.filter((description) => text.includes(description)), [], path);
  assert.deepEqual(await directory.locator('p:not([role="status"])').allTextContents(), [], path);
  assert.equal(await page.locator('head meta[name="description"]').getAttribute('content'), seoDescription, path);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, path);
  assert.deepEqual(await directory.locator('.dimm-meta .dram-code').allTextContents(), ['RK0', 'RK1', 'RK2']);
  const chips = await directory.locator('.chip-package').evaluateAll((links) => links.map((link) => ({
    slug: link.pathname.split('/')[3],
    address: link.querySelector('.chip-address span').textContent,
    title: link.querySelector('h3').textContent,
    english: link.querySelector('.chip-english').textContent,
    count: link.querySelector('.chip-capacity span').textContent,
  })));
  assert.ok(chips.length, path);
  for (const [index, { slug, address, title, english, count }] of chips.entries()) {
    assert.match(address, new RegExp(`^RK[0-2] · CHP${index}$`), path);
    assert.ok(title.trim(), path);
    assert.equal(english, topics[slug]?.english ?? '', path);
    assert.match(count, /^\d+ BANKS?$/, path);
  }
  const banks = directory.locator('.bank-tile');
  assert.ok(await banks.count(), path);
  for (const code of await banks.locator('.dram-code').allTextContents()) assert.match(code, /^BK\d+$/, path);
  for (const count of await banks.locator('.bank-stat').allTextContents()) assert.match(count, wordsPattern, path);
}

async function categories(page, entries) {
  await page.goto($(linearAlgebraAlias));
  await page.waitForURL($(categoryRoutes[2]));
  await directoryState(page, categoryRoutes[2]);
  for (const path of categoryRoutes) {
    await open(page, path);
    await directoryState(page, path);
  }
  if (page.viewportSize().width === 1440) {
    const link = page.locator('.dimm-core[href="/categories/cs/"]');
    for (const options of [{ modifiers: ['Control'] }, { button: 'middle' }]) {
      const popup = page.context().waitForEvent('page');
      await link.click(options);
      const other = await popup;
      await other.waitForURL($(categoryRoutes[3]));
      await other.close();
      assert.equal(page.url(), $(categoryRoutes.at(-1)));
    }
  }
  const requests = [];
  const recordDocument = (request) => {
    if (request.resourceType() === 'document') requests.push(request.url());
  };
  page.on('request', recordDocument);
  await page.evaluate(() => { window.__spaSentinel = 'same document'; });
  for (const [selector, target] of [
    ['.dimm-core', categoryRoutes[1]], ['.chip-package', categoryRoutes[2]],
    ['.chip-package', undergraduateRoute], ['.chip-package', categoryRoutes[2]], ['.dimm-core', categoryRoutes[3]],
    ['.chip-package', categoryRoutes[5]], ['.chip-package', categoryRoutes[4]], ['.dimm-core', categoryRoutes[1]],
    ['.dimm-core', categoryRoutes[3]], ['.dimm-core', categoryRoutes[6]], ['.dimm-core', categoryRoutes[3]], ['.dimm-core', categoryRoutes[6]],
    ['.chip-package', categoryRoutes[7]],
  ]) {
    await page.locator(`${selector}[href="${target}"]`).click();
    await page.waitForURL($(target));
    assert.equal(await page.evaluate(() => window.__spaSentinel), 'same document');
    await directoryState(page, target);
    if (target === undergraduateRoute) {
      await page.goBack();
      await page.waitForURL($(categoryRoutes[2]));
      assert.equal(await page.locator('.bank-tile').count(), 6);
      await page.goForward();
      await page.waitForURL($(undergraduateRoute));
      await directoryState(page, undergraduateRoute);
      const tiles = page.locator('.bank-tile');
      assert.deepEqual(await tiles.evaluateAll((links) => links.map((link) => link.pathname)),
        undergraduate.map(({ url }) => url));
      const search = page.locator('.directory-search input');
      await search.fill('大数定律');
      assert.deepEqual(await page.locator('.bank-tile:visible h4').allTextContents(), ['概率论']);
      await search.clear();
      const math = entries.filter((e) => e.topic === '本科').sort((a, b) => a.bankCode.localeCompare(b.bankCode));
      const words = math.map((e) => e.words);
      assert.deepEqual(await tiles.locator('.bank-stat').allTextContents(), words.map((n) => n.toLocaleString('en-US') + ' 字'));
      await page.locator('[data-sort="updated"]').click();
      assert.equal(await page.locator('[data-sort="updated"]').getAttribute('aria-pressed'), 'true');
      if (page.viewportSize().width < 1024) {
        await page.locator('[data-sort="words"]').click();
        assert.deepEqual(await tiles.locator('.bank-stat').allTextContents(),
          words.sort((a, b) => a - b).map((n) => n.toLocaleString('en-US') + ' 字'));
      }
      await page.locator('[data-sort="chapter"]').click();
    }
  }
  await page.goBack();
  await page.waitForURL($(categoryRoutes[6]));
  assert.equal(await page.evaluate(() => window.__spaSentinel), 'same document');
  await directoryState(page, categoryRoutes[6]);
  await page.goForward();
  await page.waitForURL($(categoryRoutes[7]));
  assert.equal(await page.evaluate(() => window.__spaSentinel), 'same document');
  await directoryState(page, categoryRoutes[7]);
  page.off('request', recordDocument);
  assert.deepEqual(requests, []);
  const wordsByUrl = new Map(entries.map(({ url, words }) => [url, words.toLocaleString('en-US') + ' 字']));
  const tiles = page.locator('.bank-tile');
  assert.deepEqual(await tiles.evaluateAll((links) => links.map((link) => ({
    url: link.pathname,
    bank: link.querySelector('.dram-code').textContent,
    title: link.querySelector('h4').textContent,
    words: link.querySelector('.bank-stat').textContent,
  }))), politics.map(({ url, bank, title }) => ({ url, bank, title, words: wordsByUrl.get(url) })));
  const search = page.locator('.directory-search input');
  await page.locator('[data-sort="updated"]').click();
  assert.equal(await page.locator('[data-sort="updated"]').getAttribute('aria-pressed'), 'true');
  await search.fill('法治思维');
  assert.deepEqual(await page.locator('.bank-tile:visible h4').allTextContents(), ['思想道德与法治']);
  await search.fill('no such title');
  assert.equal(await page.locator('[data-directory-empty]').isVisible(), true);
  await search.clear();
  await page.locator('[data-sort="chapter"]').click();
  assert.deepEqual(await page.locator('.bank-tile:visible .dram-code').allTextContents(), politics.map(({ bank }) => bank));
}

async function note(page, entry) {
  await open(page, entry.url);
  assert.equal(await page.locator('.article-header h1').innerText(), entry.title);
  assert.equal(await page.locator('.article-meta').innerText().then((text) => text.includes(`${entry.words.toLocaleString('en-US')} 字`)), true);
  return page.evaluate(async () => {
    const prose = document.querySelector('.prose');
    const diagrams = [...prose.querySelectorAll('img[data-diagram]')];
    await Promise.all(diagrams.map((image) => image.decode()));
    const failures = [];
    if (prose.innerText.includes('**')) failures.push('Literal Markdown emphasis');
    if (diagrams.some((img) => img.getAttribute('aria-haspopup') !== 'dialog')) failures.push('Unreachable viewer');
    const below = (item, caption) => caption && item.getBoundingClientRect().bottom <= caption.getBoundingClientRect().top + 1;
    const images = diagrams.map((image) => {
      const name = new URL(image.currentSrc).pathname.replace('/images/cs-themed/', '');
      if (!image.hasAttribute('width') || !image.hasAttribute('height')) failures.push('Missing intrinsic size: ' + name);
      if (!image.complete || !image.naturalWidth || !image.clientWidth || !image.alt) failures.push(name);
      if (!below(image, image.closest('figure')?.querySelector('figcaption'))) failures.push(`Figure caption: ${name}`);
      return { name, type: image.dataset.diagram };
    });
    const captions = [...prose.querySelectorAll('.table-caption')];
    for (const caption of captions) {
      const table = caption.previousElementSibling;
      const box = caption.getBoundingClientRect();
      if (!table?.matches('.table-scroll') || !below(table, caption)
        || Math.abs(box.width - prose.getBoundingClientRect().width) > 1
        || getComputedStyle(caption).writingMode !== 'horizontal-tb') failures.push(caption.textContent);
    }
    const inline = [...prose.querySelectorAll('.katex:not(.katex-display *)')];
    const code = [...prose.querySelectorAll('pre.astro-code')];
    const luminance = (color) => color.match(/\d+/g).slice(0, 3)
      .map((channel) => Number(channel) / 255)
      .map((channel) => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4)
      .reduce((value, channel, index) => value + channel * [.2126, .7152, .0722][index], 0);
    for (const block of code) {
      const background = luminance(getComputedStyle(block).backgroundColor);
      for (const token of block.querySelectorAll('span[style*="--shiki-dark"]')) {
        const text = luminance(getComputedStyle(token).color);
        if ((Math.max(background, text) + .05) / (Math.min(background, text) + .05) < 4.5) {
          failures.push(`Code contrast: ${token.textContent}`);
        }
      }
    }
    return {
      images, captions: captions.length, formulas: prose.querySelectorAll('.katex').length, failures,
      errors: prose.querySelectorAll('.katex-error, .katex-html [title^="KaTeX parse error"]').length,
      scrollbars: inline.filter((element) => /auto|scroll/.test(getComputedStyle(element).overflowX)).length,
    };
  });
}

async function checkMathRows(page, chapter) {
  assert.deepEqual(await page.locator('.address-bus a').allTextContents(), ['CH0', 'RK0:数学', 'CHP1:本科', chapter.bank]);
  const mobile = page.viewportSize().width < 1024;
  assert.ok(await page.evaluate(() => {
    const headings = [...document.querySelectorAll('.prose :is(h2, h3, h4):not(#footnote-label)')];
    const links = [...document.querySelectorAll('.toc [data-heading]')];
    const inline = document.querySelectorAll('.prose .katex:not(.katex-display *)');
    return new Set(headings.map((h) => h.id)).size === links.length && headings.length === links.length
      && headings.every((h, index) => h.id && links[index].dataset.heading === h.id
        && links[index].querySelector('[data-heading-title]').textContent === h.textContent)
      && [...inline].every((formula) => [...formula.getClientRects()].every((rect) => rect.left >= 0 && rect.right <= innerWidth));
  }), chapter.url);
  if (mobile) {
    await page.waitForFunction(() => [...document.querySelectorAll('.prose .katex-display')].every((el) =>
      el.scrollWidth <= el.clientWidth + 1 || (el.hasAttribute('data-right') && getComputedStyle(el).maskImage !== 'none')));
    await page.locator('.toc-fab').click();
  }
  const row = page.locator('.toc a[data-depth="3"]').first();
  const parent = await row.getAttribute('data-parent');
  if (parent && !(await row.isVisible())) await page.locator('.toc a').nth(Number(parent)).locator('..').locator('button').click();
  const address = await row.getAttribute('data-row-address');
  const id = await row.getAttribute('data-heading');
  await row.click();
  await page.waitForFunction(({ id, address }) => decodeURIComponent(location.hash.slice(1)) === id
    && document.querySelector('[data-open-row]').textContent === address
    && document.querySelector('[data-row-title]').textContent === document.getElementById(id).textContent,
  { id, address });
}

async function noteDirectories(page) {
  for (const slug of ['politics-xi-jinping-thought', 'cs-sys-memory', 'algebra-linear-systems']) {
    await open(page, `/notes/${slug}/`);
    const toc = page.locator('.toc');
    const mobile = page.viewportSize().width < 1024;
    if (mobile) {
      assert.equal(await toc.isVisible(), false);
      await page.locator('.toc-fab').click();
      await page.locator('#toc-sheet:modal').waitFor();
    }
    const list = toc.locator('nav');
    assert.deepEqual(await list.evaluate((nav) => {
      const style = getComputedStyle(nav);
      return [style.overflowY, style.scrollbarWidth, nav.offsetWidth - nav.clientWidth, nav.scrollWidth - nav.clientWidth];
    }), ['auto', 'none', 0, 0], slug);
    assert.notEqual(await page.locator('html').evaluate((html) => getComputedStyle(html).scrollbarWidth), 'none');
    assert.ok(await page.locator('.table-scroll').evaluateAll((tables) => tables.every((table) => {
      const style = getComputedStyle(table);
      return style.overflowX === 'auto' && (style.scrollbarWidth === 'none') === (innerWidth < 1024);
    })), slug);

    const active = list.locator('[aria-current="location"]');
    assert.equal(await active.count(), 0);
    assert.equal(await page.locator('[data-open-row]').textContent(), '—');
    if (mobile) await page.keyboard.press('Escape');
    await page.locator('.prose h2').first().evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    await active.waitFor({ state: 'attached' });
    if (mobile) await page.locator('.toc-fab').click();
    assert.ok(await active.evaluate((link) => {
      const nav = link.closest('nav').getBoundingClientRect();
      const card = link.getBoundingClientRect();
      const trace = getComputedStyle(link, '::after');
      if (innerWidth < 1024) return card.height >= 44 && card.left >= nav.left && card.right <= nav.right;
      return trace.content === '""' && parseFloat(trace.width) > 0 && card.left >= nav.left
        && Math.abs(card.left + parseFloat(trace.left) + parseFloat(trace.width) - nav.right) <= 1;
    }), slug);

    if (slug !== 'politics-xi-jinping-thought') continue;
    await list.evaluate((nav) => {
      for (const button of nav.querySelectorAll('button[aria-expanded="false"]')) button.click();
    });
    const last = list.locator('a').last();
    const hasLastLinkInView = () => {
      const nav = document.querySelector('.toc nav');
      const viewport = nav.getBoundingClientRect();
      const row = [...nav.querySelectorAll('a')].at(-1).getBoundingClientRect();
      return nav.scrollTop > 0 && row.top >= viewport.top && row.bottom <= viewport.bottom + 1;
    };
    assert.ok(await list.evaluate((nav) => nav.scrollHeight > nav.clientHeight));
    await list.hover();
    const pageY = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 200);
    await page.waitForFunction(() => document.querySelector('.toc nav').scrollTop > 0);
    assert.equal(await page.evaluate(() => scrollY), pageY);
    await list.evaluate((nav) => { nav.scrollTop = nav.scrollHeight; });
    await page.waitForFunction(hasLastLinkInView);
    await list.evaluate((nav) => { nav.scrollTop = 0; });

    if (mobile) await page.keyboard.press('Escape');
    await page.waitForTimeout(980);
    await last.evaluate((link) => {
      const heading = document.getElementById(link.dataset.heading);
      const buffer = document.querySelector('.row-buffer').getBoundingClientRect();
      window.scrollTo({ top: scrollY + heading.getBoundingClientRect().top - buffer.bottom - 20, behavior: 'instant' });
    });
    await last.and(active).waitFor({ state: 'attached' });
    if (mobile) await page.locator('.toc-fab').click();
    await page.waitForFunction(hasLastLinkInView);
  }
}

async function contrastAndPrint(page, chart) {
  const ratios = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const luminance = (variable) => {
      let hex = styles.getPropertyValue(variable).trim().slice(1);
      if (hex.length === 3) hex = [...hex].map((digit) => digit.repeat(2)).join('');
      return hex.match(/../g).map((channel) => parseInt(channel, 16) / 255)
        .map((channel) => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4)
        .reduce((value, channel, index) => value + channel * [.2126, .7152, .0722][index], 0);
    };
    const surfaces = ['--base', '--card', '--paper', '--recess', '--soft'].map(luminance);
    return ['--body', '--muted'].map((variable) => Math.min(...surfaces.map((bg) => (luminance(variable) + .05) / (bg + .05))));
  });
  assert.ok(ratios[0] >= 9.5 && ratios[1] >= 5.5, `Dark contrast: ${ratios}`);
  await open(page, chart.url);
  await page.locator('.prose [data-row-code="SA1"]').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const buffer = document.querySelector('.row-buffer').getBoundingClientRect();
    const active = document.querySelector('.toc [aria-current="location"]');
    return scrollY > 0 && Math.abs(header.bottom - buffer.top) <= 1 && Boolean(active);
  });
  await page.emulateMedia({ media: 'print' });
  const print = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const image = getComputedStyle(document.querySelector('img[data-diagram]'));
    const header = getComputedStyle(document.querySelector('.site-header'));
    return [root.colorScheme, root.backgroundColor, image.colorScheme, image.backgroundColor, header.display];
  });
  assert.deepEqual(print, ['light', 'rgb(255, 255, 255)', 'light', 'rgb(255, 255, 255)', 'none']);
  await page.emulateMedia({ media: 'screen' });
  return ratios;
}

async function diagramPixels(page, entries) {
  const pixels = [];
  const batchSize = 6;
  for (let offset = 0; offset < entries.length; offset += batchSize) {
    const batch = entries.slice(offset, offset + batchSize);
    const auditPath = '/__diagram-audit__?batch=' + offset;
    const auditUrl = $(auditPath);
    const rows = batch.map(({ name, type }) => `<section>
      <img data-source src="/images/cs/${name}">
      <img class="dark ${type}" src="/images/cs-themed/${name}">
    </section>`).join('');
    await page.route(auditUrl, (route) => route.fulfill({ contentType: 'text/html', body: `
      <!doctype html><meta charset="utf-8"><link rel="icon" href="/favicon.svg"><style>
        body{margin:0} section{display:flex}
        img{display:block;object-fit:contain;width:400px;height:210px;color-scheme:light;background:#fff}
        .dark{color-scheme:dark;background:#171a1f}.C{background:#ece8de}
      </style>${rows}` }), { times: 1 });
    await open(page, auditPath);
    for (const { name } of batch) {
      const source = await page.request.get($('/images/cs/' + name));
      const adapted = await page.request.get($('/images/cs-themed/' + name));
      assert.equal(source.status(), 200, name);
      assert.equal(adapted.status(), 200, name);
      assert.equal((await adapted.text()).replace(/\n<style>[\s\S]*?<\/style>/, ''), await source.text(), `Source geometry: ${name}`);
    }
    const original = await page.screenshot({ fullPage: true });
    await page.locator('[data-source]').evaluateAll((images) => Promise.all(images.map((image) => {
      image.src = image.src.replace('/images/cs/', '/images/cs-themed/');
      return image.decode();
    })));
    const adapted = await page.screenshot({ fullPage: true });
    const measured = await page.evaluate(async ({ original, adapted, batch }) => {
      async function pixels(png) {
        const bitmap = await createImageBitmap(await fetch('data:image/png;base64,' + png).then((response) => response.blob()));
        const ctx = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
        ctx.drawImage(bitmap, 0, 0);
        return ctx;
      }
      const [raw, themed] = await Promise.all([pixels(original), pixels(adapted)]);
      return batch.map(({ name, type }, i) => {
        const light = raw.getImageData(0, i * 210, 400, 210).data;
        const themable = themed.getImageData(0, i * 210, 400, 210).data;
        const dark = themed.getImageData(400, i * 210, 400, 210).data;
        let lightDiff = 0;
        let maxLightDelta = 0;
        let pureWhite = 0;
        let bright = 0;
        let visible = 0;
        for (let p = 0; p < dark.length; p += 4) {
          const delta = Math.max(...[0, 1, 2].map((channel) => Math.abs(light[p + channel] - themable[p + channel])));
          if (delta) lightDiff++;
          maxLightDelta = Math.max(maxLightDelta, delta);
          const luma = .2126 * dark[p] + .7152 * dark[p + 1] + .0722 * dark[p + 2];
          if (Math.min(dark[p], dark[p + 1], dark[p + 2]) >= 250) pureWhite++;
          if (luma > 185) bright++;
          if (type === 'A' ? luma >= 85 : luma <= 145) visible++;
        }
        return { name, type, lightDiff, maxLightDelta, pureWhite, bright: bright / (dark.length / 4), visible };
      });
    }, { original: original.toString('base64'), adapted: adapted.toString('base64'), batch });
    for (const result of measured) {
      // Chrome can quantize a handful of antialiased edges one channel value apart.
      assert.ok(result.lightDiff <= 400 && result.maxLightDelta <= 2, `Light pixels: ${JSON.stringify(result)}`);
      assert.equal(result.pureWhite, 0, `Dark white pixels: ${result.name}`);
      assert.ok(result.visible > 200 && (result.type === 'C' || result.bright < .12), JSON.stringify(result));
    }
    pixels.push(...measured);
  }
  return pixels;
}

async function sampleLabelContrast(page) {
  const diagrams = [
    'computer-networks/fig-1-2.svg', 'computer-networks/fig-3-1.svg',
    ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((id) => 'computer-systems/fig-3-' + id + '.svg'),
    ...[4, 5].flatMap((chapter) => [1, 2, 3, 4, 5, 6].map((id) => 'computer-systems/fig-' + chapter + '-' + id + '.svg')),
  ];
  return page.evaluate(async (diagrams) => {
    function luminance(data, index) {
      const linear = (byte) => {
        const channel = byte / 255;
        return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
      };
      return .2126 * linear(data[index]) + .7152 * linear(data[index + 1]) + .0722 * linear(data[index + 2]);
    }
    async function rasterize(svg, mask = false) {
      const markup = new XMLSerializer().serializeToString(svg);
      const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
      try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = new OffscreenCanvas(image.naturalWidth * 3, image.naturalHeight * 3);
        const ctx = canvas.getContext('2d');
        if (!mask) {
          ctx.fillStyle = '#171a1f';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    return Promise.all(diagrams.map(async (name) => {
      const markup = await fetch('/images/cs-themed/' + name).then((response) => response.text());
      const svg = new DOMParser().parseFromString(markup.replace('@media (prefers-color-scheme:dark)', '@media all'), 'image/svg+xml').documentElement;
      const background = svg.cloneNode(true);
      background.querySelectorAll('use, text').forEach((label) => label.remove());
      const mask = svg.cloneNode(true);
      mask.querySelectorAll('path, rect, line, circle, ellipse, polygon, polyline').forEach((shape) => {
        if (!shape.closest('defs')) shape.remove();
      });
      const [ink, paper, glyphs] = await Promise.all([rasterize(svg), rasterize(background), rasterize(mask, true)]);
      let core = 0;
      let readable = 0;
      for (let index = 0; index < ink.length; index += 4) {
        if (glyphs[index + 3] < 245) continue;
        const a = luminance(ink, index);
        const b = luminance(paper, index);
        core++;
        if ((Math.max(a, b) + .05) / (Math.min(a, b) + .05) >= 4.5) readable++;
      }
      return { name, samples: core, fraction: readable / core };
    }));
  }, diagrams);
}

async function activeCanvas() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 }, colorScheme: 'dark' });
  monitor(page);
  await page.addInitScript(() => {
    const arc = CanvasRenderingContext2D.prototype.arc;
    CanvasRenderingContext2D.prototype.arc = function (...args) {
      if (args[2] === 50) this.canvas.dataset.lensDrawn = 'true';
      return arc.apply(this, args);
    };
  });
  await open(page, '/');
  const row = page.locator('[data-dram-row]');
  const original = await row.innerText();
  await page.waitForFunction((original) => document.querySelector('[data-dram-row]').textContent !== original, original);
  await page.locator('canvas[role="img"]').hover();
  await page.locator('canvas[data-lens-drawn="true"]').waitFor();
  await page.close();
}

try {
  const response = await fetch($('/search-index.json'));
  assert.equal(response.status, 200);
  const entries = await response.json();
  assert.equal(entries.length, 28 + undergraduate.length);
  const mathEntries = entries.filter(({ topic }) => topic === '本科').sort((a, b) => a.bankCode.localeCompare(b.bankCode));
  assert.deepEqual(mathEntries.map(({ title, url, address, category }) => [title, url, address, category]),
    undergraduate.map(({ title, url, bank }) => [title, url, 'RK0·CHP1·' + bank, '数学']));
  const politicsEntries = entries.filter(({ category }) => category === '政治')
    .sort((a, b) => a.bankCode.localeCompare(b.bankCode));
  assert.deepEqual(politicsEntries.map(({ title, url, address, topic }) => [title, url, address, topic]),
    politics.map(({ title, url, bank }) => [title, url, `RK2·CHP0·${bank}`, '教学']));
  const chart = entries.find((entry) => entry.url === '/notes/cs-sys-memory/');
  assert.ok(chart);
  assert.equal((await fetch($('/favicon.svg'))).status, 200);

  let diagrams;
  for (const [width, height] of [[1440, 900], [1280, 800], [1080, 720], [375, 812], [390, 844], [430, 932]]) {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({ viewport: { width, height }, isMobile: width < 1024, hasTouch: width < 1024, colorScheme: theme, reducedMotion: 'reduce' });
      const page = await context.newPage();
      page.setDefaultTimeout(30000);
      monitor(page);
      await heroAndSearch(page, theme, entries);
      await categories(page, entries);
      const totals = { images: [], captions: 0, formulas: 0, csNotes: 0 };
      let originalFormulas = 0;
      for (const entry of entries) {
        const result = await note(page, entry);
        assert.deepEqual(result.failures, [], entry.url);
        assert.equal(result.errors + result.scrollbars, 0, entry.url);
        totals.csNotes += Number(result.images.length > 0);
        totals.images.push(...result.images);
        totals.captions += result.captions;
        totals.formulas += result.formulas;
        const chapter = undergraduate.find(({ url }) => url === entry.url);
        if (chapter) {
          assert.equal(result.formulas, chapter.formulas, entry.url);
          await checkMathRows(page, chapter);
        } else {
          originalFormulas += result.formulas;
        }
      }
      assert.deepEqual(totals.images.map(({ name }) => name).sort(), expectedDiagrams);
      assert.deepEqual([totals.csNotes, totals.images.length, totals.captions, originalFormulas], [17, 93, 36, 3411]);
      if (theme === 'dark') diagrams = totals.images;
      const contrast = theme === 'dark' ? await contrastAndPrint(page, chart) : undefined;
      console.log(JSON.stringify({ origin, width, theme, notes: entries.length, ...totals, images: totals.images.length, contrast }));
      await context.close();
    }
  }
  const nativeScrollbars = await chromium.launch({ ...chrome, ignoreDefaultArgs: ['--hide-scrollbars'] });
  try {
    for (const width of [1440, 390]) {
      for (const colorScheme of ['light', 'dark']) {
        const page = await nativeScrollbars.newPage({ viewport: { width, height: 740 }, colorScheme, reducedMotion: 'reduce' });
        monitor(page);
        await noteDirectories(page);
        await page.close();
      }
    }
  } finally {
    await nativeScrollbars.close();
  }
  const noJs = await browser.newPage({ javaScriptEnabled: false });
  monitor(noJs);
  for (const path of categoryRoutes) {
    // JavaScript-disabled context still renders the static Rank, Chip, and Bank links.
    assert.equal((await noJs.goto($(path)))?.status(), 200);
    await directoryState(noJs, path);
  }
  await noJs.locator('.dimm-core[href="/categories/cs/"]').click();
  await noJs.waitForURL($(categoryRoutes[3]));
  await noJs.locator('.chip-package[href="/categories/cs/computer-systems/"]').click();
  await noJs.waitForURL($(categoryRoutes[5]));
  await noJs.goto($(categoryRoutes[1]));
  await noJs.locator('.chip-package[href="' + undergraduateRoute + '"]').click();
  await noJs.waitForURL($(undergraduateRoute));
  assert.equal(await noJs.locator('.bank-tile').count(), 11);
  await noJs.close();
  await activeCanvas();

  const pixelsPage = await browser.newPage({ viewport: { width: 1200, height: 1700 } });
  monitor(pixelsPage);
  const pixels = await diagramPixels(pixelsPage, diagrams);
  const labels = await sampleLabelContrast(pixelsPage);
  for (const sample of labels) assert.ok(sample.samples > 200 && sample.fraction >= (/^computer-systems\/fig-[45]-/.test(sample.name) ? 1 : .9), JSON.stringify(sample));
  assert.deepEqual(problems, []);
  console.log(JSON.stringify({
    diagrams: pixels.length,
    A: pixels.filter(({ type }) => type === 'A').map(({ name }) => name),
    C: pixels.filter(({ type }) => type === 'C').map(({ name }) => name),
    lightPixelDifferences: pixels.reduce((total, { lightDiff }) => total + lightDiff, 0),
    maximumLightChannelDelta: Math.max(...pixels.map(({ maxLightDelta }) => maxLightDelta)),
    darkestVisiblePixelCount: Math.min(...pixels.map(({ visible }) => visible)),
    maximumBrightFraction: Math.max(...pixels.map(({ bright }) => bright)),
    representativeLabelContrast: labels,
    errors: problems.length,
  }));
} finally {
  await browser.close();
}
