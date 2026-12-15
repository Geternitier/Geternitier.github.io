import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4321').origin;
const entries = await (await fetch(origin + '/search-index.json')).json();
assert.equal(entries.length, 33);
const chrome = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
const browser = await chromium.launch(chrome);
const errors = [];

function monitor(page) {
  page.on('pageerror', (err) => errors.push([page.url(), err.message]));
  page.on('response', (res) => { if (res.status() >= 400) errors.push([res.url(), res.status()]); });
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push([page.url(), msg.text()]); });
  page.on('requestfailed', (req) => errors.push([req.url(), req.failure()?.errorText]));
}

async function audit(theme) {
  const check = (ok, msg) => { if (!ok) throw Error(location.pathname + ' ' + innerWidth + ' ' + msg); };
  const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await document.fonts.ready;
  await frame();
  const mobile = innerWidth < 1024;
  const nav = document.querySelector('.toc nav');
  const links = [...nav.querySelectorAll('a')];
  const sheet = document.querySelector('#toc-sheet');
  const headings = [...document.querySelectorAll('[data-prose] :is(h2,h3,h4):not(#footnote-label)')];
  const prose = document.querySelector('[data-prose]');
  const phase = () => document.querySelector('[data-row-buffer]').dataset.phase;
  const address = () => document.querySelector('[data-open-row]').textContent;
  const current = () => nav.querySelectorAll('[aria-current="location"]');
  const toggles = [...nav.querySelectorAll('.toc-toggle')];
  check(document.documentElement.dataset.theme === theme, 'theme');
  check(!/Quick\s*Seek|同名锚点/i.test(document.body.textContent), 'prototype UI');
  check(phase() === 'PREAMBLE' && !current().length && address() === '—' && document.querySelector('[data-row-hit]').hidden, 'preamble');
  check(links.length === headings.length && links.length === new Set(headings.map((h) => h.id)).size, 'heading count');
  check(!prose.innerText.includes('**') && !prose.querySelector('.katex-error'), 'prose');
  check(document.documentElement.scrollWidth <= innerWidth, 'horizontal overflow');
  const stats = { sa: 0, wl: 0, col: 0, direct: 0, leaves: 0, branches: 0, bare: 0,
    formulas: prose.querySelectorAll('.katex').length, diagrams: 0, wraps: 0, boldWraps: 0, orphans: 0, boldOrphans: 0 };
  let sa = -1, wl = -1, col = 0, chapter = -1, section = -1;
  const pad = (n) => String(n).padStart(2, '0');
  for (const [i, h] of headings.entries()) {
    const a = links[i];
    const depth = +h.tagName[1];
    if (depth === 2) { sa++; wl = -1; chapter = i; section = -1; col = 0; stats.sa++; }
    if (depth === 3) { wl++; section = i; col = 0; stats.wl++; }
    let expected = 'SA' + sa + (wl >= 0 ? '·WL' + pad(wl) : '');
    if (depth === 4) { expected += '·C' + pad(col++); stats.col++; if (wl < 0) stats.direct++; }
    const parent = depth === 2 ? -1 : depth === 3 || wl < 0 ? chapter : section;
    const hasChildren = +headings[i + 1]?.tagName[1] > depth;
    if (!hasChildren && depth === 2) stats.leaves++;
    if (hasChildren && depth === 3) stats.branches++;
    check(h.id && document.getElementById(h.id) === h && a.dataset.heading === h.id
      && decodeURIComponent(a.hash.slice(1)) === h.id && a.dataset.rowAddress === expected
      && Number(a.dataset.parent ?? -1) === parent && Number(a.dataset.depth) === depth
      && (h.dataset.rowCode ?? h.dataset.colCode) === expected.split('·').at(-1)
      && a.querySelector('[data-heading-title]').textContent === h.textContent
      && Boolean(a.nextElementSibling) === hasChildren, 'tree ' + expected);
    if (hasChildren) check(document.getElementById(a.nextElementSibling.getAttribute('aria-controls')) === a.parentElement.nextElementSibling, 'controls');
  }
  if (!stats.col) {
    stats.bare++;
    check(!nav.querySelector('.toc-columns, .toc-dot, [data-depth="3"] + button'), 'empty branch');
  }
  if (mobile) document.querySelector('.toc-fab').click();
  const height = sheet.offsetHeight;
  for (const button of toggles) {
    if (button.getAttribute('aria-expanded') === 'false') button.click();
    if (mobile) check(sheet.open && height === sheet.offsetHeight, 'sheet toggle');
  }
  check(nav.clientWidth === nav.offsetWidth && getComputedStyle(nav).scrollbarWidth === 'none'
    && nav.scrollWidth === nav.clientWidth, 'scrollbar');
  if (mobile) {
    check([...links, ...toggles].every((e) => e.offsetWidth >= 44 && e.offsetHeight >= 44), 'touch size');
    sheet.querySelector('[data-sheet-close]').click();
    document.querySelector('.bus-trigger').click();
    check(document.querySelector('#bus-sheet').open, 'bus');
    document.querySelector('#bus-sheet [data-sheet-close]').click();
  } else {
    check(nav.clientWidth === 208 && document.querySelector('.reading-main').clientWidth === 720, 'grid');
    for (const bold of [false, true]) {
      if (bold) for (const a of links) a.style.fontWeight = '650';
      for (const a of links) {
        const label = a.querySelector('[data-heading-title]');
        if (label.offsetHeight <= 21) continue;
        const range = document.createRange();
        const lines = new Map();
        let offset = 0;
        for (const ch of label.textContent) {
          range.setStart(label.firstChild, offset);
          offset += ch.length;
          range.setEnd(label.firstChild, offset);
          if (!ch.trim()) continue;
          const top = Math.round(range.getBoundingClientRect().top);
          lines.set(top, (lines.get(top) ?? '') + ch);
        }
        if (lines.size > 1) {
          if (a.dataset.depth === '4') stats[bold ? 'boldWraps' : 'wraps']++;
          if ([...[...lines.values()].at(-1)].length === 1) stats[bold ? 'boldOrphans' : 'orphans']++;
        }
      }
    }
    for (const a of links) a.style.removeProperty('font-weight');
  }
  for (const img of prose.querySelectorAll('img[data-diagram]')) {
    await img.decode();
    img.click();
    const viewer = document.querySelector('#diagram-viewer');
    const picture = viewer.querySelector('img');
    await picture.decode();
    let base;
    for (const factor of [1, 2, 4]) {
      const button = viewer.querySelector('[data-zoom="' + factor + '"]');
      button.click();
      base ??= parseFloat(picture.style.width);
      check(viewer.open && picture.src === img.currentSrc && button.getAttribute('aria-pressed') === 'true'
        && Math.abs(parseFloat(picture.style.width) - base * factor) < 1, 'zoom');
    }
    viewer.close();
    stats.diagrams++;
  }
  for (const top of [scrollY + prose.getBoundingClientRect().bottom - innerHeight, document.documentElement.scrollHeight]) {
    scrollTo({ top, behavior: 'instant' });
    await frame();
    check(phase() === 'BOTTOM_REACHED' && current().length === 1 && current()[0] === links.at(-1)
      && address() === links.at(-1).dataset.rowAddress && document.querySelector('progress').value === 100, 'bottom ' + phase() + ' ' + address());
  }
  return stats;
}

