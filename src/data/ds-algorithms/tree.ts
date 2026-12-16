import type { AlgoSpec } from './types';

const lcrsFixed = `function lcrs(tree) {
  function link(node) {
    if (!node) return null;
    const kids = (node.children || []).map(link);
    for (let i = 0; i + 1 < kids.length; i++) kids[i].right = kids[i + 1];
    return { v: node.v, left: kids[0] || null, right: null };
  }
  const binary = link(tree);
  const preorder = [];
  const walk = (node) => {
    if (!node) return;
    preorder.push(node.v);
    console.log('visit', node.v);
    walk(node.left);
    walk(node.right);
  };
  walk(binary);
  console.log('preorder', preorder.join(''));
  return { binary, preorder };
}`;

const completeJs = `function completeBt(n, x) {
  const depth = Math.floor(Math.log2(x)) + 1;
  const parent = x === 1 ? null : Math.floor(x / 2);
  const left = x * 2 <= n ? x * 2 : null;
  const right = x * 2 + 1 <= n ? x * 2 + 1 : null;
  const isLeaf = left === null;
  let covered = 0;
  let width = 1;
  while (covered < n) {
    const count = Math.min(width, n - covered);
    console.log('width', count);
    covered += count;
    width *= 2;
  }
  console.log('node', x, 'depth', depth, 'parent', parent);
  console.log('children', left, right, 'leaf', isLeaf);
  return { depth, parent, left, right, isLeaf };
}`;

const threadedJs = `function threaded(level) {
  const nodes = level.map((value) => value == null ? null : { v: value, left: null, right: null, ltag: 0, rtag: 0 });
  for (let i = 0; i < nodes.length; i++) {
    if (!nodes[i]) continue;
    const left = i * 2 + 1;
    const right = left + 1;
    if (left < nodes.length) nodes[i].left = nodes[left];
    if (right < nodes.length) nodes[i].right = nodes[right];
  }
  const order = [];
  const visit = (node) => {
    if (!node) return;
    visit(node.left);
    order.push(node);
    visit(node.right);
  };
  visit(nodes[0]);
  for (let i = 0; i < order.length; i++) {
    if (!order[i].left && i > 0) {
      order[i].left = order[i - 1];
      order[i].ltag = 1;
    }
    if (!order[i].right && i + 1 < order.length) {
      order[i].right = order[i + 1];
      order[i].rtag = 1;
    }
  }
  const inorder = [];
  let cursor = nodes[0];
  while (cursor && cursor.ltag === 0 && cursor.left) cursor = cursor.left;
  while (cursor) {
    inorder.push(cursor.v);
    console.log('thread', cursor.v);
    if (cursor.rtag === 1) cursor = cursor.right;
    else {
      cursor = cursor.right;
      while (cursor && cursor.ltag === 0 && cursor.left) cursor = cursor.left;
    }
  }
  return inorder;
}`;

const travelJs = `function traversals(level) {
  const nodes = level.map((value) => value == null ? null : { v: value, left: null, right: null });
  for (let i = 0; i < nodes.length; i++) {
    if (!nodes[i]) continue;
    const left = i * 2 + 1;
    const right = left + 1;
    if (left < nodes.length) nodes[i].left = nodes[left];
    if (right < nodes.length) nodes[i].right = nodes[right];
  }
  const root = nodes[0];
  const pre = [];
  const inn = [];
  const post = [];
  const walk = (node) => {
    if (!node) return;
    pre.push(node.v);
    walk(node.left);
    inn.push(node.v);
    walk(node.right);
    post.push(node.v);
  };
  walk(root);
  const levelOut = [];
  const queue = root ? [root] : [];
  while (queue.length) {
    const node = queue.shift();
    levelOut.push(node.v);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  console.log('pre', pre.join(','));
  return { pre, in: inn, post, level: levelOut };
}`;

const rebuildJs = `function rebuild(pre, inorder) {
  function build(ps, pe, is, ie) {
    if (ps > pe) return null;
    const value = pre[ps];
    let mid = is;
    while (inorder[mid] !== value) mid += 1;
    const leftCount = mid - is;
    return {
      v: value,
      left: build(ps + 1, ps + leftCount, is, mid - 1),
      right: build(ps + leftCount + 1, pe, mid + 1, ie),
    };
  }
  const root = build(0, pre.length - 1, 0, inorder.length - 1);
  const post = [];
  const walk = (node) => {
    if (!node) return;
    walk(node.left);
    walk(node.right);
    post.push(node.v);
  };
  walk(root);
  const level = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    level.push(node.v);
    console.log('level', node.v);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return { post, level };
}`;

