import { locate, type ReadingState } from './reading-state';
import { createTocView } from './toc-view';

const reading = document.querySelector<HTMLElement>('[data-reading]')!;
const prose = reading.querySelector<HTMLElement>('[data-prose]')!;
const toc = reading.querySelector<HTMLDetailsElement>('.toc');
const hit = document.querySelector<HTMLElement>('[data-row-hit]');
const buffer = document.querySelector<HTMLElement>('[data-row-buffer]')!;
const openRow = buffer.querySelector<HTMLElement>('[data-open-row]')!;
const rowTitle = buffer.querySelector<HTMLElement>('[data-row-title]')!;
const percentage = buffer.querySelector<HTMLOutputElement>('[data-reading-percent]')!;
const progress = buffer.querySelector<HTMLProgressElement>('progress')!;
const links = [...reading.querySelectorAll<HTMLAnchorElement>('[data-heading]')];
const headings = links.map((link) => document.getElementById(link.dataset.heading!)!);
const depths = links.map((link) => Number(link.dataset.depth));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let state: ReadingState = { phase: 'PREAMBLE', index: -1 };
let tops: number[] = [];
let offset = 0, start = 0, end = 0, limit = 0;
let dirty = true, scheduled = false;
const compact = matchMedia('(max-width: 1023px)');
const header = document.querySelector<HTMLElement>('.site-header')!;
let previousY = 0;

function syncHeader() {
  const y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
  if (!compact.matches || y < header.offsetHeight || y < previousY - 3) {
    document.body.classList.remove('header-folded');
  } else if (y > previousY + 3 && !document.querySelector('dialog[open]')) {
    document.body.classList.add('header-folded');
  }
  if (Math.abs(y - previousY) > 3) previousY = y;
}
header.addEventListener('focusin', () => document.body.classList.remove('header-folded'));

const view = toc && createTocView(toc, links, compact);
let jump: { index: number; from: number; start: number; duration: number } | undefined;
let landed: number | undefined;
const destination = (index: number) => Math.max(0, Math.min(limit, tops[index] - offset - 22));

function measure() {
  offset = compact.matches ? header.offsetHeight + buffer.offsetHeight : buffer.getBoundingClientRect().bottom;
  tops = headings.map((heading) => heading.getBoundingClientRect().top + scrollY);
  start = prose.getBoundingClientRect().top + scrollY - offset;
  end = prose.getBoundingClientRect().bottom + scrollY - innerHeight;
  limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  dirty = false;
}

function updateReading(explicit = false) {
  if (dirty) measure();
  if (jump) {
    const { from, index, duration, start } = jump;
    const t = duration ? Math.min(1, (performance.now() - start) / duration) : 1;
    const top = destination(index);
    window.scrollTo({ top: top + (from - top) * (1 - t) ** 3, behavior: 'instant' });
    if (t < 1) scheduleReadingUpdate();
    else {
      landed = index;
      jump = undefined;
    }
  }
  if (landed !== undefined && Math.abs(scrollY - destination(landed)) > 2) landed = undefined;
  syncHeader();
  const target = jump?.index ?? landed;
  const line = scrollY + offset + 33;
  const next = locate({ tops, depths, line, y: scrollY, end, limit,
    atBottom: state.phase === 'BOTTOM_REACHED', target });
  if (state.index !== next.index || explicit) {
    const link = links[next.index];
    openRow.textContent = link?.dataset.rowAddress ?? '—';
    rowTitle.textContent = link?.querySelector('[data-heading-title]')?.textContent ?? '';
    if (hit) hit.hidden = !link;
    view?.select(next.index, explicit);
  }
  state = next;
  if (buffer.dataset.phase !== state.phase) buffer.dataset.phase = state.phase;
  const bottom = state.phase === 'BOTTOM_REACHED';
  view?.progress(tops, target === undefined ? line : tops[target] + 11, end + innerHeight, bottom);
  const position = bottom ? 100 : Math.round(100 * Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start))));
  if (progress.value !== position) {
    progress.value = position;
    percentage.value = position + '%';
  }
}

function scheduleReadingUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    updateReading();
  });
}

function invalidate() {
  dirty = true;
  scheduleReadingUpdate();
}

function navigate(index: number, smooth: boolean) {
  measure();
  landed = undefined;
  const distance = Math.abs(destination(index) - scrollY);
  const duration = smooth && !reduced.matches && distance > 2 ? Math.min(490, 190 + distance / 20) : 0;
  jump = { index, from: scrollY, start: performance.now(), duration };
  updateReading(true);
}

function interrupt(event: Event) {
  if (!jump && landed === undefined) return;
  if ((event.target as Element)?.closest?.('.toc, dialog, .row-trigger, .toc-fab')) return;
  if (!jump && event.type === 'pointerdown' && (event as PointerEvent).clientX < document.documentElement.clientWidth) return;
  jump = undefined;
  landed = undefined;
  scheduleReadingUpdate();
}

for (const event of ['wheel', 'touchstart', 'pointerdown']) {
  window.addEventListener(event, interrupt, { passive: true });
}
window.addEventListener('keydown', (event) => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) interrupt(event);
});