async function matrix(width, height, colorScheme) {
  const page = await browser.newPage({ viewport: { width, height }, isMobile: width < 1024,
    hasTouch: width < 1024, colorScheme, reducedMotion: 'reduce' });
  monitor(page);
  const totals = {};
  for (const { url } of entries) {
    assert.equal((await page.goto(origin + url)).status(), 200);
    const result = await page.evaluate(audit, colorScheme);
    for (const [key, n] of Object.entries(result)) totals[key] = (totals[key] ?? 0) + n;
  }
  console.log(JSON.stringify({ width, height, colorScheme, ...totals }));
  assert.deepEqual([totals.sa, totals.wl, totals.col, totals.direct, totals.leaves, totals.branches,
    totals.bare, totals.formulas, totals.diagrams, totals.orphans, totals.boldOrphans],
  [108, 276, 202, 2, 21, 71, 16, 6150, 60, 0, 0]);
  await interactions(page);
  await page.close();
}

async function interactions(page) {
  const mobile = page.viewportSize().width < 1024;
  const open = async (slug) => {
    await page.goto(origin + '/notes/' + slug + '/');
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
  };
  const show = async () => {
    if (mobile) await page.locator('.toc-fab').tap();
  };
  const locator = (address) => page.locator(`.toc [data-row-address="${address}"]`);
  const current = async (actual, proxy = actual) => {
    assert.equal(await page.locator('[data-open-row]').textContent(), actual);
    assert.deepEqual(await page.locator('.toc [aria-current]').evaluateAll((links) =>
      links.map((link) => link.dataset.rowAddress)), [proxy]);
  };
  const toggle = async (address) => {
    const button = locator(address).locator('..').locator('button');
    if (mobile) await button.tap();
    else await button.click();
    await page.waitForTimeout(210);
    if (mobile) assert.ok(await page.locator('#toc-sheet:modal').count());
  };

  await open('politics-xi-jinping-thought');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const jumps = await page.evaluate(async () => {
    const nav = document.querySelector('.toc nav');
    const buffer = document.querySelector('[data-open-row]');
    let errors = 0, frames = 0, expected;
    const writes = [];
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.target === buffer) writes.push(buffer.textContent);
        if (r.attributeName === 'aria-expanded' && r.target.getAttribute('aria-expanded') === 'true'
          && !expected.startsWith(r.target.previousElementSibling.dataset.rowAddress + '·')) errors++;
      }
    });
    observer.observe(buffer, { childList: true });
    observer.observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-expanded'] });
    for (const [suffix, wl] of [['-3', '04'], ['', '00'], ['-2', '03'], ['-1', '02']]) {
      const id = '为什么' + suffix;
      const target = document.getElementById(id);
      expected = 'SA1·WL' + wl + '·C00';
      const link = nav.querySelector('[data-heading="' + id + '"]');
      writes.length = 0;
      link.click();
      const start = performance.now();
      do {
        if (buffer.textContent !== expected || nav.querySelectorAll('[aria-current]').length !== 1
          || !link.hasAttribute('aria-current')) errors++;
        await new Promise(requestAnimationFrame);
        frames++;
      } while (performance.now() - start < 560);
      if (writes.length !== 1 || writes[0] !== expected || decodeURIComponent(location.hash.slice(1)) !== id
        || Math.abs(target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop)) > 2) errors++;
    }
    observer.disconnect();
    return { errors, frames };
  });
  assert.equal(jumps.errors, 0, JSON.stringify(jumps));
  assert.ok(jumps.frames > 4);
  if (page.viewportSize().width === 1440) {
    const label = locator('SA3·WL04').locator('[data-heading-title]');
    assert.ok((await label.boundingBox()).height <= 41);
  }
  await show();
  const id = 'SA1·WL02·C00';
  await current(id);
  await toggle('SA1·WL02');
  await current(id, 'SA1·WL02');
  await toggle('SA1');
  await current(id, 'SA1');
  await toggle('SA1');
  await current(id, 'SA1·WL02');
  await toggle('SA1·WL02');
  await current(id);
  await toggle('SA1·WL03');
  if (mobile) await page.keyboard.press('Escape');
  await page.evaluate(() => document.querySelector('[data-heading="为什么"]').click());
  await page.waitForTimeout(560);
  await current('SA1·WL00·C00');
  assert.equal(await locator('SA1·WL03').locator('..').locator('button').getAttribute('aria-expanded'), 'true');
  await page.goBack();
  await page.waitForTimeout(100);
  await current(id);
  await page.goForward();
  await page.waitForTimeout(100);
  await current('SA1·WL00·C00');

  for (const kind of ['wheel', 'touchstart', 'keydown']) {
    await page.evaluate((kind) => {
      document.querySelector('[data-row-address="SA3"]').click();
      window.dispatchEvent(kind === 'keydown' ? new KeyboardEvent(kind, { key: 'PageUp' }) : new Event(kind));
    }, kind);
    await page.waitForTimeout(100);
    assert.notEqual(await page.locator('[data-open-row]').textContent(), 'SA3');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await show();
  await page.evaluate(async () => {
    const nav = document.querySelector('.toc nav');
    for (const btn of nav.querySelectorAll('button[aria-expanded=false]')) btn.click();
    const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (nav.scrollHeight <= nav.clientHeight) throw Error('expected overflow');
    for (const [position, top, bottom] of [[0, false, true], [0.5, true, true], [1, true, false]]) {
      nav.scrollTop = (nav.scrollHeight - nav.clientHeight) * position;
      await frame();
      if (nav.hasAttribute('data-fade-top') !== top || nav.hasAttribute('data-fade-bottom') !== bottom
        || getComputedStyle(nav).maskImage === 'none') throw Error('edge fade ' + position);
    }
    const last = [...nav.querySelectorAll('a')].at(-1);
    last.focus({ preventScroll: true });
    nav.scrollTop -= 8;
    await frame();
    if (nav.hasAttribute('data-fade-bottom')) throw Error('focus masked');
    last.blur();
    const button = nav.querySelector('[data-heading="为什么-1"]').parentElement.closest('.toc-group').previousElementSibling.querySelector('button');
    nav.scrollTop = button.getBoundingClientRect().top - nav.getBoundingClientRect().top + nav.scrollTop - 140;
    const before = button.getBoundingClientRect().top;
    button.click();
    await frame();
    if (Math.abs(button.getBoundingClientRect().top - before) > 1) throw Error('button shifted');
    const group = document.getElementById(button.getAttribute('aria-controls'));
    if (!group.hidden || !group.inert || document.activeElement && group.contains(document.activeElement)) throw Error('keyboard trap');
  });
  if (mobile) await page.keyboard.press('Escape');
  await open('cs-net-data-link-layer');
  await page.evaluate(() => document.querySelector('[data-row-address="SA4·C00"]').click());
  await current('SA4·C00');
  await page.evaluate(() => { location.hash = document.querySelector('[data-row-address="SA4·C01"]').hash; });
  await page.waitForFunction(() => document.querySelector('[data-open-row]').textContent === 'SA4·C01');
  await current('SA4·C01');
  await open('cs-net-overview');
  await page.evaluate(() => [...document.querySelectorAll('.toc a')].at(-2).click());
  await current('SA2·WL00');
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForFunction(() => document.querySelector('[data-row-buffer]').dataset.phase === 'BOTTOM_REACHED');
  await current('SA2·WL01');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForFunction(() => document.querySelector('[data-row-buffer]').dataset.phase === 'PREAMBLE');
  console.log('Jump lock & interaction checks', page.viewportSize(), jumps);
}

