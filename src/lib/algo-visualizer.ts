const NS = 'http://www.w3.org/2000/svg';
let markerSerial = 0;

interface Bin {
  v: string | number;
  left: Bin | null;
  right: Bin | null;
  color?: 'R' | 'B';
  bf?: number;
  w?: number;
}

interface Placed<T> { node: T; x: number; y: number }

function frame(svg: SVGSVGElement, width: number, height: number) {
  const viewW = Math.max(width, 280);
  const viewH = Math.max(height, 150);
  svg.setAttribute('viewBox', `0 0 ${viewW} ${viewH}`);
  if (viewW === width && viewH === height) return;
  const group = el('g', { transform: `translate(${(viewW - width) / 2} ${(viewH - height) / 2})` });
  while (svg.firstChild) group.appendChild(svg.firstChild);
  svg.append(group);
}

function el(name: string, attrs: Record<string, string | number | undefined> = {}, text?: string) {
  const node = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attrs)) if (value != null) node.setAttribute(key, String(value));
  if (text != null) node.textContent = text;
  return node;
}

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function numbers(value: unknown): number[] | null {
  return Array.isArray(value) && value.every((item) => typeof item === 'number' && Number.isFinite(item)) ? value : null;
}

function labels(value: unknown): Array<string | number | null> | null {
  if (!Array.isArray(value)) return null;
  if (!value.every((item) => item == null || typeof item === 'number' || typeof item === 'string')) return null;
  return value;
}

function edgesOf(value: unknown): number[][] | null {
  if (!Array.isArray(value)) return null;
  const edges: number[][] = [];
  for (const edge of value) {
    if (!Array.isArray(edge) || edge.length < 2 || edge.length > 3) return null;
    if (!edge.every((item) => typeof item === 'number' && Number.isFinite(item))) return null;
    edges.push(edge);
  }
  return edges;
}

function fromLevel(level: Array<string | number | null>): Bin | null {
  if (!level.length || level[0] == null) return null;
  const nodes = level.map((value) => value == null ? null : { v: value, left: null, right: null } as Bin);
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (!node) continue;
    const left = i * 2 + 1;
    if (left < nodes.length) node.left = nodes[left];
    if (left + 1 < nodes.length) node.right = nodes[left + 1];
  }
  return nodes[0];
}

function fromPreIn(pre: Array<string | number>, inn: Array<string | number>): Bin | null {
  const build = (ps: number, pe: number, is: number, ie: number): Bin | null => {
    if (ps > pe) return null;
    const value = pre[ps];
    let mid = is;
    while (mid <= ie && inn[mid] !== value) mid += 1;
    if (mid > ie) return null;
    const leftCount = mid - is;
    return {
      v: value,
      left: build(ps + 1, ps + leftCount, is, mid - 1),
      right: build(ps + leftCount + 1, pe, mid + 1, ie),
    };
  };
  return build(0, pre.length - 1, 0, inn.length - 1);
}

function fromGeneral(value: unknown): Bin | null {
  const node = record(value);
  if (!node || (typeof node.v !== 'string' && typeof node.v !== 'number')) return null;
  const kids = Array.isArray(node.children) ? node.children.map(fromGeneral) : [];
  if (kids.some((kid) => !kid)) return null;
  const linked = kids as Bin[];
  for (let i = 0; i + 1 < linked.length; i++) linked[i].right = linked[i + 1];
  return { v: node.v, left: linked[0] ?? null, right: null };
}

function huffmanTree(freq: Record<string, unknown>): Bin | null {
  const names = Object.keys(freq);
  if (!names.length || names.some((name) => typeof freq[name] !== 'number')) return null;
  let serial = 0;
  const forest: Array<Bin & { w: number; id: number }> = names.map((name) => ({ v: `${name}:${freq[name]}`, w: freq[name] as number, id: serial++, left: null, right: null }));
  while (forest.length > 1) {
    forest.sort((a, b) => a.w - b.w || a.id - b.id);
    const left = forest.shift()!;
    const right = forest.shift()!;
    forest.push({ v: left.w + right.w, w: left.w + right.w, id: serial++, left, right });
  }
  return forest[0] ?? null;
}

