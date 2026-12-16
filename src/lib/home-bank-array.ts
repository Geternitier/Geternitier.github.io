export const HOME_PAGE_SIZE = 7;

export const homeSorts = ['date', 'order'] as const;

export type HomeSort = (typeof homeSorts)[number];

export interface HomeBankRecord {
  address: string;
  title: string;
  rawTitle: string;
  rankName: string;
  rankEnglish: string;
  chipName: string;
  chipEnglish: string;
  date: string;
  words: number;
  workbenches: number;
  taxonomyIndex: number;
  rankCode: string;
  chipCode: string;
  url: string;
}

export interface HomeView {
  rank: string;
  chip: string;
  sort: HomeSort;
  query: string;
  page: number;
}

export interface HomeQueryResult {
  matches: HomeBankRecord[];
  visible: HomeBankRecord[];
  page: number;
  pages: number;
  pageSize: number;
  words: number;
  start: number;
}

const wordCount = new Intl.NumberFormat('en-US');
const separator = /[·./\s>›→—-]/g;

export function normalizeHomeQuery(value: string) {
  return value.normalize('NFKC').toLowerCase().replace(separator, '');
}

export function displayNoteTitle(title: string, chipName: string) {
  const prefix = `${chipName} · `;
  return title.startsWith(prefix) ? title.slice(prefix.length) : title;
}

export function initialHomeView(): HomeView {
  return { rank: '', chip: '', sort: 'date', query: '', page: 0 };
}

function haystack(bank: HomeBankRecord) {
  return normalizeHomeQuery([
    bank.address,
    bank.title,
    bank.rawTitle,
    bank.rankName,
    bank.rankEnglish,
    bank.chipName,
    bank.chipEnglish,
    bank.date,
  ].join('\n'));
}

