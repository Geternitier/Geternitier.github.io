import type { AlgoSpec } from './types';

const searchJs = `function searchBasic(kind, list, key) {
  if (kind === 'seq') {
    for (let i = 0; i < list.length; i++) {
      console.log('cmp', list[i]);
      if (list[i] === key) return { index: i };
    }
    return { index: -1 };
  }
  let low = 0;
  let high = list.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    console.log('mid', mid, list[mid]);
    if (list[mid] === key) return { index: mid };
    if (list[mid] < key) low = mid + 1;
    else high = mid - 1;
  }
  return { index: -1 };
}`;

const blockJs = `function blockSearch(blocks, key) {
  const indexMax = [];
  let offset = 0;
  for (let b = 0; b < blocks.length; b++) {
    const block = blocks[b];
    indexMax.push(block[block.length - 1]);
    console.log('index', b, indexMax[b]);
    if (key <= indexMax[b]) {
      for (let i = 0; i < block.length; i++) {
        console.log('cmp', block[i]);
        if (block[i] === key) return { block: b, index: offset + i };
      }
      return { block: -1, index: -1 };
    }
    offset += block.length;
  }
  console.log('miss', key);
  return { block: -1, index: -1 };
}`;

const hashJs = `function hashTable(mod, keys, find) {
  const table = Array(mod).fill(null);
  let successSum = 0;
  for (const key of keys) {
    let slot = key % mod;
    let probes = 1;
    while (table[slot] !== null) {
      slot = (slot + 1) % mod;
      probes += 1;
    }
    table[slot] = key;
    successSum += probes;
    console.log('put', key, slot, probes);
  }
  let failSum = 0;
  for (let start = 0; start < mod; start++) {
    let slot = start;
    let probes = 1;
    while (table[slot] !== null) {
      slot = (slot + 1) % mod;
      probes += 1;
      if (probes > mod + 1) break;
    }
    failSum += probes;
  }
  let found = -1;
  if (find != null) {
    let slot = find % mod;
    let guard = 0;
    while (table[slot] !== null && table[slot] !== find && guard <= mod) {
      slot = (slot + 1) % mod;
      guard += 1;
    }
    found = table[slot] === find ? slot : -1;
  }
  console.log('asl', successSum, failSum);
  return { table, successSum, failSum, found };
}`;

const bstJs = `function bst(ops) {
  let root = null;
  const found = [];
  function insert(node, value) {
    if (!node) return { v: value, left: null, right: null };
    if (value < node.v) node.left = insert(node.left, value);
    else if (value > node.v) node.right = insert(node.right, value);
    return node;
  }
  function remove(node, value) {
    if (!node) return null;
    if (value < node.v) node.left = remove(node.left, value);
    else if (value > node.v) node.right = remove(node.right, value);
    else if (!node.left) return node.right;
    else if (!node.right) return node.left;
    else {
      let successor = node.right;
      while (successor.left) successor = successor.left;
      node.v = successor.v;
      node.right = remove(node.right, successor.v);
    }
    return node;
  }
  function has(node, value) {
    while (node) {
      if (value === node.v) return true;
      node = value < node.v ? node.left : node.right;
    }
    return false;
  }
  function walk(node, out) {
    if (!node) return;
    walk(node.left, out);
    out.push(node.v);
    walk(node.right, out);
  }
  for (const step of ops) {
    const op = step[0];
    const value = step[1];
    if (op === 'ins') root = insert(root, value);
    else if (op === 'del') root = remove(root, value);
    else found.push(has(root, value));
    console.log(op, value);
  }
  const inorder = [];
  walk(root, inorder);
  return { inorder, found };
}`;

const avlJs = `function avl(keys) {
  let root = null;
  const height = (node) => node ? node.h : 0;
  const factor = (node) => node ? height(node.left) - height(node.right) : 0;
  const pull = (node) => (node.h = Math.max(height(node.left), height(node.right)) + 1, node);
  const rotL = (node) => {
    const right = node.right;
    node.right = right.left;
    right.left = pull(node);
    return pull(right);
  };
  const rotR = (node) => {
    const left = node.left;
    node.left = left.right;
    left.right = pull(node);
    return pull(left);
  };
  const balance = (node) => {
    pull(node);
    const tilt = factor(node);
    if (tilt > 1) { if (factor(node.left) < 0) node.left = rotL(node.left); return rotR(node); }
    if (tilt < -1) { if (factor(node.right) > 0) node.right = rotR(node.right); return rotL(node); }
    return node;
  };
  const insert = (node, value) => {
    if (!node) return { v: value, left: null, right: null, h: 1 };
    if (value < node.v) node.left = insert(node.left, value);
    else if (value > node.v) node.right = insert(node.right, value);
    else return node;
    return balance(node);
  };
  for (const value of keys) {
    root = insert(root, value);
    console.log('ins', value, 'h', root.h);
  }
  const inorder = [];
  const preorder = [];
  const walk = (node) => {
    if (!node) return;
    preorder.push({ v: node.v, bf: height(node.left) - height(node.right) });
    walk(node.left);
    inorder.push(node.v);
    walk(node.right);
  };
  walk(root);
  return { inorder, preorder };
}`;

