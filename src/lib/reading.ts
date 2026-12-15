const reading = document.querySelector<HTMLElement>('[data-reading]')!;
const prose = reading.querySelector<HTMLElement>('[data-prose]')!;
const toc = reading.querySelector<HTMLDetailsElement>('.toc');
const tocList = toc?.querySelector('nav');
const buffer = document.querySelector<HTMLElement>('[data-row-buffer]')!;
const openRow = buffer.querySelector<HTMLElement>('[data-open-row]')!;
const rowTitle = buffer.querySelector<HTMLElement>('[data-row-title]')!;
const percentage = buffer.querySelector<HTMLOutputElement>('[data-reading-percent]')!;
const progress = buffer.querySelector<HTMLProgressElement>('progress')!;
const headings = [...reading.querySelectorAll<HTMLAnchorElement>('[data-heading]')].flatMap((link) => {
  const heading = document.getElementById(link.dataset.heading ?? '');
  if (!heading) return [];
  const address = link.dataset.rowAddress ?? '';
  return [{ heading, link, address, title: link.querySelector('[data-heading-title]')?.textContent ?? '' }];
});

let active: (typeof headings)[number] | undefined;
let scheduled = false;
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

function revealActiveTocLink() {
  if (!toc?.open || !tocList || !active) return;
  const viewport = tocList.getBoundingClientRect();
  const link = active.link.getBoundingClientRect();
  if (link.top < viewport.top) {
    tocList.scrollTop += link.top - viewport.top;
  } else if (link.bottom > viewport.bottom) {
    tocList.scrollTop += link.bottom - viewport.bottom;
  }
}

function updateReading() {
  syncHeader();
  // Anchor offsets stay stable across the header transition and native hash jumps.
  const bufferBottom = compact.matches ? header.offsetHeight + buffer.offsetHeight : buffer.getBoundingClientRect().bottom;
  const threshold = bufferBottom + 33;
  let current = headings[0];
  for (const row of headings) {
    if (row.heading.getBoundingClientRect().top > threshold) break;
    current = row;
  }
  if (current && current !== active) {
    active?.link.removeAttribute('aria-current');
    current.link.setAttribute('aria-current', 'location');
    openRow.textContent = current.address;
    rowTitle.textContent = current.title;
    active = current;
    revealActiveTocLink();
  }

  const start = reading.getBoundingClientRect().top + window.scrollY - bufferBottom;
  const end = prose.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
  const position = Math.round(100 * Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, end - start))));
  if (progress.value !== position) {
    progress.value = position;
    percentage.value = position + '%';
  }
}

function scheduleReadingUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    updateReading();
    scheduled = false;
  });
}

if (toc) {
  const column = toc.parentElement!;
  const sheet = document.getElementById('toc-sheet')!;
  const syncToc = () => {
    (compact.matches ? sheet : column).append(toc);
    column.hidden = compact.matches;
    toc.open = true;
    revealActiveTocLink();
    scheduleReadingUpdate();
  };
  syncToc();
  compact.addEventListener('change', syncToc);
  toc.addEventListener('toggle', () => {
    revealActiveTocLink();
    scheduleReadingUpdate();
  });

  const observer = new IntersectionObserver(scheduleReadingUpdate);
  headings.forEach(({ heading }) => observer.observe(heading));
}

window.addEventListener('scroll', scheduleReadingUpdate, { passive: true });
window.addEventListener('resize', scheduleReadingUpdate);
window.addEventListener('pageshow', scheduleReadingUpdate);
new ResizeObserver(scheduleReadingUpdate).observe(reading);

for (const pre of prose.querySelectorAll<HTMLPreElement>('pre')) {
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

updateReading();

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