function bstTree(ops: unknown): Bin | null {
  if (!Array.isArray(ops)) return null;
  let root: Bin | null = null;
  const insert = (node: Bin | null, value: number): Bin => {
    if (!node) return { v: value, left: null, right: null };
    if (value < (node.v as number)) node.left = insert(node.left, value);
    else if (value > (node.v as number)) node.right = insert(node.right, value);
    return node;
  };
  const remove = (node: Bin | null, value: number): Bin | null => {
    if (!node) return null;
    if (value < (node.v as number)) node.left = remove(node.left, value);
    else if (value > (node.v as number)) node.right = remove(node.right, value);
    else if (!node.left) return node.right;
    else if (!node.right) return node.left;
    else {
      let successor = node.right;
      while (successor.left) successor = successor.left;
      node.v = successor.v;
      node.right = remove(node.right, successor.v as number);
    }
    return node;
  };
  for (const step of ops) {
    if (!Array.isArray(step) || typeof step[1] !== 'number') return null;
    if (step[0] === 'ins') root = insert(root, step[1]);
    else if (step[0] === 'del') root = remove(root, step[1]);
  }
  return root;
}

function avlTree(keys: number[]): Bin | null {
  let root: (Bin & { h: number }) | null = null;
  const height = (node: { h: number } | null) => node ? node.h : 0;
  const pull = (node: Bin & { h: number }) => { node.h = Math.max(height(node.left as { h: number } | null), height(node.right as { h: number } | null)) + 1; return node; };
  const rotL = (node: Bin & { h: number }) => {
    const right = node.right as Bin & { h: number };
    node.right = right.left;
    right.left = pull(node);
    return pull(right);
  };
  const rotR = (node: Bin & { h: number }) => {
    const left = node.left as Bin & { h: number };
    node.left = left.right;
    left.right = pull(node);
    return pull(left);
  };
  const balance = (node: Bin & { h: number }) => {
    pull(node);
    const tilt = height(node.left as { h: number } | null) - height(node.right as { h: number } | null);
    if (tilt > 1) {
      if (height((node.left as Bin & { h: number }).left as { h: number } | null) - height((node.left as Bin & { h: number }).right as { h: number } | null) < 0) node.left = rotL(node.left as Bin & { h: number });
      return rotR(node);
    }
    if (tilt < -1) {
      if (height((node.right as Bin & { h: number }).left as { h: number } | null) - height((node.right as Bin & { h: number }).right as { h: number } | null) > 0) node.right = rotR(node.right as Bin & { h: number });
      return rotL(node);
    }
    return node;
  };
  const insert = (node: (Bin & { h: number }) | null, value: number): Bin & { h: number } => {
    if (!node) return { v: value, left: null, right: null, h: 1 };
    if (value < (node.v as number)) node.left = insert(node.left as (Bin & { h: number }) | null, value);
    else if (value > (node.v as number)) node.right = insert(node.right as (Bin & { h: number }) | null, value);
    return balance(node);
  };
  for (const key of keys) root = insert(root, key);
  const mark = (node: (Bin & { h: number }) | null): Bin | null => {
    if (!node) return null;
    return {
      v: node.v,
      bf: height(node.left as { h: number } | null) - height(node.right as { h: number } | null),
      left: mark(node.left as (Bin & { h: number }) | null),
      right: mark(node.right as (Bin & { h: number }) | null),
    };
  };
  return mark(root);
}

function rbtTree(keys: number[]): Bin | null {
  let root: any = null;
  const hook = (node: any, parent: any, child: any) => {
    if (!parent) root = child;
    else if (node === parent.left) parent.left = child;
    else parent.right = child;
    child.p = parent;
  };
  const rotate = (node: any, toLeft: boolean) => {
    const child = toLeft ? node.right : node.left;
    const inner = toLeft ? child.left : child.right;
    if (toLeft) { node.right = inner; child.left = node; } else { node.left = inner; child.right = node; }
    if (inner) inner.p = node;
    hook(node, node.p, child);
    node.p = child;
  };
  const fix = (z: any) => {
    while (z.p && z.p.color === 'R') {
      const grand = z.p.p;
      const onLeft = z.p === grand.left;
      const uncle = onLeft ? grand.right : grand.left;
      if (uncle && uncle.color === 'R') { z.p.color = 'B'; uncle.color = 'B'; grand.color = 'R'; z = grand; continue; }
      if (onLeft ? z === z.p.right : z === z.p.left) { z = z.p; rotate(z, onLeft); }
      z.p.color = 'B'; grand.color = 'R'; rotate(grand, !onLeft);
    }
    if (root) root.color = 'B';
  };
  for (const key of keys) {
    const node = { v: key, color: 'R' as const, left: null, right: null, p: null as any };
    let parent: any = null;
    let cursor = root;
    while (cursor) { parent = cursor; cursor = key < cursor.v ? cursor.left : cursor.right; }
    node.p = parent;
    if (!parent) root = node;
    else if (key < parent.v) parent.left = node;
    else parent.right = node;
    fix(node);
  }
  const strip = (node: Bin | null): Bin | null => node ? { v: node.v, color: node.color, left: strip(node.left), right: strip(node.right) } : null;
  return strip(root);
}