const rbtJs = `function rbt(keys) {
  let root = null;
  const hook = (node, parent, child) => {
    if (!parent) root = child;
    else if (node === parent.left) parent.left = child;
    else parent.right = child;
    if (child) child.p = parent;
  };
  const rotate = (node, toLeft) => {
    const child = toLeft ? node.right : node.left;
    const inner = toLeft ? child.left : child.right;
    if (toLeft) { node.right = inner; child.left = node; } else { node.left = inner; child.right = node; }
    if (inner) inner.p = node;
    hook(node, node.p, child);
    node.p = child;
  };
  const fix = (z) => {
    while (z.p && z.p.color === 'R') {
      const grand = z.p.p, onLeft = z.p === grand.left, uncle = onLeft ? grand.right : grand.left;
      if (uncle && uncle.color === 'R') { z.p.color = 'B'; uncle.color = 'B'; grand.color = 'R'; z = grand; continue; }
      if (onLeft ? z === z.p.right : z === z.p.left) { z = z.p; rotate(z, onLeft); }
      z.p.color = 'B'; grand.color = 'R'; rotate(grand, !onLeft);
    }
    root.color = 'B';
  };
  for (const key of keys) {
    const node = { v: key, color: 'R', left: null, right: null, p: null };
    let parent = null, cursor = root;
    while (cursor) { parent = cursor; cursor = key < cursor.v ? cursor.left : cursor.right; }
    node.p = parent;
    if (!parent) root = node; else if (key < parent.v) parent.left = node; else parent.right = node;
    fix(node);
    console.log('ins', key);
  }
  const inorder = [], preorder = [];
  let valid = !root || root.color === 'B';
  const see = (node) => {
    if (!node) return 1;
    if (node.color === 'R' && node.p && node.p.color === 'R') valid = false;
    preorder.push({ v: node.v, color: node.color });
    const left = see(node.left);
    inorder.push(node.v);
    const right = see(node.right);
    if (left < 0 || left !== right) return -1;
    return left + (node.color === 'B' ? 1 : 0);
  };
  if (see(root) < 0) valid = false;
  console.log('valid', valid);
  return { valid, inorder, preorder };
}`;

const btreeJs = `function btree(order, keys) {
  const max = order - 1;
  let root = { keys: [], children: [], parent: null };
  function split(node) {
    const mid = Math.floor(node.keys.length / 2);
    const up = node.keys[mid];
    const right = { keys: node.keys.slice(mid + 1), children: node.children.slice(mid + 1), parent: node.parent };
    node.keys = node.keys.slice(0, mid);
    node.children = node.children.slice(0, mid + 1);
    for (const child of right.children) child.parent = right;
    if (!node.parent) {
      root = { keys: [up], children: [node, right], parent: null };
      node.parent = root;
      right.parent = root;
      return;
    }
    const parent = node.parent;
    const index = parent.children.indexOf(node);
    parent.keys.splice(index, 0, up);
    parent.children.splice(index + 1, 0, right);
    right.parent = parent;
    if (parent.keys.length > max) split(parent);
  }
  function insert(key) {
    let node = root;
    while (node.children.length) {
      let index = 0;
      while (index < node.keys.length && key > node.keys[index]) index += 1;
      node = node.children[index];
    }
    let index = 0;
    while (index < node.keys.length && key > node.keys[index]) index += 1;
    node.keys.splice(index, 0, key);
    console.log('ins', key);
    if (node.keys.length > max) split(node);
  }
  for (const key of keys) insert(key);
  const strip = (node) => ({ keys: node.keys.slice(), children: node.children.map(strip) });
  return strip(root);
}`;