const huffmanJs = `function huffman(freq) {
  let serial = 0;
  const forest = Object.keys(freq).map((name) => ({
    name, w: freq[name], id: serial++, left: null, right: null,
  }));
  while (forest.length > 1) {
    forest.sort((a, b) => a.w - b.w || a.id - b.id);
    const left = forest.shift();
    const right = forest.shift();
    forest.push({ name: '', w: left.w + right.w, id: serial++, left, right });
    console.log('merge', left.w, right.w);
  }
  const codes = {};
  let wpl = 0;
  const walk = (node, code) => {
    if (!node.left && !node.right) {
      codes[node.name] = code || '0';
      wpl += node.w * code.length;
      return;
    }
    walk(node.left, code + '0');
    walk(node.right, code + '1');
  };
  if (forest.length) walk(forest[0], '');
  console.log('wpl', wpl);
  return { wpl, codes };
}`;

const sampleTree = {
  v: 'A',
  children: [
    { v: 'B', children: [{ v: 'D', children: [] }, { v: 'E', children: [] }] },
    { v: 'C', children: [] },
  ],
};

const linkedBinary = {
  v: 'A',
  left: {
    v: 'B',
    left: { v: 'D', left: null, right: { v: 'E', left: null, right: null } },
    right: { v: 'C', left: null, right: null },
  },
  right: null,
};