interface BNode { keys: number[]; children: BNode[] }

function btreeOf(order: number, keys: number[]): BNode | null {
  if (!Number.isInteger(order) || order < 3) return null;
  const max = order - 1;
  let root: BNode & { parent: BNode | null } = { keys: [], children: [], parent: null };
  const split = (node: BNode & { parent: BNode | null }) => {
    const mid = Math.floor(node.keys.length / 2);
    const up = node.keys[mid];
    const right: BNode & { parent: BNode | null } = { keys: node.keys.slice(mid + 1), children: node.children.slice(mid + 1), parent: node.parent };
    node.keys = node.keys.slice(0, mid);
    node.children = node.children.slice(0, mid + 1);
    for (const child of right.children) (child as BNode & { parent: BNode | null }).parent = right;
    if (!node.parent) {
      root = { keys: [up], children: [node, right], parent: null };
      node.parent = root; right.parent = root;
      return;
    }
    const parent = node.parent as BNode & { parent: BNode | null };
    const index = parent.children.indexOf(node);
    parent.keys.splice(index, 0, up);
    parent.children.splice(index + 1, 0, right);
    right.parent = parent;
    if (parent.keys.length > max) split(parent);
  };
  for (const key of keys) {
    let node = root;
    while (node.children.length) {
      let index = 0;
      while (index < node.keys.length && key > node.keys[index]) index += 1;
      node = node.children[index] as BNode & { parent: BNode | null };
    }
    let index = 0;
    while (index < node.keys.length && key > node.keys[index]) index += 1;
    node.keys.splice(index, 0, key);
    if (node.keys.length > max) split(node);
  }
  const strip = (node: BNode): BNode => ({ keys: node.keys.slice(), children: node.children.map(strip) });
  return strip(root);
}

function bplusOf(order: number, keys: number[]): { tree: BNode; leaves: number[][] } | null {
  if (!Number.isInteger(order) || order < 3) return null;
  const max = order - 1;
  let root: any = { keys: [], children: [], leaf: true, next: null, parent: null };
  const attach = (left: any, right: any, up: number) => {
    const parent = left.parent;
    if (!parent) {
      root = { keys: [up], children: [left, right], leaf: false, parent: null, next: null };
      left.parent = root; right.parent = root;
      return;
    }
    const index = parent.children.indexOf(left);
    parent.keys.splice(index, 0, up);
    parent.children.splice(index + 1, 0, right);
    right.parent = parent;
    if (parent.keys.length > max) split(parent);
  };
  const split = (node: any) => {
    const leaf = node.leaf;
    const mid = leaf ? Math.ceil(node.keys.length / 2) : Math.floor(node.keys.length / 2);
    const right: any = {
      keys: node.keys.slice(leaf ? mid : mid + 1),
      children: leaf ? [] : node.children.slice(mid + 1),
      leaf, next: leaf ? node.next : null, parent: node.parent,
    };
    const up = leaf ? right.keys[0] : node.keys[mid];
    node.keys = node.keys.slice(0, mid);
    if (leaf) node.next = right; else node.children = node.children.slice(0, mid + 1);
    for (const child of right.children) child.parent = right;
    attach(node, right, up);
  };
  for (const key of keys) {
    let node = root;
    let index = 0;
    while (!node.leaf) {
      index = 0;
      while (index < node.keys.length && key >= node.keys[index]) index += 1;
      node = node.children[index];
    }
    index = 0;
    while (index < node.keys.length && key > node.keys[index]) index += 1;
    node.keys.splice(index, 0, key);
    if (node.keys.length > max) split(node);
  }
  const leaves: number[][] = [];
  let leaf: any = root;
  while (leaf && !leaf.leaf) leaf = leaf.children[0];
  while (leaf) { leaves.push(leaf.keys.slice()); leaf = leaf.next; }
  const strip = (node: BNode): BNode => ({ keys: node.keys.slice(), children: node.children.map(strip) });
  return { tree: strip(root), leaves };
}

