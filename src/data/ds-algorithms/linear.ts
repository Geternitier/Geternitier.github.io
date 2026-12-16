import type { AlgoSpec } from './types';

const linkedJs = `function linkedList(ops) {
  const nodes = [];
  let head = -1;
  for (const step of ops) {
    const op = step[0];
    const value = step[1];
    if (op === 'head') {
      nodes.push({ v: value, next: head });
      head = nodes.length - 1;
      console.log('head', value);
    } else if (op === 'tail') {
      nodes.push({ v: value, next: -1 });
      const id = nodes.length - 1;
      if (head < 0) head = id;
      else {
        let cursor = head;
        while (nodes[cursor].next >= 0) cursor = nodes[cursor].next;
        nodes[cursor].next = id;
      }
      console.log('tail', value);
    } else {
      let prev = -1;
      let cursor = head;
      while (cursor >= 0 && nodes[cursor].v !== value) {
        prev = cursor;
        cursor = nodes[cursor].next;
      }
      if (cursor >= 0 && prev < 0) head = nodes[cursor].next;
      else if (cursor >= 0) nodes[prev].next = nodes[cursor].next;
      console.log('del', value);
    }
  }
  const out = [];
  for (let cursor = head; cursor >= 0; cursor = nodes[cursor].next) out.push(nodes[cursor].v);
  console.log('list', out.join(','));
  return out;
}`;

const matrixJs = `function matrixPack(kind, matrix, rows, cols, triples) {
  if (kind === 'lower') {
    const packed = [];
    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j <= i; j++) {
        const index = i * (i + 1) / 2 + j;
        packed[index] = matrix[i][j];
      }
    }
    console.log('lower', packed.join(','));
    return packed;
  }
  const count = Array(cols).fill(0);
  for (const triple of triples) count[triple[1]] += 1;
  const start = Array(cols).fill(0);
  for (let col = 1; col < cols; col++) start[col] = start[col - 1] + count[col - 1];
  const cursor = start.slice();
  const out = Array(triples.length);
  for (const triple of triples) {
    const col = triple[1];
    out[cursor[col]] = [col, triple[0], triple[2]];
    cursor[col] += 1;
  }
  console.log('transpose', out.length);
  return { rows: cols, cols: rows, triples: out };
}`;

const pointerJs = `function twoPointers(kind, list, target) {
  const data = list.slice();
  if (kind === 'reverse') {
    let left = 0;
    let right = data.length - 1;
    while (left < right) {
      const temp = data[left];
      data[left] = data[right];
      data[right] = temp;
      left += 1;
      right -= 1;
    }
    console.log('reverse', data.join(','));
    return data;
  }
  if (kind === 'dedupe') {
    if (!data.length) return [];
    let slow = 0;
    for (let fast = 1; fast < data.length; fast++) {
      if (data[fast] !== data[slow]) {
        slow += 1;
        data[slow] = data[fast];
      }
    }
    const out = data.slice(0, slow + 1);
    console.log('dedupe', out.join(','));
    return out;
  }
  let left = 0;
  let right = data.length - 1;
  while (left < right) {
    const sum = data[left] + data[right];
    if (sum === target) {
      console.log('pair', left, right);
      return [left, right];
    }
    if (sum < target) left += 1;
    else right -= 1;
  }
  console.log('pair', 'none');
  return [-1, -1];
}`;

const kmpJs = `function kmp(text, pattern) {
  const next = Array(pattern.length).fill(-1);
  let border = -1;
  for (let i = 1; i < pattern.length; i++) {
    while (border >= 0 && pattern[border + 1] !== pattern[i]) border = next[border];
    if (pattern[border + 1] === pattern[i]) border += 1;
    next[i] = border;
  }
  console.log('next', next.join(','));
  let matched = -1;
  for (let i = 0; i < text.length; i++) {
    while (matched >= 0 && text[i] !== pattern[matched + 1]) matched = next[matched];
    if (text[i] === pattern[matched + 1]) matched += 1;
    if (matched === pattern.length - 1) {
      const index = i - matched;
      console.log('hit', index);
      return { index, next };
    }
  }
  console.log('miss');
  return { index: -1, next };
}`;

