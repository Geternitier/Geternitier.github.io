import { fitsTrunk, pathTo, visibleCurrent } from './reading-state';

export function createTocView(toc: HTMLDetailsElement, links: HTMLAnchorElement[], compact: MediaQueryList) {
  const column = toc.parentElement!;
  const nav = toc.querySelector('nav')!;
  const tree = nav.querySelector('ul')!;
  const sheet = document.querySelector<HTMLDialogElement>('#toc-sheet')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const parents = links.map((link) => Number(link.dataset.parent ?? -1));
  const depths = links.map((link) => Number(link.dataset.depth));
  const branches = links.flatMap((link, index) => {
    const button = link.nextElementSibling as HTMLButtonElement | null;
    if (!button) return [];
    const group = document.getElementById(button.getAttribute('aria-controls')!)!;
    const trunk = depths[index] === 2 && !!group.querySelector('[data-depth="3"]');
    button.hidden = false;
    return [{ index, button, group, trunk }];
  });
  const overrides = new Map<number, boolean>();
  let fits: boolean | undefined;
  let active = -1, current = -1;
  let path: number[] = [];
  let pauseUntil = 0, animation = 0;
  let previousWidth = 0, previousBudget = 0;

  function measure(force = false) {
    const width = tree.getBoundingClientRect().width;
    if (!width) return;
    const style = getComputedStyle(nav);
    const budget = parseFloat(style.maxHeight);
    if (!force && previousWidth === width && previousBudget === budget) return;
    previousWidth = width;
    previousBudget = budget;
    // Natural sizes are independent of current, overrides and partially animated rows.
    const copy = tree.cloneNode(true) as HTMLElement;
    copy.inert = true;
    copy.classList.add('toc-measure');
    copy.style.width = width + 'px';
    for (const el of copy.querySelectorAll('[id], [aria-current]')) {
      el.removeAttribute('id');
      el.removeAttribute('aria-current');
    }
    for (const group of copy.querySelectorAll<HTMLElement>('.toc-group')) {
      group.hidden = false;
      group.removeAttribute('data-closed');
    }
    nav.append(copy);
    const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    if (compact.matches) nav.style.height = Math.min(budget, copy.offsetHeight + padding) + 'px';
    else nav.style.removeProperty('height');
    copy.classList.add('trunk-only');
    fits = fitsTrunk(copy.offsetHeight + padding, budget, fits);
    copy.remove();
  }

  function edges() {
    const focused = document.activeElement;
    const focus = focused && nav.contains(focused) ? focused.getBoundingClientRect() : null;
    const box = nav.getBoundingClientRect();
    const fade = compact.matches ? 16 : 12;
    nav.toggleAttribute('data-fade-top', nav.scrollTop > 1 && (!focus || focus.top >= box.top + fade));
    nav.toggleAttribute('data-fade-bottom', nav.scrollHeight - nav.clientHeight - nav.scrollTop > 1
      && (!focus || focus.bottom <= box.bottom - fade));
  }

  function reveal(center = false) {
    if (current < 0) {
      if (center) nav.scrollTop = 0;
      return;
    }
    if (!center && performance.now() < pauseUntil) return;
    const box = nav.getBoundingClientRect();
    const row = links[current].getBoundingClientRect();
    const inset = compact.matches ? 16 : 12;
    if (center) {
      let delta = row.top + row.height / 2 - box.top - box.height / 2;
      const parent = links[parents[current]]?.getBoundingClientRect();
      if (parent && row.bottom - parent.top + 2 * inset <= box.height) {
        delta = Math.min(delta, parent.top - box.top - inset);
      }
      nav.scrollTop += delta;
    } else if (row.top < box.top + inset) nav.scrollTop += row.top - box.top - inset;
    else if (row.bottom > box.bottom - inset) nav.scrollTop += row.bottom - box.bottom + inset;
  }

  function automatic({ index, trunk }: typeof branches[number]) {
    if (path.includes(index)) return true;
    return trunk && (fits === true || (active < 0 && index === 0));
  }

  function render(manual?: HTMLButtonElement, instant = false, center = false) {
    const visible = toc.open && nav.clientWidth > 0;
    const open = new Set(branches.filter((b) => overrides.get(b.index) ?? automatic(b)).map((b) => b.index));
    const next = visibleCurrent(path, (i) => open.has(i));
    const anchor = manual ?? links[path.find((i) => depths[i] === 3) ?? next];
    const before = visible && anchor?.offsetHeight ? anchor.getBoundingClientRect().top : undefined;
    const changed = branches.filter(({ index, button }) =>
      (button.getAttribute('aria-expanded') === 'true') !== open.has(index));
    const chapters = changed.some(({ index }) => depths[index] === 2);
    const animate = visible && !instant && !reduced.matches && changed.length > 0;
    cancelAnimationFrame(animation);
    if (current !== next) links[current]?.removeAttribute('aria-current');
    for (const { index, group, button } of branches) {
      links[index].classList.toggle('on-path', path.includes(index));
      const expand = open.has(index);
      const changing = button.getAttribute('aria-expanded') !== String(expand);
      const transition = changing && animate && (!chapters || depths[index] === 2);
      group.classList.toggle('animate', transition);
      if (!changing) {
        group.hidden = !expand;
        continue;
      }
      if (!expand && group.contains(document.activeElement)) button.focus({ preventScroll: true });
      button.setAttribute('aria-expanded', String(expand));
      group.inert = !expand;
      if (expand) {
        group.hidden = false;
        if (transition) void group.offsetHeight;
      }
      group.toggleAttribute('data-closed', !expand);
      if (!transition) group.hidden = !expand;
    }
    current = next;
    if (current >= 0 && !links[current].hasAttribute('aria-current')) links[current].setAttribute('aria-current', 'location');
    if (!visible) return;

    // Keep the initiating button or the arriving WL still while preceding rows resize.
    const until = performance.now() + (animate ? 180 : 0);
    function compensate() {
      if (before !== undefined && anchor.offsetHeight && (manual || performance.now() >= pauseUntil)) {
        nav.scrollTop += anchor.getBoundingClientRect().top - before;
      }
      if (performance.now() < until) animation = requestAnimationFrame(compensate);
      else {
        for (const { group } of branches) {
          group.classList.remove('animate');
          if (group.inert) group.hidden = true;
        }
        if (!manual) reveal(center);
      }
      edges();
    }
    compensate();
  }

  for (const branch of branches) {
    branch.button.addEventListener('click', () => {
      const expand = branch.group.inert;
      if (expand === automatic(branch)) overrides.delete(branch.index);
      else overrides.set(branch.index, expand);
      render(branch.button);
    });
  }

  function refresh(force = false) {
    measure(force);
    render(undefined, true);
  }
  function move() {
    (compact.matches ? sheet : column).append(toc);
    column.hidden = compact.matches;
    toc.open = true;
    nav.style.removeProperty('height');
    refresh(true);
  }
  move();
  new ResizeObserver(() => {
    if (tree.clientWidth && Math.abs(tree.getBoundingClientRect().width - previousWidth) > .5) refresh();
  }).observe(tree);
  compact.addEventListener('change', move);
  toc.addEventListener('toggle', () => { if (toc.open) refresh(true); });
  sheet.addEventListener('sheetopen', () => {
    measure(true);
    pauseUntil = 0;
    render(undefined, true, true);
  });
  nav.addEventListener('scroll', edges, { passive: true });
  nav.addEventListener('focusin', edges);
  nav.addEventListener('focusout', () => requestAnimationFrame(edges));
  for (const event of ['wheel', 'touchmove']) {
    nav.addEventListener(event, () => { pauseUntil = performance.now() + 950; }, { passive: true });
  }

  return {
    refresh,
    select(index: number, explicit: boolean) {
      if (index === active && !explicit) return;
      active = index;
      path = pathTo(index, parents);
      if (explicit) {
        for (const parent of path.slice(0, -1)) if (overrides.get(parent) === false) overrides.delete(parent);
        pauseUntil = 0;
      }
      render();
    },
    progress(tops: number[], line: number, end: number, bottom: boolean) {
      for (const index of path) {
        if (depths[index] === 4) continue;
        let next = index + 1;
        while (depths[next] > depths[index]) next++;
        const span = Math.max(1, (tops[next] ?? end) - tops[index]);
        const fraction = bottom ? 1 : Math.max(0, Math.min(1, (line - tops[index]) / span));
        links[index].parentElement!.parentElement!.style.setProperty('--read', String(fraction));
      }
    },
  };
}