const bplusJs = `function bplus(order, keys, lo, hi) {
  const max = order - 1;
  let root = { keys: [], children: [], leaf: true, next: null, parent: null };
  function attach(left, right, up) {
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
  }
  function split(node) {
    const leaf = node.leaf;
    const mid = leaf ? Math.ceil(node.keys.length / 2) : Math.floor(node.keys.length / 2);
    const right = { keys: node.keys.slice(leaf ? mid : mid + 1), children: leaf ? [] : node.children.slice(mid + 1), leaf, next: leaf ? node.next : null, parent: node.parent };
    const up = leaf ? right.keys[0] : node.keys[mid];
    node.keys = node.keys.slice(0, mid);
    if (leaf) node.next = right; else node.children = node.children.slice(0, mid + 1);
    for (const child of right.children) child.parent = right;
    attach(node, right, up);
  }
  function insert(key) {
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
    console.log('ins', key);
    if (node.keys.length > max) split(node);
  }
  for (const key of keys) insert(key);
  const leaves = [], range = [];
  let leaf = root;
  while (leaf && !leaf.leaf) leaf = leaf.children[0];
  while (leaf) { leaves.push(leaf.keys.slice()); for (const key of leaf.keys) if (key >= lo && key <= hi) range.push(key); leaf = leaf.next; }
  const strip = (node) => node.leaf ? { keys: node.keys.slice() } : { keys: node.keys.slice(), children: node.children.map(strip) };
  return { tree: strip(root), leaves, range };
}`;