const stackJs = `function stackApps(kind, text, tokens) {
  if (kind === 'brackets') {
    const pair = { ')': '(', ']': '[', '}': '{' };
    const stack = [];
    for (const char of text) {
      if (char === '(' || char === '[' || char === '{') stack.push(char);
      else if (pair[char]) {
        if (stack.pop() !== pair[char]) {
          console.log('bad', char);
          return false;
        }
      }
    }
    const ok = stack.length === 0;
    console.log('brackets', ok);
    return ok;
  }
  const stack = [];
  for (const token of tokens) {
    if (token === '+' || token === '-' || token === '*' || token === '/') {
      const right = stack.pop();
      const left = stack.pop();
      let value = left + right;
      if (token === '-') value = left - right;
      if (token === '*') value = left * right;
      if (token === '/') value = left / right;
      stack.push(value);
      console.log(token, value);
    } else stack.push(Number(token));
  }
  console.log('rpn', stack[0]);
  return stack[0];
}`;

const sharedJs = `function sharedStack(cap, ops) {
  const data = Array(cap).fill(null);
  let topL = -1;
  let topR = cap;
  let rejected = 0;
  for (const step of ops) {
    const op = step[0];
    const value = step[1];
    if (op === 'pushL') {
      if (topL + 1 === topR) rejected += 1;
      else data[++topL] = value;
    } else if (op === 'pushR') {
      if (topR - 1 === topL) rejected += 1;
      else data[--topR] = value;
    } else if (op === 'popL' && topL >= 0) topL -= 1;
    else if (op === 'popR' && topR < cap) topR += 1;
    console.log(op, topL, topR);
  }
  return {
    left: data.slice(0, topL + 1),
    right: data.slice(topR).reverse(),
    rejected,
  };
}`;

const queueJs = `function circularQueue(cap, ops) {
  const data = Array(cap).fill(null);
  let front = 0;
  let rear = 0;
  let rejected = 0;
  let underflow = 0;
  for (const step of ops) {
    const op = step[0];
    const value = step[1];
    if (op === 'enq') {
      if ((rear + 1) % cap === front) {
        rejected += 1;
        console.log('full', value);
      } else {
        data[rear] = value;
        rear = (rear + 1) % cap;
        console.log('enq', value);
      }
    } else if (front === rear) {
      underflow += 1;
      console.log('empty');
    } else {
      console.log('deq', data[front]);
      front = (front + 1) % cap;
    }
  }
  const items = [];
  for (let cursor = front; cursor !== rear; cursor = (cursor + 1) % cap) items.push(data[cursor]);
  return { items, rejected, underflow };
}`;