export const treeAlgorithms: AlgoSpec[] = [
  {
    id: 'lcrs',
    title: '左孩子右兄弟',
    chapter: '树',
    entry: 'lcrs',
    argOrder: ['tree'],
    visualizer: 'binary-tree',
    starterJs: lcrsFixed,
    referenceCpp: `struct Node { char v; Node *left, *right; };
Node* link(const vector<pair<char, vector<int>>>& kids, int id, vector<Node>& pool) {
  pool.push_back({kids[id].first, nullptr, nullptr});
  Node* node = &pool.back();
  Node* prev = nullptr;
  for (int child : kids[id].second) {
    Node* converted = link(kids, child, pool);
    if (!prev) node->left = converted;
    else prev->right = converted;
    prev = converted;
  }
  return node;
}`,
    cases: [
      { name: '常规', input: { tree: sampleTree }, expected: { binary: linkedBinary, preorder: ['A', 'B', 'D', 'E', 'C'] } },
      { name: '单结点', input: { tree: { v: 'A', children: [] } }, expected: { binary: { v: 'A', left: null, right: null }, preorder: ['A'] } },
    ],
  },
  {
    id: 'complete-bt',
    title: '完全二叉树编号',
    chapter: '树',
    entry: 'completeBt',
    argOrder: ['n', 'x'],
    visualizer: 'binary-tree',
    starterJs: completeJs,
    referenceCpp: `struct Place { int depth, parent, left, right; bool leaf; };
Place completeBt(int n, int x) {
  Place p;
  p.depth = (int)floor(log2(x)) + 1;
  p.parent = x == 1 ? 0 : x / 2;
  p.left = x * 2 <= n ? x * 2 : 0;
  p.right = x * 2 + 1 <= n ? x * 2 + 1 : 0;
  p.leaf = p.left == 0;
  return p;
}`,
    cases: [
      { name: '内部结点', input: { n: 10, x: 4 }, expected: { depth: 3, parent: 2, left: 8, right: 9, isLeaf: false } },
      { name: '根', input: { n: 10, x: 1 }, expected: { depth: 1, parent: null, left: 2, right: 3, isLeaf: false } },
      { name: '叶子', input: { n: 10, x: 10 }, expected: { depth: 4, parent: 5, left: null, right: null, isLeaf: true } },
    ],
  },
  {
    id: 'threaded',
    title: '中序线索二叉树',
    chapter: '树',
    entry: 'threaded',
    argOrder: ['level'],
    visualizer: 'binary-tree',
    starterJs: threadedJs,
    referenceCpp: `struct Node { int v; Node *left, *right; int ltag, rtag; };
void threadInorder(Node* root, vector<Node*>& order) {
  if (!root) return;
  if (!root->ltag) threadInorder(root->left, order);
  order.push_back(root);
  if (!root->rtag) threadInorder(root->right, order);
}
vector<int> walkThread(Node* root) {
  vector<Node*> order;
  threadInorder(root, order);
  for (int i = 0; i < (int)order.size(); ++i) {
    if (!order[i]->left && i) { order[i]->left = order[i - 1]; order[i]->ltag = 1; }
    if (!order[i]->right && i + 1 < (int)order.size()) { order[i]->right = order[i + 1]; order[i]->rtag = 1; }
  }
  vector<int> out;
  Node* p = root;
  while (p && !p->ltag && p->left) p = p->left;
  while (p) {
    out.push_back(p->v);
    if (p->rtag) p = p->right;
    else { p = p->right; while (p && !p->ltag && p->left) p = p->left; }
  }
  return out;
}`,
    cases: [
      { name: '常规', input: { level: [1, 2, 3, 4, 5, null, 6] }, expected: [4, 2, 5, 1, 3, 6] },
      { name: '单结点', input: { level: [1] }, expected: [1] },
      { name: '只有左链', input: { level: [1, 2, null, 3] }, expected: [3, 2, 1] },
    ],
  },
  {
    id: 'traversals',
    title: '二叉树遍历',
    chapter: '树',
    entry: 'traversals',
    argOrder: ['level'],
    visualizer: 'binary-tree',
    starterJs: travelJs,
    referenceCpp: `struct Node { int v; Node *left, *right; };
void pre(Node* n, vector<int>& o) { if (!n) return; o.push_back(n->v); pre(n->left, o); pre(n->right, o); }
void inorder(Node* n, vector<int>& o) { if (!n) return; inorder(n->left, o); o.push_back(n->v); inorder(n->right, o); }
void post(Node* n, vector<int>& o) { if (!n) return; post(n->left, o); post(n->right, o); o.push_back(n->v); }
vector<int> level(Node* root) {
  vector<int> out;
  queue<Node*> q;
  if (root) q.push(root);
  while (!q.empty()) {
    Node* n = q.front(); q.pop();
    out.push_back(n->v);
    if (n->left) q.push(n->left);
    if (n->right) q.push(n->right);
  }
  return out;
}`,
    cases: [
      {
        name: '常规',
        input: { level: [1, 2, 3, 4, 5, null, 6] },
        expected: { pre: [1, 2, 4, 5, 3, 6], in: [4, 2, 5, 1, 3, 6], post: [4, 5, 2, 6, 3, 1], level: [1, 2, 3, 4, 5, 6] },
      },
      {
        name: '满二叉树',
        input: { level: [1, 2, 3] },
        expected: { pre: [1, 2, 3], in: [2, 1, 3], post: [2, 3, 1], level: [1, 2, 3] },
      },
    ],
  },
  {
    id: 'rebuild',
    title: '前序中序还原',
    chapter: '树',
    entry: 'rebuild',
    argOrder: ['pre', 'inorder'],
    visualizer: 'binary-tree',
    starterJs: rebuildJs,
    referenceCpp: `struct Node { char v; Node *left, *right; Node(char c): v(c), left(nullptr), right(nullptr) {} };
Node* build(const string& pre, const string& in, int ps, int pe, int is, int ie) {
  if (ps > pe) return nullptr;
  Node* root = new Node(pre[ps]);
  int mid = is;
  while (in[mid] != pre[ps]) ++mid;
  int left = mid - is;
  root->left = build(pre, in, ps + 1, ps + left, is, mid - 1);
  root->right = build(pre, in, ps + left + 1, pe, mid + 1, ie);
  return root;
}`,
    cases: [
      {
        name: '常规',
        input: { pre: ['A', 'B', 'D', 'E', 'C', 'F'], inorder: ['D', 'B', 'E', 'A', 'F', 'C'] },
        expected: { post: ['D', 'E', 'B', 'F', 'C', 'A'], level: ['A', 'B', 'C', 'D', 'E', 'F'] },
      },
      {
        name: '左斜',
        input: { pre: ['A', 'B', 'C'], inorder: ['C', 'B', 'A'] },
        expected: { post: ['C', 'B', 'A'], level: ['A', 'B', 'C'] },
      },
    ],
  },
  {
    id: 'huffman',
    title: '哈夫曼树',
    chapter: '树',
    entry: 'huffman',
    argOrder: ['freq'],
    visualizer: 'binary-tree',
    starterJs: huffmanJs,
    referenceCpp: `struct Node { int w, id; char name; Node *left, *right; };
int wpl(Node* n, int depth) {
  if (!n->left && !n->right) return n->w * depth;
  return wpl(n->left, depth + 1) + wpl(n->right, depth + 1);
}
Node* build(vector<Node*> forest) {
  int serial = (int)forest.size();
  while (forest.size() > 1) {
    sort(forest.begin(), forest.end(), [](Node* a, Node* b) {
      return a->w == b->w ? a->id < b->id : a->w < b->w;
    });
    Node* left = forest[0];
    Node* right = forest[1];
    forest.erase(forest.begin(), forest.begin() + 2);
    forest.push_back(new Node{left->w + right->w, serial++, 0, left, right});
  }
  return forest.empty() ? nullptr : forest[0];
}`,
    cases: [
      { name: '常规', input: { freq: { A: 6, B: 3, C: 2, D: 1 } }, expected: { wpl: 21, codes: { A: '0', B: '10', D: '110', C: '111' } } },
      { name: '等权', input: { freq: { A: 1, B: 1, C: 1, D: 1 } }, expected: { wpl: 8, codes: { A: '00', B: '01', C: '10', D: '11' } } },
      { name: '单字符', input: { freq: { A: 5 } }, expected: { wpl: 0, codes: { A: '0' } } },
    ],
  },
];