export function queryHomeBanks(banks: readonly HomeBankRecord[], view: HomeView): HomeQueryResult {
  const scope = view.chip || view.rank;
  const tokens = view.query.trim().split(/\s+/).map(normalizeHomeQuery).filter(Boolean);
  const matches = banks.filter((bank) => {
    if (scope && !bank.address.startsWith(scope)) return false;
    const text = haystack(bank);
    return tokens.every((token) => text.includes(token));
  });
  const sorted = matches.toSorted((a, b) => {
    if (view.sort === 'date' && a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.taxonomyIndex - b.taxonomyIndex;
  });
  const pageSize = view.chip ? Math.max(sorted.length, 1) : HOME_PAGE_SIZE;
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(Math.max(0, view.page), pages - 1);
  const start = page * pageSize;
  return {
    matches: sorted,
    visible: sorted.slice(start, start + pageSize),
    page,
    pages,
    pageSize,
    words: sorted.reduce((sum, bank) => sum + bank.words, 0),
    start,
  };
}

export function selectHomeRank(view: HomeView, rank: string): HomeView {
  if (view.rank === rank && view.chip === '') return initialHomeView();
  return { rank, chip: '', sort: 'date', query: '', page: 0 };
}

export function selectHomeChip(chip: string, rank: string): HomeView {
  if (!chip) return initialHomeView();
  return { rank, chip, sort: 'order', query: '', page: 0 };
}

export function selectHomeSort(view: HomeView, sort: HomeSort): HomeView {
  return { ...view, sort, page: 0 };
}

export function formatHomeWords(words: number) {
  return `${wordCount.format(words)} 字`;
}

export function formatHomeStatus(result: Pick<HomeQueryResult, 'matches' | 'visible' | 'start' | 'words'>) {
  const matched = result.matches.length;
  const shown = result.visible.length;
  const range = matched > shown ? `${result.start + 1}–${result.start + shown} / ` : '';
  return `${range}${matched} 篇 · ${formatHomeWords(result.words)}`;
}

export function formatHomeAddress(address: string) {
  return address.split('·').join(' › ');
}

function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function plainClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function mountHomeBankArray(root: HTMLElement) {
  const banks = [...root.querySelectorAll<HTMLElement>('[data-home-bank]')].map((node) => ({
    address: node.dataset.address ?? '',
    title: node.dataset.title ?? '',
    rawTitle: node.dataset.rawTitle ?? '',
    rankName: node.dataset.rankName ?? '',
    rankEnglish: node.dataset.rankEnglish ?? '',
    chipName: node.dataset.chipName ?? '',
    chipEnglish: node.dataset.chipEnglish ?? '',
    date: node.dataset.date ?? '',
    words: Number(node.dataset.words ?? 0),
    workbenches: Number(node.dataset.workbenches ?? 0),
    taxonomyIndex: Number(node.dataset.taxonomyIndex ?? 0),
    rankCode: node.dataset.rankCode ?? '',
    chipCode: node.dataset.chipCode ?? '',
    url: node.querySelector('a')?.getAttribute('href') ?? '',
    node,
  }));
  const nodes = new Map(banks.map((bank) => [bank.address, bank.node]));
  const list = root.querySelector<HTMLElement>('[data-home-rows]')!;
  const input = root.querySelector<HTMLInputElement>('[data-query]')!;
  const clearButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-clear]')];
  const status = root.querySelector<HTMLOutputElement>('[data-status]')!;
  const pageLabel = root.querySelector<HTMLElement>('[data-page-label]')!;
  const prev = root.querySelector<HTMLButtonElement>('[data-page="-1"]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-page="1"]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  const scope = root.querySelector<HTMLElement>('[data-scope]')!;
  const scopeLabel = root.querySelector<HTMLElement>('[data-scope-label]')!;
  const scopeLink = root.querySelector<HTMLAnchorElement>('[data-scope-link]')!;
  const fold = root.querySelector<HTMLButtonElement>('[data-fold]')!;
  const desk = root.querySelector<HTMLElement>('[data-desk]')!;
  const topics = root.querySelector<HTMLElement>('[data-topics]')!;
  const header = document.querySelector<HTMLElement>('.site-header');
  const notes = document.getElementById('recent-notes');
  let view = initialHomeView();
  let folded = false;
  let preview = '';
  let painted = false;
  let published = '';

  function publish(address: string) {
    const text = formatHomeAddress(address);
    if (text === published) return;
    published = text;
    if (text) document.documentElement.dataset.homeAddress = text;
    else delete document.documentElement.dataset.homeAddress;
    window.dispatchEvent(new Event('homeaddress'));
  }

  function lockedAddress() {
    return view.chip || view.rank;
  }

  function revealTools() {
    const tools = root.querySelector<HTMLElement>('[data-tools]');
    if (!tools || !header) return;
    const top = tools.getBoundingClientRect().top;
    if (top >= header.offsetHeight) return;
    const destination = window.scrollY + top - header.offsetHeight - 8;
    window.scrollTo({ top: Math.max(0, destination), behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  function revealRank() {
    if (!view.rank || topics.scrollWidth <= topics.clientWidth + 1) return;
    const item = topics.querySelector<HTMLElement>(`[data-rank="${CSS.escape(view.rank)}"]`);
    if (!item) return;
    topics.scrollTo({
      left: Math.max(0, item.offsetLeft - (topics.clientWidth - item.offsetWidth) / 2),
      behavior: reducedMotion() ? 'auto' : 'smooth',
    });
  }

  function paint(reveal = false) {
    const result = queryHomeBanks(banks, view);
    view = { ...view, page: result.page };
    const visible = new Set(result.visible.map((bank) => bank.address));
    if (input.value !== view.query) input.value = view.query;
    for (const button of clearButtons) button.hidden = view.query.length === 0;
    for (const bank of result.visible) {
      const node = nodes.get(bank.address)!;
      node.hidden = false;
      list.append(node);
    }
    for (const [address, node] of nodes) node.hidden = !visible.has(address);
    list.hidden = result.visible.length === 0;
    empty.hidden = result.visible.length > 0;
    status.textContent = formatHomeStatus(result);
    pageLabel.textContent = `${result.page + 1} / ${result.pages}`;
    prev.disabled = result.page === 0;
    next.disabled = result.page >= result.pages - 1;
    const scopeAddress = lockedAddress();
    for (const rank of root.querySelectorAll<HTMLElement>('.home-rank')) {
      rank.setAttribute('aria-pressed', String(rank.dataset.rank === view.rank && view.rank !== ''));
    }
    for (const topic of root.querySelectorAll<HTMLElement>('.home-topic')) {
      const chip = topic.dataset.chip ?? '';
      const selected = chip !== '' && chip === view.chip;
      const all = chip === '' && !view.rank && !view.chip;
      topic.setAttribute('aria-pressed', String(selected || all));
      topic.classList.toggle('is-inrank', chip !== '' && !view.chip && !preview && topic.dataset.rank === view.rank);
    }
    if (view.chip) {
      const topic = root.querySelector<HTMLAnchorElement>(`.home-topic[data-chip="${CSS.escape(view.chip)}"]`);
      scope.hidden = false;
      scopeLabel.textContent = formatHomeAddress(view.chip);
      scopeLink.href = topic?.href ?? '/categories/';
      scopeLink.textContent = topic?.querySelector('strong')?.textContent || '进入专题';
    } else {
      scope.hidden = true;
    }
    fold.setAttribute('aria-expanded', String(!folded));
    fold.setAttribute('aria-label', folded ? '展开专题目录' : '收起专题目录');
    desk.classList.toggle('is-folded', folded);
    for (const button of root.querySelectorAll<HTMLButtonElement>('[data-sort]')) {
      button.setAttribute('aria-pressed', String(button.dataset.sort === view.sort));
    }
    syncSignal(preview || scopeAddress);
    publish(preview || scopeAddress);
    if (painted && !reducedMotion()) {
      for (const bank of result.visible) {
        nodes.get(bank.address)?.animate(
          [{ transform: 'translateY(3px)', opacity: 0.65 }, { transform: 'none', opacity: 1 }],
          { duration: 165, easing: 'ease-out' },
        );
      }
    }
    painted = true;
    if (reveal) revealTools();
  }

  function syncSignal(address: string) {
    const chip = address.includes('·') ? address.split('·').slice(0, 2).join('·') : '';
    for (const rank of root.querySelectorAll<HTMLElement>('.home-rank')) {
      rank.classList.toggle('is-signal', Boolean(address) && address.startsWith(rank.dataset.rank ?? '\0'));
    }
    for (const wire of root.querySelectorAll<HTMLElement>('[data-wire]')) {
      wire.classList.toggle('is-on', Boolean(address) && address.startsWith(wire.dataset.wire ?? '\0'));
    }
    for (const topic of root.querySelectorAll<HTMLElement>('.home-topic[data-chip]')) {
      const topicChip = topic.dataset.chip ?? '';
      topic.classList.toggle('is-signal', Boolean(chip) && (topicChip === chip || address.startsWith(`${topicChip}·`) || address === topicChip));
    }
  }

  function apply(next: HomeView, reveal = false) {
    view = next;
    preview = '';
    paint(reveal);
  }

  root.addEventListener('click', (event) => {
    const mouse = event as MouseEvent;
    const origin = (mouse.target as Element | null)?.closest?.('a, button');
    if (!origin || !root.contains(origin)) return;
    if (origin.matches('a.home-rank')) {
      if (!plainClick(mouse)) return;
      mouse.preventDefault();
      const rank = (origin as HTMLElement).dataset.rank ?? '';
      apply(selectHomeRank(view, rank), true);
      revealRank();
      return;
    }
    if (origin.matches('a.home-topic')) {
      if (!plainClick(mouse)) return;
      mouse.preventDefault();
      const topic = origin as HTMLElement;
      apply(selectHomeChip(topic.dataset.chip ?? '', topic.dataset.rank ?? ''), true);
      return;
    }
    if (origin.matches('[data-all]')) apply(initialHomeView(), true);
    if (origin.matches('[data-sort]')) {
      const sort = (origin as HTMLElement).dataset.sort;
      if (sort === 'date' || sort === 'order') apply(selectHomeSort(view, sort), true);
    }
    if (origin.matches('[data-clear]')) apply({ ...view, query: '', page: 0 });
    if (origin.matches('[data-page]')) apply({ ...view, page: view.page + Number((origin as HTMLElement).dataset.page) }, true);
    if (origin.matches('[data-fold]')) {
      folded = !folded;
      paint();
    }
  });

  root.addEventListener('keydown', (event) => {
    const key = event as KeyboardEvent;
    if (key.key !== ' ' || key.repeat) return;
    const link = (key.target as Element | null)?.closest?.('a.home-rank, a.home-topic');
    if (!link || !root.contains(link)) return;
    key.preventDefault();
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
  });

  input.addEventListener('input', () => {
    if (input.value === view.query) return;
    apply({ ...view, query: input.value, page: 0 });
  });

  list.addEventListener('pointerover', (event) => {
    const pointer = event as PointerEvent;
    if (pointer.pointerType && pointer.pointerType !== 'mouse') return;
    const row = (pointer.target as Element | null)?.closest?.<HTMLElement>('[data-home-bank]');
    if (!row || row.hidden) return;
    preview = row.dataset.address ?? '';
    syncSignal(preview);
    publish(preview);
  });
  list.addEventListener('pointerout', (event) => {
    const pointer = event as PointerEvent;
    const row = (pointer.target as Element | null)?.closest?.('[data-home-bank]');
    if (!row) return;
    const next = (pointer.relatedTarget as Element | null)?.closest?.('[data-home-bank]');
    if (next === row) return;
    const active = document.activeElement?.closest?.('[data-home-bank]');
    preview = active instanceof HTMLElement ? active.dataset.address ?? '' : '';
    syncSignal(preview || lockedAddress());
    publish(preview || lockedAddress());
  });
  list.addEventListener('focusin', (event) => {
    const row = (event.target as Element | null)?.closest?.<HTMLElement>('[data-home-bank]');
    if (!row) return;
    preview = row.dataset.address ?? '';
    syncSignal(preview);
    publish(preview);
  });
  list.addEventListener('focusout', (event) => {
    const next = (event as FocusEvent).relatedTarget as Element | null;
    if (next?.closest?.('[data-home-bank]') === (event.target as Element | null)?.closest?.('[data-home-bank]')) return;
    preview = '';
    syncSignal(lockedAddress());
    publish(lockedAddress());
  });

  document.addEventListener('keydown', (event) => {
    const key = event as KeyboardEvent;
    const dialog = document.querySelector('#note-search');
    if (dialog instanceof HTMLDialogElement && dialog.open) return;
    if (key.isComposing || key.key === 'Process') return;
    const target = key.target;
    const typing = target instanceof HTMLElement && (
      target.isContentEditable || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT'
    );
    if (key.key === '/' && !key.metaKey && !key.ctrlKey && !key.altKey) {
      if (typing) return;
      key.preventDefault();
      input.focus();
      return;
    }
    if (key.key !== 'Escape') return;
    if (view.query) {
      key.preventDefault();
      apply({ ...view, query: '', page: 0 });
      return;
    }
    if (document.activeElement === input) {
      input.blur();
      return;
    }
    if (view.rank || view.chip) {
      key.preventDefault();
      apply(initialHomeView(), true);
    }
  });

  function syncGlass() {
    if (!header || !notes) return;
    header.classList.toggle('is-glassed', notes.getBoundingClientRect().top <= header.offsetHeight + 8);
  }
  syncGlass();
  document.addEventListener('scroll', syncGlass, { passive: true });
  window.addEventListener('resize', syncGlass);

  paint();
  root.classList.add('is-ready');
}