export const linearAlgorithms: AlgoSpec[] = [
  {
    id: 'linked-list',
    title: '单链表基本操作',
    chapter: '线性表',
    entry: 'linkedList',
    argOrder: ['ops'],
    starterJs: linkedJs,
    referenceCpp: `struct Node { int v; Node* next; Node(int x, Node* n): v(x), next(n) {} };
vector<int> linkedList(const vector<pair<string,int>>& ops) {
  Node* head = nullptr;
  for (auto [op, x] : ops) {
    if (op == "head") head = new Node(x, head);
    else if (op == "tail") {
      Node* node = new Node(x, nullptr);
      if (!head) head = node;
      else { Node* p = head; while (p->next) p = p->next; p->next = node; }
    } else {
      Node *prev = nullptr, *p = head;
      while (p && p->v != x) { prev = p; p = p->next; }
      if (!p) continue;
      if (!prev) head = p->next; else prev->next = p->next;
    }
  }
  vector<int> out;
  for (Node* p = head; p; p = p->next) out.push_back(p->v);
  return out;
}`,
    cases: [
      { name: '常规', input: { ops: [['tail', 1], ['head', 0], ['del', 1]] }, expected: [0] },
      { name: '头尾插入', input: { ops: [['tail', 1], ['tail', 2], ['head', 0]] }, expected: [0, 1, 2] },
      { name: '空表删除', input: { ops: [['del', 1]] }, expected: [] },
    ],
  },
  {
    id: 'matrix-pack',
    title: '矩阵压缩与转置',
    chapter: '线性表',
    entry: 'matrixPack',
    argOrder: ['kind', 'matrix', 'rows', 'cols', 'triples'],
    starterJs: matrixJs,
    referenceCpp: `vector<int> packLower(const vector<vector<int>>& a) {
  vector<int> packed;
  for (int i = 0; i < (int)a.size(); ++i)
    for (int j = 0; j <= i; ++j) packed.push_back(a[i][j]);
  return packed;
}
vector<array<int,3>> transpose(int rows, int cols, const vector<array<int,3>>& t) {
  vector<int> count(cols), start(cols), cursor(cols);
  for (auto e : t) count[e[1]]++;
  for (int c = 1; c < cols; ++c) start[c] = start[c - 1] + count[c - 1];
  cursor = start;
  vector<array<int,3>> out(t.size());
  for (auto e : t) out[cursor[e[1]]++] = {e[1], e[0], e[2]};
  return out;
}`,
    cases: [
      { name: '下三角', input: { kind: 'lower', matrix: [[1, 0, 0], [2, 3, 0], [4, 5, 6]] }, expected: [1, 2, 3, 4, 5, 6] },
      { name: '单元素', input: { kind: 'lower', matrix: [[7]] }, expected: [7] },
      {
        name: '三元组转置',
        input: { kind: 'transpose', rows: 3, cols: 3, triples: [[0, 2, 9], [1, 0, 4], [2, 1, 7]] },
        expected: { rows: 3, cols: 3, triples: [[0, 1, 4], [1, 2, 7], [2, 0, 9]] },
      },
    ],
  },
  {
    id: 'two-pointers',
    title: '双指针',
    chapter: '线性表',
    entry: 'twoPointers',
    argOrder: ['kind', 'list', 'target'],
    starterJs: pointerJs,
    referenceCpp: `vector<int> reverseList(vector<int> a) {
  for (int i = 0, j = (int)a.size() - 1; i < j; ++i, --j) swap(a[i], a[j]);
  return a;
}
vector<int> dedupe(vector<int> a) {
  if (a.empty()) return a;
  int slow = 0;
  for (int fast = 1; fast < (int)a.size(); ++fast)
    if (a[fast] != a[slow]) a[++slow] = a[fast];
  a.resize(slow + 1);
  return a;
}
pair<int,int> twoSum(const vector<int>& a, int target) {
  int i = 0, j = (int)a.size() - 1;
  while (i < j) {
    int sum = a[i] + a[j];
    if (sum == target) return {i, j};
    if (sum < target) ++i; else --j;
  }
  return {-1, -1};
}`,
    cases: [
      { name: '逆置', input: { kind: 'reverse', list: [1, 2, 3, 4] }, expected: [4, 3, 2, 1] },
      { name: '去重', input: { kind: 'dedupe', list: [1, 1, 2, 2, 3] }, expected: [1, 2, 3] },
      { name: '有序配对', input: { kind: 'pair', list: [1, 2, 4, 7], target: 6 }, expected: [1, 2] },
    ],
  },
  {
    id: 'kmp',
    title: 'KMP 模式匹配',
    chapter: '线性表',
    entry: 'kmp',
    argOrder: ['text', 'pattern'],
    starterJs: kmpJs,
    referenceCpp: `void getNext(vector<int>& next, const string& s) {
  int j = -1;
  next[0] = j;
  for (int i = 1; i < (int)s.size(); ++i) {
    while (j >= 0 && s[j + 1] != s[i]) j = next[j];
    if (s[j + 1] == s[i]) ++j;
    next[i] = j;
  }
}
int findStr(const string& s, const string& need) {
  if (need.empty()) return 0;
  vector<int> next(need.size());
  getNext(next, need);
  int pos = -1;
  for (int i = 0; i < (int)s.size(); ++i) {
    while (pos >= 0 && s[i] != need[pos + 1]) pos = next[pos];
    if (s[i] == need[pos + 1]) ++pos;
    if (pos == (int)need.size() - 1) return i - pos;
  }
  return -1;
}`,
    cases: [
      { name: '命中', input: { text: 'ababcabcacbab', pattern: 'abcac' }, expected: { index: 5, next: [-1, -1, -1, 0, -1] } },
      { name: '重叠', input: { text: 'aaaa', pattern: 'aa' }, expected: { index: 0, next: [-1, 0] } },
      { name: '失配', input: { text: 'abc', pattern: 'd' }, expected: { index: -1, next: [-1] } },
    ],
  },
  {
    id: 'stack-apps',
    title: '栈的应用',
    chapter: '线性表',
    entry: 'stackApps',
    argOrder: ['kind', 'text', 'tokens'],
    starterJs: stackJs,
    referenceCpp: `bool brackets(const string& s) {
  string stack;
  for (char c : s) {
    if (c == '(' || c == '[' || c == '{') stack.push_back(c);
    else if (c == ')' || c == ']' || c == '}') {
      if (stack.empty()) return false;
      char o = stack.back(); stack.pop_back();
      if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return false;
    }
  }
  return stack.empty();
}
int rpn(const vector<string>& tokens) {
  vector<int> stack;
  for (const string& token : tokens) {
    if (token.size() == 1 && string("+-*/").find(token[0]) != string::npos) {
      int b = stack.back(); stack.pop_back();
      int a = stack.back(); stack.pop_back();
      if (token == "+") stack.push_back(a + b);
      if (token == "-") stack.push_back(a - b);
      if (token == "*") stack.push_back(a * b);
      if (token == "/") stack.push_back(a / b);
    } else stack.push_back(stoi(token));
  }
  return stack.back();
}`,
    cases: [
      { name: '括号匹配', input: { kind: 'brackets', text: '{[()]}' }, expected: true },
      { name: '括号交叉', input: { kind: 'brackets', text: '([)]' }, expected: false },
      { name: '逆波兰', input: { kind: 'rpn', tokens: ['2', '1', '+', '3', '*'] }, expected: 9 },
    ],
  },
  {
    id: 'shared-stack',
    title: '共享栈',
    chapter: '线性表',
    entry: 'sharedStack',
    argOrder: ['cap', 'ops'],
    starterJs: sharedJs,
    referenceCpp: `struct Shared {
  vector<int> data; int topL, topR, rejected;
};
Shared runShared(int cap, const vector<pair<string,int>>& ops) {
  Shared s{{vector<int>(cap)}, -1, cap, 0};
  for (auto [op, x] : ops) {
    if (op == "pushL") { if (s.topL + 1 == s.topR) s.rejected++; else s.data[++s.topL] = x; }
    else if (op == "pushR") { if (s.topR - 1 == s.topL) s.rejected++; else s.data[--s.topR] = x; }
    else if (op == "popL" && s.topL >= 0) s.topL--;
    else if (op == "popR" && s.topR < cap) s.topR++;
  }
  return s;
}`,
    cases: [
      {
        name: '两端汇合',
        input: { cap: 5, ops: [['pushL', 1], ['pushL', 2], ['pushR', 9], ['pushR', 8], ['pushL', 3], ['pushL', 4]] },
        expected: { left: [1, 2, 3], right: [9, 8], rejected: 1 },
      },
      {
        name: '容量为 2',
        input: { cap: 2, ops: [['pushL', 1], ['pushR', 2], ['pushL', 3]] },
        expected: { left: [1], right: [2], rejected: 1 },
      },
    ],
  },
  {
    id: 'circular-queue',
    title: '循环队列',
    chapter: '线性表',
    entry: 'circularQueue',
    argOrder: ['cap', 'ops'],
    starterJs: queueJs,
    referenceCpp: `struct Queue { vector<int> items; int rejected, underflow; };
Queue runQueue(int cap, const vector<pair<string,int>>& ops) {
  vector<int> data(cap);
  int front = 0, rear = 0, rejected = 0, underflow = 0;
  for (auto [op, x] : ops) {
    if (op == "enq") {
      if ((rear + 1) % cap == front) rejected++;
      else { data[rear] = x; rear = (rear + 1) % cap; }
    } else if (front == rear) underflow++;
    else front = (front + 1) % cap;
  }
  vector<int> items;
  for (int i = front; i != rear; i = (i + 1) % cap) items.push_back(data[i]);
  return {items, rejected, underflow};
}`,
    cases: [
      {
        name: '牺牲一个空位',
        input: { cap: 4, ops: [['enq', 1], ['enq', 2], ['enq', 3], ['enq', 4], ['deq'], ['enq', 5]] },
        expected: { items: [2, 3, 5], rejected: 1, underflow: 0 },
      },
      {
        name: '空队出队',
        input: { cap: 4, ops: [['deq'], ['enq', 1]] },
        expected: { items: [1], rejected: 0, underflow: 1 },
      },
    ],
  },
];