try {
  for (const [width, height] of [[1440, 900], [1280, 800], [1080, 720], [390, 844], [375, 812]]) {
    await Promise.all(['light', 'dark'].map((theme) => matrix(width, height, theme)));
  }
  const noJs = await browser.newPage({ javaScriptEnabled: false });
  await noJs.goto(origin + '/notes/politics-xi-jinping-thought/');
  assert.equal(await noJs.locator('.toc a:visible').count(), 48);
  assert.equal(await noJs.locator('.toc button:visible').count(), 0);
  await noJs.close();
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  monitor(page);
  for (const width of [1024, 1081, 1259, 1260]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(origin + '/notes/politics-xi-jinping-thought/#' + encodeURIComponent('为什么-1'));
    await page.waitForFunction(() => document.querySelector('[data-open-row]').textContent === 'SA1·WL02·C00');
    const col = page.locator('.toc-column');
    const box = await col.boundingBox();
    assert.equal(box.width, width > 1080 && width < 1260 ? 188 : 208);
    await page.evaluate(() => scrollBy({ top: 450, behavior: 'instant' }));
    assert.ok(Math.abs((await col.boundingBox()).y - box.y) < 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  }
  // A tall viewport puts the penultimate heading inside the bottom override zone.
  await page.setViewportSize({ width: 1440, height: 1400 });
  await page.goto(origin + '/notes/cs-net-overview/');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.locator('.toc a').nth(-2).click();
  await page.waitForTimeout(100);
  assert.ok(await page.evaluate(() => document.querySelector('[data-prose]').getBoundingClientRect().bottom < innerHeight));
  assert.equal(await page.locator('[data-open-row]').textContent(), 'SA2·WL00');
  await page.mouse.move(500, 500);
  await page.mouse.wheel(0, 5);
  await page.waitForFunction(() => document.querySelector('[data-row-buffer]').dataset.phase === 'BOTTOM_REACHED');
  assert.equal(await page.locator('[data-open-row]').textContent(), 'SA2·WL01');
  await page.close();
  assert.deepEqual(errors, []);
  console.log('No-JS, sticky boundaries, deep links and error monitoring passed');
} finally {
  await browser.close();
}