function layoutBinary(root: Bin) {
  const placed: Placed<Bin>[] = [];
  let cursor = 0;
  const walk = (node: Bin | null, depth: number) => {
    if (!node) return;
    walk(node.left, depth + 1);
    placed.push({ node, x: cursor++, y: depth });
    walk(node.right, depth + 1);
  };
  walk(root, 0);
  return placed;
}

function drawBinary(svg: SVGSVGElement, root: Bin | null, mode: string, hot: Set<string | number>) {
  if (!root) return false;
  const placed = layoutBinary(root);
  const gapX = 48;
  const gapY = 62;
  const pad = 28;
  const radius = 15;
  const depth = placed.reduce((max, item) => Math.max(max, item.y), 0);
  const width = Math.max(placed.length - 1, 0) * gapX + pad * 2;
  const height = depth * gapY + pad * 2 + 8;
  const at = new Map<Bin, { x: number; y: number }>();
  for (const item of placed) at.set(item.node, { x: pad + item.x * gapX, y: pad + item.y * gapY });
  const threads: Array<[Bin, Bin]> = [];
  if (mode === 'thread') {
    const order = placed.map((item) => item.node);
    for (let i = 0; i < order.length; i++) {
      if (!order[i].left && i > 0) threads.push([order[i], order[i - 1]]);
      if (!order[i].right && i + 1 < order.length) threads.push([order[i], order[i + 1]]);
    }
  }
  for (const [from, to] of threads) {
    const a = at.get(from)!;
    const b = at.get(to)!;
    svg.append(el('path', { d: `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - 18} ${b.x} ${b.y}`, class: 'thread' }));
  }
  for (const item of placed) {
    const here = at.get(item.node)!;
    for (const [child, bit] of [[item.node.left, '0'], [item.node.right, '1']] as const) {
      if (!child) continue;
      const there = at.get(child)!;
      svg.append(el('line', { x1: here.x, y1: here.y, x2: there.x, y2: there.y, class: 'edge' }));
      if (mode === 'huffman') svg.append(el('text', { x: (here.x + there.x) / 2, y: (here.y + there.y) / 2 - 4, class: 'tag' }, bit));
    }
  }
  for (const item of placed) {
    const here = at.get(item.node)!;
    const tone = item.node.color === 'R' ? ' is-red' : item.node.color === 'B' ? ' is-black' : '';
    svg.append(el('circle', {
      cx: here.x, cy: here.y, r: radius,
      class: `node${tone}${hot.has(item.node.v) ? ' hot' : ''}`,
    }));
    const light = item.node.color === 'R' || item.node.color === 'B';
    svg.append(el('text', { x: here.x, y: here.y + 4, class: light ? 'label light' : 'label' }, String(item.node.v)));
    if (item.node.bf != null) svg.append(el('text', { x: here.x + 16, y: here.y - 12, class: 'tag' }, String(item.node.bf)));
  }
  frame(svg, width, height);
  return true;
}