function hashIndex() {
  try {
    const slug = decodeURIComponent(location.hash.slice(1));
    return headings.findIndex((heading) => heading.id === slug);
  } catch { return -1; }
}

function restoreHash() {
  const index = hashIndex();
  if (index >= 0) navigate(index, false);
  else {
    jump = undefined;
    landed = undefined;
    invalidate();
  }
}

for (const [index, link] of links.entries()) {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    link.closest('dialog')?.close();
    if (hashIndex() !== index) history.pushState(null, '', link.hash);
    navigate(index, true);
    if (!event.detail) {
      headings[index].tabIndex = -1;
      headings[index].focus({ preventScroll: true });
    }
  });
}

window.addEventListener('scroll', scheduleReadingUpdate, { passive: true });
window.addEventListener('resize', () => { view?.refresh(); invalidate(); });
window.addEventListener('hashchange', restoreHash);
window.addEventListener('popstate', restoreHash);
window.addEventListener('pageshow', (event) => {
  view?.refresh(true);
  if (event.persisted) {
    jump = undefined;
    invalidate();
  } else if (location.hash && !jump) restoreHash();
});
const layout = new ResizeObserver(invalidate);
layout.observe(reading);
layout.observe(prose);
prose.addEventListener('load', invalidate, true);
prose.addEventListener('toggle', invalidate, true);
document.fonts.ready.then(() => {
  view?.refresh(true);
  invalidate();
});

for (const pre of prose.querySelectorAll<HTMLPreElement>('pre')) {
  if (pre.closest('[data-workbench]')) continue;
  const code = pre.querySelector('code');
  if (!code) continue;
  const shell = document.createElement('div');
  shell.className = 'code-shell';
  const toolbar = document.createElement('div');
  toolbar.className = 'code-toolbar';
  const language = document.createElement('span');
  const name = pre.dataset.language ?? code.className.match(/\blanguage-([\w-]+)/)?.[1] ?? 'TEXT';
  language.textContent = 'DATA BUS · ' + name.toUpperCase();
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'READ / COPY';
  const status = document.createElement('span');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  let timer: number | undefined;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent ?? '');
      button.textContent = 'COPIED';
      status.textContent = '代码已复制';
    } catch {
      button.textContent = 'COPY FAILED';
      status.textContent = '复制失败';
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { button.textContent = 'READ / COPY'; }, 2200);
  });
  toolbar.append(language, button, status);
  pre.before(shell);
  shell.append(toolbar, pre);
}

const sidePanel = reading.querySelector<HTMLElement>('[data-aside-notes]')!;
const footnotes = prose.querySelector<HTMLElement>('[data-footnotes]');
const sidenotes = [...prose.querySelectorAll<HTMLElement>('[data-sidenote-origin]')].flatMap((origin) => {
  const details = origin.querySelector<HTMLDetailsElement>('[data-sidenote]');
  const jump = origin.querySelector<HTMLAnchorElement>('.sidenote-jump');
  const back = origin.querySelector<HTMLAnchorElement>('.sidenote-return');
  return details && jump && back ? [{ origin, details, jump, back }] : [];
});

if (footnotes) {
  const list = document.createElement('ol');
  list.className = 'aside-footnotes';
  for (const [index, note] of [...footnotes.querySelectorAll<HTMLElement>(':scope > ol > li[id]')].entries()) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(note.id);
    link.textContent = '脚注 ' + (index + 1);
    li.append(link);
    list.append(li);
  }
  sidePanel.append(list);
}

if (footnotes || sidenotes.length) {
  sidePanel.hidden = false;
  const mobileLinks = document.createElement('ul');
  mobileLinks.className = 'aside-footnotes';
  for (const { details } of sidenotes) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(details.id);
    link.textContent = details.querySelector('summary')?.textContent ?? '边注';
    link.addEventListener('click', () => { details.open = true; });
    item.append(link);
    mobileLinks.append(item);
  }
  if (sidenotes.length) sidePanel.append(mobileLinks);

  const desktop = window.matchMedia('(min-width: 1081px)');
  const syncSidenotes = () => {
    mobileLinks.hidden = desktop.matches;
    for (const { origin, details, jump, back } of sidenotes) {
      jump.hidden = back.hidden = !desktop.matches;
      details.open = desktop.matches;
      (desktop.matches ? sidePanel : origin).append(details);
    }
  };
  syncSidenotes();
  desktop.addEventListener('change', syncSidenotes);
}

if (hashIndex() >= 0) restoreHash();
else updateReading();

// Fade only the edges where content is actually out of view.
const tracks = prose.querySelectorAll<HTMLElement>('.table-scroll, .katex-display, pre');
function updateEdges(track: HTMLElement) {
  track.toggleAttribute('data-left', track.scrollLeft > 1);
  track.toggleAttribute('data-right', track.scrollWidth - track.clientWidth - track.scrollLeft > 1);
}
const edges = new ResizeObserver((entries) => {
  for (const { target } of entries) updateEdges(target as HTMLElement);
});
for (const track of tracks) {
  edges.observe(track);
  track.addEventListener('scroll', () => updateEdges(track), { passive: true });
}
document.fonts.ready.then(() => tracks.forEach(updateEdges));
