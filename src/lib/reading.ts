const prose = document.querySelector<HTMLElement>('[data-prose]')!;
const toc = document.querySelector<HTMLDetailsElement>('.toc');
const headingLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-heading]')];
const headings = headingLinks.flatMap((link) => {
  const heading = document.getElementById(link.dataset.heading ?? '');
  return heading ? [{ heading, link }] : [];
});

function updateToc() {
  if (!headings.length) return;
  const threshold = Math.min(window.innerHeight * 0.27, 172);
  let current = headings[0];
  for (const section of headings) {
    if (section.heading.getBoundingClientRect().top > threshold) break;
    current = section;
  }
  for (const { link } of headings) {
    if (link === current.link) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

if (toc) {
  const tablet = window.matchMedia('(min-width: 961px)');
  const syncToc = () => { toc.open = tablet.matches; };
  syncToc();
  tablet.addEventListener('change', syncToc);

  const observer = new IntersectionObserver(updateToc, { rootMargin: '0px 0px -70% 0px' });
  headings.forEach(({ heading }) => observer.observe(heading));
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      updateToc();
      scheduled = false;
    });
  }, { passive: true });
  updateToc();
}

for (const pre of prose.querySelectorAll<HTMLPreElement>('pre')) {
  const code = pre.querySelector('code');
  if (!code) continue;
  const shell = document.createElement('div');
  shell.className = 'code-shell';
  const toolbar = document.createElement('div');
  toolbar.className = 'code-toolbar';
  const language = document.createElement('span');
  language.textContent = pre.dataset.language ?? code.className.match(/\blanguage-([\w-]+)/)?.[1] ?? '代码';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '复制';
  const status = document.createElement('span');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  let timer: number | undefined;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent ?? '');
      button.textContent = '已复制';
      status.textContent = '代码已复制到剪贴板。';
    } catch {
      button.textContent = '复制失败';
      status.textContent = '无法写入剪贴板，请手动选择并复制代码。';
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { button.textContent = '复制'; }, 2200);
  });
  toolbar.append(language, button, status);
  pre.before(shell);
  shell.append(toolbar, pre);
}

for (const table of prose.querySelectorAll('table')) {
  const wrapper = document.createElement('div');
  wrapper.className = 'table-scroll';
  table.before(wrapper);
  wrapper.append(table);
}

const sidePanel = document.querySelector<HTMLElement>('[data-aside-notes]');
const sidenotes = [...prose.querySelectorAll<HTMLElement>('[data-sidenote-origin]')].flatMap((origin) => {
  const details = origin.querySelector<HTMLDetailsElement>('[data-sidenote]');
  const jump = origin.querySelector<HTMLAnchorElement>('.sidenote-jump');
  const back = origin.querySelector<HTMLAnchorElement>('.sidenote-return');
  return details && jump && back ? [{ origin, details, jump, back }] : [];
});

if (sidePanel && sidenotes.length) {
  const desktop = window.matchMedia('(min-width: 1240px)');
  const syncSidenotes = () => {
    sidePanel.hidden = !desktop.matches;
    for (const { origin, details, jump, back } of sidenotes) {
      jump.hidden = back.hidden = !desktop.matches;
      details.open = desktop.matches;
      (desktop.matches ? sidePanel : origin).append(details);
    }
  };
  syncSidenotes();
  desktop.addEventListener('change', syncSidenotes);
}