function drawGraph(svg: SVGSVGElement, id: string, input: Record<string, unknown>, result: unknown) {
  const n = input.n;
  const edges = edgesOf(input.edges);
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > 16 || !edges) return false;
  if (edges.some((edge) => edge[0] < 0 || edge[1] < 0 || edge[0] >= n || edge[1] >= n)) return false;
  const directed = id === 'dijkstra' || id === 'floyd' || id === 'topo' || id === 'aoe';
  const width = 460;
  const height = 280;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  const markerId = `wb-arrow-${markerSerial++}`;
  const defs = el('defs');
  const marker = el('marker', { id: markerId, viewBox: '0 0 8 6', refX: 7, refY: 3, markerWidth: 7, markerHeight: 6, orient: 'auto' });
  marker.append(el('path', { d: 'M0,0 L8,3 L0,6 Z', class: 'arrow' }));
  defs.append(marker);
  svg.append(defs);
  const points = Array.from({ length: n }, (_, index) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / n;
    return { x: width / 2 + Math.cos(angle) * 96, y: height / 2 + Math.sin(angle) * 86 };
  });
  const forward = new Set(edges.map((edge) => `${edge[0]}>${edge[1]}`));
  const resultRecord = record(result);
  const chosen = new Set<string>();
  const prev = resultRecord && Array.isArray(resultRecord.prev) ? resultRecord.prev : null;
  if (prev) prev.forEach((parent, index) => { if (typeof parent === 'number') chosen.add(`${parent}>${index}`); });
  const listed = resultRecord && Array.isArray(resultRecord.edges) ? resultRecord.edges : resultRecord && Array.isArray(resultRecord.critical) ? resultRecord.critical : [];
  for (const edge of listed) if (Array.isArray(edge)) chosen.add(`${edge[0]}>${edge[1]}`);
  const order = resultRecord && Array.isArray(resultRecord.order) ? resultRecord.order : null;
  const dist = resultRecord && Array.isArray(resultRecord.dist) ? resultRecord.dist : null;
  for (const edge of edges) {
    const back = forward.has(`${edge[1]}>${edge[0]}`) && !(edge[0] === edge[1]);
    const bend = back ? 18 : 0;
    const a = points[edge[0]];
    const b = points[edge[1]];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const start = { x: a.x + dx / len * 18, y: a.y + dy / len * 18 };
    const end = { x: b.x - dx / len * 18, y: b.y - dy / len * 18 };
    const mx = (start.x + end.x) / 2 - dy / len * bend;
    const my = (start.y + end.y) / 2 + dx / len * bend;
    const dead = !!dist && [edge[0], edge[1]].some((index) => typeof dist[index] === 'number' && !Number.isFinite(dist[index]));
    const hot = chosen.has(`${edge[0]}>${edge[1]}`) || (!directed && chosen.has(`${edge[1]}>${edge[0]}`));
    svg.append(el('path', {
      d: `M ${start.x} ${start.y} Q ${mx} ${my} ${end.x} ${end.y}`,
      class: dead ? 'edge dim' : hot ? 'edge hot' : 'edge',
      'marker-end': directed ? `url(#${markerId})` : undefined,
    }));
    if (edge.length > 2) {
      const t = 0.36;
      const u = 1 - t;
      const x = u * u * start.x + 2 * u * t * mx + t * t * end.x;
      const y = u * u * start.y + 2 * u * t * my + t * t * end.y;
      svg.append(el('text', { x: x - dy / len * 8, y: y + dx / len * 8, class: 'tag weight' }, String(edge[2])));
    }
  }
  const origin = typeof input.start === 'number' ? input.start : null;
  points.forEach((point, index) => {
    const unreachable = !!dist && typeof dist[index] === 'number' && !Number.isFinite(dist[index]);
    const seen = !order || order.includes(index);
    const klass = unreachable || !seen ? 'node dim' : origin === index ? 'node hot' : 'node';
    svg.append(el('circle', { cx: point.x, cy: point.y, r: 15, class: klass }));
    svg.append(el('text', { x: point.x, y: point.y + 4, class: 'label' }, String(index)));
    const badge = dist ? dist[index] : order ? order.indexOf(index) : null;
    if (badge != null && id !== 'floyd') {
      const text = typeof badge === 'number' && !Number.isFinite(badge) ? '∞' : String(badge);
      svg.append(el('text', { x: point.x + 18, y: point.y - 12, class: 'tag' }, text));
    }
  });
  return true;
}

function drawBTree(svg: SVGSVGElement, root: BNode, range: Set<number>) {
  const gapY = 74;
  const unit = 28;
  let cursor = 0;
  const boxes: Array<{ node: BNode; x: number; y: number; width: number }> = [];
  const measure = (node: BNode, depth: number): number => {
    const width = Math.max(node.keys.length, 1) * unit + 16;
    if (!node.children.length) {
      const x = cursor;
      cursor += width + 18;
      boxes.push({ node, x, y: depth * gapY, width });
      return x + width / 2;
    }
    const centers = node.children.map((child) => measure(child, depth + 1));
    const x = centers[0] - width / 2;
    boxes.push({ node, x, y: depth * gapY, width });
    return (centers[0] + centers[centers.length - 1]) / 2;
  };
  measure(root, 0);
  const pad = 20;
  const minX = Math.min(...boxes.map((box) => box.x));
  const maxX = Math.max(...boxes.map((box) => box.x + box.width));
  const maxY = Math.max(...boxes.map((box) => box.y));
  const contentW = maxX - minX + pad * 2;
  const contentH = maxY + 56;
  const shift = pad - minX;
  const center = new Map<BNode, { x: number; y: number; width: number }>();
  for (const box of boxes) center.set(box.node, { x: box.x + shift, y: box.y + 24, width: box.width });
  for (const box of boxes) {
    const here = center.get(box.node)!;
    box.node.children.forEach((child, index) => {
      const there = center.get(child)!;
      const fromX = here.x + ((index + 1) * here.width) / (box.node.children.length + 1);
      svg.append(el('line', { x1: fromX, y1: here.y + 16, x2: there.x + there.width / 2, y2: there.y, class: 'edge' }));
    });
  }
  const leaves = boxes.filter((box) => !box.node.children.length).sort((a, b) => a.x - b.x);
  for (let i = 0; i + 1 < leaves.length; i++) {
    const a = center.get(leaves[i].node)!;
    const b = center.get(leaves[i + 1].node)!;
    if (range.size) svg.append(el('path', { d: `M ${a.x + a.width} ${a.y + 16} H ${b.x}`, class: 'edge hot' }));
  }
  for (const box of boxes) {
    const here = center.get(box.node)!;
    svg.append(el('rect', { x: here.x, y: here.y, width: here.width, height: 32, rx: 6, class: 'slot' }));
    box.node.keys.forEach((key, index) => {
      svg.append(el('text', { x: here.x + 14 + index * unit, y: here.y + 20, class: range.has(key) ? 'key hot' : 'key' }, String(key)));
    });
  }
  frame(svg, contentW, contentH);
  return true;
}