export const searchAlgorithms: AlgoSpec[] = [
  {
    id: 'search-basic', title: '顺序与二分查找', chapter: '查找', entry: 'searchBasic', argOrder: ['kind', 'list', 'key'],
    starterJs: searchJs,
    referenceCpp: `int sequential(const vector<int>& a, int key) {
  for (int i = 0; i < (int)a.size(); ++i) if (a[i] == key) return i;
  return -1;
}
int binary(const vector<int>& a, int key) {
  int low = 0, high = (int)a.size() - 1;
  while (low <= high) {
    int mid = (low + high) / 2;
    if (a[mid] == key) return mid;
    if (a[mid] < key) low = mid + 1; else high = mid - 1;
  }
  return -1;
}`,
    cases: [
      { name: '顺序', input: { kind: 'seq', list: [3, 1, 4, 2], key: 4 }, expected: { index: 2 } },
      { name: '二分命中', input: { kind: 'bin', list: [1, 3, 5, 7, 9], key: 7 }, expected: { index: 3 } },
      { name: '二分失败', input: { kind: 'bin', list: [1, 3, 5, 7, 9], key: 4 }, expected: { index: -1 } },
    ],
  },
  {
    id: 'block-search', title: '分块查找', chapter: '查找', entry: 'blockSearch', argOrder: ['blocks', 'key'],
    starterJs: blockJs,
    referenceCpp: `pair<int,int> blockSearch(const vector<vector<int>>& blocks, int key) {
  int offset = 0;
  for (int b = 0; b < (int)blocks.size(); ++b) {
    if (key <= blocks[b].back()) {
      for (int i = 0; i < (int)blocks[b].size(); ++i) if (blocks[b][i] == key) return {b, offset + i};
      return {-1, -1};
    }
    offset += (int)blocks[b].size();
  }
  return {-1, -1};
}`,
    cases: [
      { name: '命中', input: { blocks: [[1, 3, 5], [8, 10], [12, 15, 18]], key: 10 }, expected: { block: 1, index: 4 } },
      { name: '块内失败', input: { blocks: [[1, 3, 5], [8, 10], [12, 15, 18]], key: 11 }, expected: { block: -1, index: -1 } },
      { name: '首元素', input: { blocks: [[1, 3, 5], [8, 10]], key: 1 }, expected: { block: 0, index: 0 } },
    ],
  },
  {
    id: 'hash-table', title: '散列表查找', chapter: '查找', entry: 'hashTable', argOrder: ['mod', 'keys', 'find'],
    starterJs: hashJs,
    referenceCpp: `struct Hash { vector<int> table; int successSum, failSum, found; };
Hash build(int mod, const vector<int>& keys, int find) {
  vector<int> table(mod, -1);
  int success = 0;
  for (int key : keys) {
    int slot = key % mod, probes = 1;
    while (table[slot] >= 0) { slot = (slot + 1) % mod; ++probes; }
    table[slot] = key;
    success += probes;
  }
  int fail = 0;
  for (int start = 0; start < mod; ++start) {
    int slot = start, probes = 1;
    while (table[slot] >= 0) { slot = (slot + 1) % mod; ++probes; }
    fail += probes;
  }
  int slot = find % mod, guard = 0, found = -1;
  while (table[slot] >= 0 && table[slot] != find && guard <= mod) { slot = (slot + 1) % mod; ++guard; }
  if (table[slot] == find) found = slot;
  return {table, success, fail, found};
}`,
    cases: [
      {
        name: '线性探测',
        input: { mod: 7, keys: [8, 15, 16, 22], find: 16 },
        expected: { table: [null, 8, 15, 16, 22, null, null], successSum: 9, failSum: 17, found: 3 },
      },
      {
        name: '无冲突',
        input: { mod: 5, keys: [1, 2], find: 2 },
        expected: { table: [null, 1, 2, null, null], successSum: 2, failSum: 8, found: 2 },
      },
    ],
  },
  {
    id: 'bst', title: '二叉排序树', chapter: '查找', entry: 'bst', argOrder: ['ops'], visualizer: 'binary-tree',
    starterJs: bstJs,
    referenceCpp: `struct Node { int v; Node *left, *right; Node(int x): v(x), left(nullptr), right(nullptr) {} };
Node* insert(Node* n, int x) {
  if (!n) return new Node(x);
  if (x < n->v) n->left = insert(n->left, x);
  else if (x > n->v) n->right = insert(n->right, x);
  return n;
}
Node* erase(Node* n, int x) {
  if (!n) return nullptr;
  if (x < n->v) n->left = erase(n->left, x);
  else if (x > n->v) n->right = erase(n->right, x);
  else if (!n->left) return n->right;
  else if (!n->right) return n->left;
  else {
    Node* s = n->right;
    while (s->left) s = s->left;
    n->v = s->v;
    n->right = erase(n->right, s->v);
  }
  return n;
}`,
    cases: [
      {
        name: '删除双孩子',
        input: { ops: [['ins', 5], ['ins', 3], ['ins', 7], ['ins', 4], ['find', 4], ['del', 5]] },
        expected: { inorder: [3, 4, 7], found: [true] },
      },
      {
        name: '查找失败',
        input: { ops: [['ins', 2], ['ins', 1], ['ins', 3], ['find', 9]] },
        expected: { inorder: [1, 2, 3], found: [false] },
      },
    ],
  },
  {
    id: 'avl', title: 'AVL 树', chapter: '查找', entry: 'avl', argOrder: ['keys'], visualizer: 'binary-tree',
    starterJs: avlJs,
    referenceCpp: `struct Node { int v, h; Node *left, *right; };
int height(Node* n) { return n ? n->h : 0; }
int bf(Node* n) { return n ? height(n->left) - height(n->right) : 0; }
void pull(Node* n) { n->h = max(height(n->left), height(n->right)) + 1; }
Node* rotL(Node* n) { Node* r = n->right; n->right = r->left; r->left = n; pull(n); pull(r); return r; }
Node* rotR(Node* n) { Node* l = n->left; n->left = l->right; l->right = n; pull(n); pull(l); return l; }
Node* balance(Node* n) {
  pull(n);
  if (bf(n) > 1 && bf(n->left) < 0) n->left = rotL(n->left);
  if (bf(n) > 1) return rotR(n);
  if (bf(n) < -1 && bf(n->right) > 0) n->right = rotR(n->right);
  if (bf(n) < -1) return rotL(n);
  return n;
}`,
    cases: [
      {
        name: 'LL',
        input: { keys: [3, 2, 1] },
        expected: { inorder: [1, 2, 3], preorder: [{ v: 2, bf: 0 }, { v: 1, bf: 0 }, { v: 3, bf: 0 }] },
      },
      {
        name: 'RL 未满',
        input: { keys: [5, 3, 8, 7] },
        expected: { inorder: [3, 5, 7, 8], preorder: [{ v: 5, bf: -1 }, { v: 3, bf: 0 }, { v: 8, bf: 1 }, { v: 7, bf: 0 }] },
      },
      {
        name: 'LR',
        input: { keys: [30, 10, 20] },
        expected: { inorder: [10, 20, 30], preorder: [{ v: 20, bf: 0 }, { v: 10, bf: 0 }, { v: 30, bf: 0 }] },
      },
    ],
  },
  {
    id: 'rbt', title: '红黑树', chapter: '查找', entry: 'rbt', argOrder: ['keys'], visualizer: 'binary-tree',
    starterJs: rbtJs,
    referenceCpp: `enum Color { RED, BLACK };
struct Node { int v; Color color; Node *left, *right, *p; };
void rotateL(Node*& root, Node* x) {
  Node* y = x->right;
  x->right = y->left;
  if (y->left) y->left->p = x;
  y->p = x->p;
  if (!x->p) root = y;
  else if (x == x->p->left) x->p->left = y;
  else x->p->right = y;
  y->left = x;
  x->p = y;
}
void insertFix(Node*& root, Node* z) {
  while (z->p && z->p->color == RED) {
    if (z->p == z->p->p->left) {
      Node* u = z->p->p->right;
      if (u && u->color == RED) { z->p->color = BLACK; u->color = BLACK; z->p->p->color = RED; z = z->p->p; }
      else {
        if (z == z->p->right) { z = z->p; rotateL(root, z); }
        z->p->color = BLACK; z->p->p->color = RED;
      }
    }
  }
  root->color = BLACK;
}`,
    cases: [
      {
        name: 'RR',
        input: { keys: [10, 20, 30] },
        expected: { valid: true, inorder: [10, 20, 30], preorder: [{ v: 20, color: 'B' }, { v: 10, color: 'R' }, { v: 30, color: 'R' }] },
      },
      {
        name: '变色',
        input: { keys: [10, 20, 30, 15] },
        expected: {
          valid: true,
          inorder: [10, 15, 20, 30],
          preorder: [{ v: 20, color: 'B' }, { v: 10, color: 'B' }, { v: 15, color: 'R' }, { v: 30, color: 'B' }],
        },
      },
    ],
  },
  {
    id: 'btree', title: 'B 树', chapter: '查找', entry: 'btree', argOrder: ['order', 'keys'], visualizer: 'b-tree',
    starterJs: btreeJs,
    referenceCpp: `struct Node { vector<int> keys; vector<Node*> children; };
void split(Node* node, int maxKeys, Node*& root) {
  int mid = (int)node->keys.size() / 2;
  int up = node->keys[mid];
  Node* right = new Node;
  right->keys.assign(node->keys.begin() + mid + 1, node->keys.end());
  if (!node->children.empty()) right->children.assign(node->children.begin() + mid + 1, node->children.end());
  node->keys.resize(mid);
  if (!node->children.empty()) node->children.resize(mid + 1);
  if (node == root) {
    Node* grown = new Node;
    grown->keys = {up};
    grown->children = {node, right};
    root = grown;
  }
}`,
    cases: [
      {
        name: '三阶分裂',
        input: { order: 3, keys: [10, 20, 30, 40, 50] },
        expected: { keys: [20, 40], children: [{ keys: [10], children: [] }, { keys: [30], children: [] }, { keys: [50], children: [] }] },
      },
      {
        name: '四阶',
        input: { order: 4, keys: [1, 2, 3, 4] },
        expected: { keys: [3], children: [{ keys: [1, 2], children: [] }, { keys: [4], children: [] }] },
      },
    ],
  },
  {
    id: 'bplus', title: 'B+ 树', chapter: '查找', entry: 'bplus', argOrder: ['order', 'keys', 'lo', 'hi'], visualizer: 'b-tree',
    starterJs: bplusJs,
    referenceCpp: `struct Node { vector<int> keys; vector<Node*> children; Node* next; bool leaf; };
void splitLeaf(Node* node, Node*& root) {
  int mid = ((int)node->keys.size() + 1) / 2;
  Node* right = new Node{ {}, {}, node->next, true };
  right->keys.assign(node->keys.begin() + mid, node->keys.end());
  node->keys.resize(mid);
  node->next = right;
}
vector<int> rangeQuery(Node* leaf, int lo, int hi) {
  vector<int> out;
  while (leaf) {
    for (int key : leaf->keys) if (key >= lo && key <= hi) out.push_back(key);
    leaf = leaf->next;
  }
  return out;
}`,
    cases: [
      {
        name: '分裂与范围',
        input: { order: 3, keys: [10, 20, 30, 40, 50], lo: 20, hi: 40 },
        expected: {
          tree: { keys: [30, 50], children: [{ keys: [10, 20] }, { keys: [30, 40] }, { keys: [50] }] },
          leaves: [[10, 20], [30, 40], [50]],
          range: [20, 30, 40],
        },
      },
      {
        name: '未分裂',
        input: { order: 3, keys: [1, 2], lo: 1, hi: 2 },
        expected: { tree: { keys: [1, 2] }, leaves: [[1, 2]], range: [1, 2] },
      },
    ],
  },
];
