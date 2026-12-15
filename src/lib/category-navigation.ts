import { site } from '@/site.config';
import { bankCapacity, dieColumns, directoryPage, formatWordCount, type DirectoryBank, type DirectoryChip, type DirectoryRank } from '@/utils/category-directory';

const normalize = (text: string) => text.normalize('NFKC').toLowerCase();

function markCurrent(link: HTMLAnchorElement, current: boolean) {
  if (current) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
}

function mountDirectory() {
  const source = document.querySelector('#directory-data');
  if (!source?.textContent) return;

  const ranks = JSON.parse(source.textContent) as DirectoryRank[];
  let activePath = location.pathname;
  const initial = directoryPage(ranks, activePath);
  if (!initial?.rank || !initial.chip) return;
  let activeRank = initial.rank;
  let activeChip = initial.chip;

  const rankGrid = document.querySelector<HTMLElement>('[data-rank-grid]')!;
  const rankLinks = [...rankGrid.querySelectorAll<HTMLAnchorElement>('.dimm-core')];
  const chipGrid = document.querySelector<HTMLElement>('[data-chip-grid]')!;
  const chipTrace = document.querySelector('.chip-trace b')!;
  const panel = document.querySelector<HTMLElement>('[data-directory]')!;
  const bankTitle = panel.querySelector('h3 .dram-code')!;
  const bankName = panel.querySelector('[data-bank-name]')!;
  const capacity = panel.querySelector('.bank-capacity')!;
  const bankGrid = panel.querySelector<HTMLElement>('[data-bank-grid]')!;
  const search = panel.querySelector<HTMLInputElement>('input[type="search"]')!;
  const buttons = [...panel.querySelectorAll<HTMLButtonElement>('[data-sort]')];
  const status = panel.querySelector<HTMLElement>('[data-directory-status]')!;
  const empty = panel.querySelector<HTMLElement>('[data-directory-empty]')!;
  const bus = document.querySelector<HTMLElement>('.address-bus')!;
  const busLink = bus.querySelector('a')!;
  const busSeparator = bus.querySelector('span')!;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const chipTemplate = chipGrid.firstElementChild!.cloneNode(true) as HTMLAnchorElement;
  const bankTemplate = bankGrid.firstElementChild!.cloneNode(true) as HTMLLIElement;
  let bankRows = [...bankGrid.children] as HTMLLIElement[];
  let sort = 'chapter';
  let descending = false;
  let heldHeight = 0;
  let nextEntry = Date.now();
  let activeEntry: number | undefined;
  const scrollPositions = new Map<number, { top: number; left: number }>();

  function makeChip(rank: DirectoryRank, chip: DirectoryChip) {
    const link = chipTemplate.cloneNode(true) as HTMLAnchorElement;
    const count = chip.banks.length;
    link.href = chip.url;
    link.querySelector<HTMLElement>('.chip-address')!.dataset.code = chip.chipCode;
    link.querySelector<HTMLElement>('.chip-capacity')!.dataset.count = count + ' 篇';
    link.querySelector('.chip-address span')!.textContent = `${rank.rankCode} · ${chip.chipCode}`;
    link.querySelector('.chip-capacity span')!.textContent = bankCapacity(count);
    link.querySelector('h3')!.textContent = chip.name;
    const english = link.querySelector<HTMLElement>('.chip-english')!;
    english.textContent = chip.english ?? '';
    english.hidden = !chip.english;

    const die = link.querySelector<HTMLElement>('.mini-die')!;
    const cell = die.firstElementChild!;
    die.style.setProperty('--die-columns', String(dieColumns(count)));
    die.replaceChildren(...Array.from({ length: Math.max(6, count) }, (_, index) => {
      const dot = cell.cloneNode(false) as HTMLElement;
      dot.classList.toggle('filled', index < count);
      return dot;
    }));
    return link;
  }

  function makeBank(bank: DirectoryBank) {
    const row = bankTemplate.cloneNode(true) as HTMLLIElement;
    row.querySelector('a')!.href = bank.url;
    row.querySelector('.dram-code')!.textContent = bank.bankCode;
    row.querySelector('.bank-stat')!.textContent = formatWordCount(bank.words);
    row.querySelector('h4')!.textContent = bank.title;
    return row;
  }

  function sortBanks() {
    const rows = bankRows.map((element, index) => ({ element, index, bank: activeChip.banks[index] }));
    rows.sort((a, b) => {
      const delta = sort === 'updated' ? a.bank.updated - b.bank.updated
        : sort === 'words' ? a.bank.words - b.bank.words : a.index - b.index;
      return (descending ? -delta : delta) || a.index - b.index;
    });
    bankGrid.replaceChildren(...rows.map(({ element }) => element));
  }

  function filterBanks() {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    bankRows.forEach((element, index) => {
      const text = normalize(activeChip.banks[index].terms);
      const match = terms.every((term) => text.includes(term));
      element.hidden = !match;
      if (match) count++;
    });
    bankGrid.hidden = count === 0;
    empty.hidden = count > 0;
    status.textContent = count > 0 ? count + ' 篇笔记' : '';
  }

  function revealSelection(grid: HTMLElement) {
    const selected = grid.querySelector<HTMLElement>('.is-selected')!;
    const left = selected.offsetLeft;
    const right = left + selected.offsetWidth;
    if (left < grid.scrollLeft) grid.scrollLeft = left;
    else if (right > grid.scrollLeft + grid.clientWidth) grid.scrollLeft = right - grid.clientWidth;
  }

  function fade(element: HTMLElement) {
    if (!reducedMotion.matches) element.animate([{ opacity: .82 }, { opacity: 1 }], { duration: 130, easing: 'ease-out' });
  }

  function holdScrollSpace(top: number) {
    document.body.style.removeProperty('min-height');
    const height = Math.ceil(top) + document.documentElement.clientHeight;
    heldHeight = height > document.documentElement.scrollHeight ? height : 0;
    if (heldHeight) document.body.style.minHeight = `${heldHeight}px`;
  }

  function render(path: string) {
    const next = directoryPage(ranks, path);
    if (path === activePath || !next?.rank || !next.chip) return;
    activePath = path;

    for (const link of rankLinks) {
      const selected = link.pathname === next.rank.url;
      const card = link.parentElement!;
      card.classList.toggle('is-selected', selected);
      card.querySelector<HTMLElement>('.dimm-trace')!.hidden = !selected;
      markCurrent(link, selected && next.rankCurrent);
    }
    if (next.rank !== activeRank) {
      activeRank = next.rank;
      chipGrid.replaceChildren(...activeRank.chips.map((chip) => makeChip(activeRank, chip)));
      revealSelection(rankGrid);
      fade(chipGrid);
    }
    for (const link of chipGrid.querySelectorAll<HTMLAnchorElement>('a')) {
      const selected = link.pathname === next.chip.url;
      link.classList.toggle('is-selected', selected);
      link.querySelector('b')!.hidden = !selected;
      markCurrent(link, selected && next.chipCurrent);
    }
    revealSelection(chipGrid);
    if (next.chip !== activeChip) {
      activeChip = next.chip;
      chipTrace.textContent = `CS# → ${activeChip.chipCode}`;
      bankTitle.textContent = activeChip.chipCode;
      bankName.textContent = activeChip.name;
      capacity.textContent = bankCapacity(activeChip.banks.length);
      bankRows = activeChip.banks.map(makeBank);
      sortBanks();
      fade(bankGrid);
    }
    search.value = '';
    filterBanks();

    const focused = document.activeElement;
    const busHadFocus = focused instanceof HTMLAnchorElement && focused !== busLink && bus.contains(focused);
    const segments = next.bus.map(({ label, href }, index) => {
      const link = busLink.cloneNode(false) as HTMLAnchorElement;
      link.href = href;
      link.title = link.textContent = label;
      markCurrent(link, index === next.bus.length - 1);
      return link;
    });
    while (bus.lastElementChild !== busLink) bus.lastElementChild!.remove();
    bus.append(...segments.flatMap((link) => [busSeparator.cloneNode(true), link]));
    if (busHadFocus) {
      (segments.find((link) => link.href === focused.href) ?? segments.at(-1))?.focus({ preventScroll: true });
    }
    document.title = next.title + ' · ' + site.name;
    if (canonical) canonical.href = new URL(path, canonical.href).href;
    if (descriptionMeta) descriptionMeta.content = next.seoDescription;
  }

  search.addEventListener('input', filterBanks);
  for (const button of buttons) button.addEventListener('click', () => {
    const next = button.dataset.sort!;
    descending = next === sort && matchMedia('(max-width: 1023px)').matches ? !descending : next === 'updated';
    button.toggleAttribute('data-desc', descending);
    sort = next;
    buttons.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
    sortBanks();
  });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (!link || !link.hasAttribute('href') || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    if (!rankGrid.contains(link) && !chipGrid.contains(link) && !bus.contains(link) && !link.closest('#bus-sheet')) return;
    if (link.origin !== location.origin || !directoryPage(ranks, link.pathname)?.chip) return;

    event.preventDefault();
    if (link.href === location.href) return;
    const { scrollX: left, scrollY: top } = window;
    if (activeEntry === undefined) {
      activeEntry = nextEntry++;
      history.replaceState({ ...history.state, categoryEntry: activeEntry }, '');
    }
    scrollPositions.set(activeEntry, { left, top });
    activeEntry = nextEntry++;
    history.pushState({ categoryEntry: activeEntry }, '', link.href);
    scrollPositions.set(activeEntry, { left, top });
    render(link.pathname);
    holdScrollSpace(top);
    window.scrollTo({ left, top, behavior: 'instant' });
  });

  window.addEventListener('popstate', (event) => {
    const entry = event.state?.categoryEntry as number | undefined;
    activeEntry = entry;
    if (location.pathname === activePath) return;
    const offset = entry === undefined ? undefined : scrollPositions.get(entry);
    const top = offset?.top ?? scrollY;
    render(location.pathname);
    holdScrollSpace(top);
    if (offset) {
      // Native history restoration can run after popstate, while the new panel is shorter.
      requestAnimationFrame(() => {
        if (activeEntry !== entry || (scrollY === offset.top && scrollX === offset.left)) return;
        holdScrollSpace(offset.top);
        window.scrollTo({ ...offset, behavior: 'instant' });
      });
    }
  });
  window.addEventListener('scroll', () => {
    if (activeEntry !== undefined) scrollPositions.set(activeEntry, { left: scrollX, top: scrollY });
    if (!heldHeight) return;
    const height = Math.ceil(scrollY) + document.documentElement.clientHeight;
    if (height >= heldHeight) return;
    heldHeight = scrollY > 0 ? height : 0;
    document.body.style.minHeight = heldHeight ? `${heldHeight}px` : '';
  }, { passive: true });
  revealSelection(rankGrid);
  revealSelection(chipGrid);
  panel.querySelector<HTMLElement>('[data-directory-control]')!.hidden = false;
}

mountDirectory();