interface HeapNode { v: number; kids: HeapNode[] }

function optimalTree(k: number, runs: number[]): HeapNode | null {
  if (!Number.isInteger(k) || k < 2) return null;
  const remainder = (runs.length - 1) % (k - 1);
  const pad = remainder === 0 ? 0 : k - 1 - remainder;
  const heap = runs.map((value) => ({ v: value, kids: [] as HeapNode[] }));
  for (let i = 0; i < pad; i++) heap.push({ v: 0, kids: [] });
  heap.sort((a, b) => a.v - b.v);
  while (heap.length > 1) {
    const picked = heap.splice(0, Math.min(k, heap.length));
    const node = { v: picked.reduce((sum, item) => sum + item.v, 0), kids: picked };
    let index = 0;
    while (index < heap.length && heap[index].v < node.v) index += 1;
    heap.splice(index, 0, node);
  }
  return heap[0] ?? null;
}

function drawHeap(svg: SVGSVGElement, root: HeapNode) {
  let cursor = 0;
  const placed: Placed<HeapNode>[] = [];
  const walk = (node: HeapNode, depth: number): number => {
    if (!node.kids.length) {
      const x = cursor++;
      placed.push({ node, x, y: depth });
      return x;
    }
    const kids = node.kids.map((kid) => walk(kid, depth + 1));
    const x = (kids[0] + kids[kids.length - 1]) / 2;
    placed.push({ node, x, y: depth });
    return x;
  };
  walk(root, 0);
  const gapX = 46;
  const gapY = 58;
  const pad = 26;
  const depth = placed.reduce((max, item) => Math.max(max, item.y), 0);
  const maxX = placed.reduce((max, item) => Math.max(max, item.x), 0);
  const contentW = maxX * gapX + pad * 2;
  const contentH = depth * gapY + pad * 2;
  const at = new Map<HeapNode, { x: number; y: number }>();
  for (const item of placed) at.set(item.node, { x: pad + item.x * gapX, y: pad + item.y * gapY });
  for (const item of placed) {
    const here = at.get(item.node)!;
    for (const kid of item.node.kids) {
      const there = at.get(kid)!;
      svg.append(el('line', { x1: here.x, y1: here.y, x2: there.x, y2: there.y, class: 'edge' }));
    }
  }
  for (const item of placed) {
    const here = at.get(item.node)!;
    svg.append(el('circle', { cx: here.x, cy: here.y, r: 15, class: 'node' }));
    svg.append(el('text', { x: here.x, y: here.y + 4, class: 'label' }, String(item.node.v)));
  }
  frame(svg, contentW, contentH);
  return true;
}

function binaryOf(id: string, input: Record<string, unknown>): { root: Bin | null; mode: string } | null {
  if (id === 'lcrs') return { root: fromGeneral(input.tree), mode: 'tree' };
  if (id === 'complete-bt' && typeof input.n === 'number' && input.n >= 1 && input.n <= 31) {
    return { root: fromLevel(Array.from({ length: input.n }, (_, index) => index + 1)), mode: 'tree' };
  }
  if (id === 'threaded' || id === 'traversals') {
    const level = labels(input.level);
    return level ? { root: fromLevel(level), mode: id === 'threaded' ? 'thread' : 'tree' } : null;
  }
  if (id === 'rebuild') {
    const pre = labels(input.pre);
    const inn = labels(input.inorder);
    if (!pre || !inn || pre.some((item) => item == null) || inn.some((item) => item == null)) return null;
    return { root: fromPreIn(pre as Array<string | number>, inn as Array<string | number>), mode: 'tree' };
  }
  if (id === 'huffman') {
    const freq = record(input.freq);
    return freq ? { root: huffmanTree(freq), mode: 'huffman' } : null;
  }
  if (id === 'bst') return { root: bstTree(input.ops), mode: 'tree' };
  if (id === 'avl') {
    const keys = numbers(input.keys);
    return keys ? { root: avlTree(keys), mode: 'tree' } : null;
  }
  if (id === 'rbt') {
    const keys = numbers(input.keys);
    return keys ? { root: rbtTree(keys), mode: 'tree' } : null;
  }
  return null;
}

export function paintWorkbench(svg: SVGSVGElement, note: HTMLElement, id: string, input: unknown, result: unknown) {
  svg.replaceChildren();
  note.textContent = '';
  try {
    const data = record(input);
    if (!data) { note.textContent = '输入不完整'; return; }
    const binary = binaryOf(id, data);
    if (binary) {
      const hot = new Set<string | number>();
      if (id === 'complete-bt' && typeof data.x === 'number') hot.add(data.x);
      const outcome = record(result);
      if (outcome && Array.isArray(outcome.pre)) for (const value of outcome.pre) if (typeof value === 'number' || typeof value === 'string') hot.add(value);
      if (!drawBinary(svg, binary.root, binary.mode, hot)) note.textContent = '输入不完整';
      return;
    }
    if (id === 'btree' || id === 'bplus') {
      const keys = numbers(data.keys);
      const order = data.order;
      if (!keys || typeof order !== 'number') { note.textContent = '输入不完整'; return; }
      if (id === 'btree') {
        const tree = btreeOf(order, keys);
        if (!tree || !drawBTree(svg, tree, new Set())) note.textContent = '输入不完整';
        return;
      }
      const built = bplusOf(order, keys);
      const range = new Set<number>();
      const outcome = record(result);
      if (outcome && Array.isArray(outcome.range)) for (const key of outcome.range) if (typeof key === 'number') range.add(key);
      if (!built || !drawBTree(svg, built.tree, range)) note.textContent = '输入不完整';
      return;
    }
    if (id === 'heap-sort') {
      const list = numbers(outcomeList(result) ?? data.list);
      if (!list) { note.textContent = '输入不完整'; return; }
      const nodes = list.map((value) => ({ v: value, left: null as Bin | null, right: null as Bin | null }));
      for (let i = 0; i < nodes.length; i++) {
        if (i * 2 + 1 < nodes.length) nodes[i].left = nodes[i * 2 + 1];
        if (i * 2 + 2 < nodes.length) nodes[i].right = nodes[i * 2 + 2];
      }
      if (!drawBinary(svg, nodes[0] ?? null, 'tree', new Set())) note.textContent = '输入不完整';
      return;
    }
    if (id === 'optimal-merge') {
      const runs = numbers(data.runs);
      if (!runs || typeof data.k !== 'number') { note.textContent = '输入不完整'; return; }
      const tree = optimalTree(data.k, runs);
      if (!tree || !drawHeap(svg, tree)) note.textContent = '输入不完整';
      return;
    }
    if (id === 'loser-tree') {
      if (!Array.isArray(data.runs) || !data.runs.every((run) => numbers(run))) { note.textContent = '输入不完整'; return; }
      const runs = data.runs as number[][];
      const kids = runs.map((run) => ({ v: run.length ? run[0] : 0, kids: [] as HeapNode[] }));
      const winner = kids.reduce((best, item) => item.v < best.v ? item : best, kids[0]);
      if (!winner || !drawHeap(svg, { v: winner.v, kids })) note.textContent = '输入不完整';
      return;
    }
    if (!drawGraph(svg, id, data, result)) note.textContent = '输入不完整';
  } catch {
    svg.replaceChildren();
    note.textContent = '无法绘制';
  }
}

function outcomeList(result: unknown) {
  const outcome = record(result);
  return outcome && Array.isArray(outcome.built) ? outcome.built : null;
}
