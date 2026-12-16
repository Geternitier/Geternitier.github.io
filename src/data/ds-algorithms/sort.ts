import type { AlgoSpec } from './types';

const insertionJs = `function insertion(kind, list) {
  const data = list.slice();
  let compares = 0;
  for (let i = 1; i < data.length; i++) {
    const value = data[i];
    let slot = i;
    if (kind === 'binary') {
      let low = 0;
      let high = i;
      while (low < high) {
        const mid = (low + high) >> 1;
        compares += 1;
        if (data[mid] <= value) low = mid + 1;
        else high = mid;
      }
      slot = low;
      for (let j = i; j > slot; j--) data[j] = data[j - 1];
    } else {
      slot = i - 1;
      while (slot >= 0) {
        compares += 1;
        if (data[slot] > value) {
          data[slot + 1] = data[slot];
          slot -= 1;
        } else break;
      }
      slot += 1;
    }
    data[slot] = value;
    console.log('step', data.join(','));
  }
  return { sorted: data, compares };
}`;

const shellJs = `function shell(list) {
  const data = list.slice();
  const gaps = [];
  for (let gap = data.length >> 1; gap > 0; gap >>= 1) {
    gaps.push(gap);
    for (let i = gap; i < data.length; i++) {
      const value = data[i];
      let j = i;
      while (j >= gap && data[j - gap] > value) {
        data[j] = data[j - gap];
        j -= gap;
      }
      data[j] = value;
    }
    console.log('gap', gap, data.join(','));
  }
  return { sorted: data, gaps };
}`;

const bubbleJs = `function bubble(list) {
  const data = list.slice();
  let swaps = 0;
  for (let pass = 0; pass < data.length; pass++) {
    let moved = false;
    for (let j = 0; j < data.length - 1 - pass; j++) {
      if (data[j] > data[j + 1]) {
        const temp = data[j];
        data[j] = data[j + 1];
        data[j + 1] = temp;
        swaps += 1;
        moved = true;
      }
    }
    console.log('pass', pass, data.join(','));
    if (!moved) break;
  }
  return { sorted: data, swaps };
}`;

const quickJs = `function quick(list) {
  const data = list.slice();
  function partition(low, high) {
    const pivot = data[high];
    let slot = low;
    for (let j = low; j < high; j++) {
      if (data[j] < pivot) {
        const temp = data[slot];
        data[slot] = data[j];
        data[j] = temp;
        slot += 1;
      }
    }
    const temp = data[slot];
    data[slot] = data[high];
    data[high] = temp;
    console.log('pivot', pivot);
    return slot;
  }
  function sort(low, high) {
    if (low >= high) return;
    const mid = partition(low, high);
    sort(low, mid - 1);
    sort(mid + 1, high);
  }
  sort(0, data.length - 1);
  return data;
}`;

const selectJs = `function selection(list) {
  const data = list.slice();
  let swaps = 0;
  for (let i = 0; i < data.length; i++) {
    let best = i;
    for (let j = i + 1; j < data.length; j++) if (data[j] < data[best]) best = j;
    if (best !== i) {
      const temp = data[i];
      data[i] = data[best];
      data[best] = temp;
      swaps += 1;
    }
    console.log('pick', data[i]);
  }
  return { sorted: data, swaps };
}`;

const heapJs = `function heap(list) {
  const data = list.slice();
  const sink = (index, size) => {
    while (true) {
      let best = index;
      const left = index * 2 + 1;
      const right = left + 1;
      if (left < size && data[left] > data[best]) best = left;
      if (right < size && data[right] > data[best]) best = right;
      if (best === index) break;
      const temp = data[index];
      data[index] = data[best];
      data[best] = temp;
      index = best;
    }
  };
  for (let i = (data.length >> 1) - 1; i >= 0; i--) sink(i, data.length);
  const built = data.slice();
  console.log('built', built.join(','));
  for (let end = data.length - 1; end > 0; end--) {
    const temp = data[0];
    data[0] = data[end];
    data[end] = temp;
    sink(0, end);
  }
  return { sorted: data, built };
}`;

const mergeJs = `function mergeSort(list) {
  const data = list.slice();
  let passes = 0;
  function rec(low, high) {
    if (high - low <= 1) return;
    const mid = (low + high) >> 1;
    rec(low, mid);
    rec(mid, high);
    const merged = [];
    let i = low;
    let j = mid;
    while (i < mid || j < high) {
      if (j >= high || (i < mid && data[i] <= data[j])) merged.push(data[i++]);
      else merged.push(data[j++]);
    }
    for (let k = 0; k < merged.length; k++) data[low + k] = merged[k];
    passes += 1;
    console.log('merge', merged.join(','));
  }
  rec(0, data.length);
  return { sorted: data, passes };
}`;

const radixJs = `function radix(list) {
  let data = list.slice();
  let max = 0;
  for (const value of data) if (value > max) max = value;
  console.log('max', max);
  for (let exp = 1; Math.floor(max / exp) > 0; exp = exp * 10) {
    const buckets = Array.from({ length: 10 }, () => []);
    for (const value of data) {
      const digit = Math.floor(value / exp) % 10;
      buckets[digit].push(value);
    }
    data = [];
    for (const bucket of buckets) {
      for (const value of bucket) data.push(value);
    }
    console.log('exp', exp, data.join(','));
  }
  return data;
}`;

const countJs = `function counting(items) {
  let max = 0;
  for (const item of items) if (item.k > max) max = item.k;
  const count = Array(max + 1).fill(0);
  for (const item of items) count[item.k] += 1;
  for (let i = 1; i < count.length; i++) count[i] += count[i - 1];
  console.log('prefix', count.join(','));
  const out = Array(items.length);
  for (let i = items.length - 1; i >= 0; i--) {
    const key = items[i].k;
    count[key] -= 1;
    out[count[key]] = items[i];
  }
  console.log('stable', out.map((item) => item.id).join(','));
  return out;
}`;

const replaceJs = `function replacement(memory, list) {
  const heap = [];
  const pending = [];
  let cursor = 0;
  const runs = [];
  let current = [];
  const push = (bucket, value) => {
    bucket.push(value);
    bucket.sort((a, b) => a - b);
  };
  while (heap.length < memory && cursor < list.length) push(heap, list[cursor++]);
  while (heap.length || pending.length) {
    if (!heap.length) {
      if (current.length) runs.push(current);
      current = [];
      while (pending.length) push(heap, pending.shift());
    }
    const value = heap.shift();
    current.push(value);
    console.log('out', value);
    if (cursor < list.length) {
      const next = list[cursor++];
      if (next >= value) push(heap, next);
      else push(pending, next);
    }
  }
  if (current.length) runs.push(current);
  return runs;
}`;

const optimalJs = `function optimal(k, runs) {
  const remainder = (runs.length - 1) % (k - 1);
  const pad = remainder === 0 ? 0 : (k - 1) - remainder;
  const heap = runs.slice();
  for (let i = 0; i < pad; i++) heap.push(0);
  heap.sort((a, b) => a - b);
  let wpl = 0;
  while (heap.length > 1) {
    const take = Math.min(k, heap.length);
    let sum = 0;
    const picked = heap.splice(0, take);
    for (const value of picked) sum += value;
    wpl += sum;
    let index = 0;
    while (index < heap.length && heap[index] < sum) index += 1;
    heap.splice(index, 0, sum);
    console.log('merge', picked.join('+'), sum);
  }
  return { wpl, root: heap[0] };
}`;

const loserJs = `function loser(runs) {
  const k = runs.length;
  const pos = Array(k).fill(0);
  const keys = runs.map((run) => run.length ? run[0] : Infinity);
  keys[k] = -Infinity;
  const tree = Array(k).fill(k);
  function adjust(slot) {
    let parent = (slot + k) >> 1;
    while (parent > 0) {
      if (keys[slot] > keys[tree[parent]]) {
        const temp = slot;
        slot = tree[parent];
        tree[parent] = temp;
      }
      parent >>= 1;
    }
    tree[0] = slot;
  }
  for (let i = k - 1; i >= 0; i--) adjust(i);
  const merged = [];
  while (tree[0] < k && keys[tree[0]] !== Infinity) {
    const slot = tree[0];
    merged.push(keys[slot]);
    console.log('out', keys[slot]);
    pos[slot] += 1;
    keys[slot] = pos[slot] < runs[slot].length ? runs[slot][pos[slot]] : Infinity;
    adjust(slot);
  }
  return merged;
}`;

const cppSort = `void insertion(vector<int>& a) {
  for (int i = 1; i < (int)a.size(); ++i) {
    int x = a[i], j = i - 1;
    while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; --j; }
    a[j + 1] = x;
  }
}`;

export const sortAlgorithms: AlgoSpec[] = [
  {
    id: 'insertion-sort', title: '插入排序', chapter: '排序', entry: 'insertion', argOrder: ['kind', 'list'],
    starterJs: insertionJs, referenceCpp: cppSort,
    cases: [
      { name: '直接插入', input: { kind: 'direct', list: [5, 2, 4, 1] }, expected: { sorted: [1, 2, 4, 5], compares: 6 } },
      { name: '二分插入', input: { kind: 'binary', list: [5, 2, 4, 1] }, expected: { sorted: [1, 2, 4, 5], compares: 5 } },
      { name: '已排序', input: { kind: 'direct', list: [1, 2, 3] }, expected: { sorted: [1, 2, 3], compares: 2 } },
    ],
  },
  {
    id: 'shell-sort', title: '希尔排序', chapter: '排序', entry: 'shell', argOrder: ['list'],
    starterJs: shellJs,
    referenceCpp: `void shell(vector<int>& a) {
  for (int gap = (int)a.size() / 2; gap > 0; gap /= 2)
    for (int i = gap; i < (int)a.size(); ++i) {
      int x = a[i], j = i;
      while (j >= gap && a[j - gap] > x) { a[j] = a[j - gap]; j -= gap; }
      a[j] = x;
    }
}`,
    cases: [
      { name: '逆序', input: { list: [9, 8, 7, 6, 5] }, expected: { sorted: [5, 6, 7, 8, 9], gaps: [2, 1] } },
      { name: '已排序', input: { list: [1, 2, 3, 4] }, expected: { sorted: [1, 2, 3, 4], gaps: [2, 1] } },
    ],
  },
  {
    id: 'bubble-sort', title: '冒泡排序', chapter: '排序', entry: 'bubble', argOrder: ['list'],
    starterJs: bubbleJs,
    referenceCpp: `void bubble(vector<int>& a) {
  for (int i = 0; i < (int)a.size(); ++i) {
    bool moved = false;
    for (int j = 0; j + 1 + i < (int)a.size(); ++j)
      if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); moved = true; }
    if (!moved) break;
  }
}`,
    cases: [
      { name: '常规', input: { list: [5, 1, 4, 2] }, expected: { sorted: [1, 2, 4, 5], swaps: 4 } },
      { name: '已排序', input: { list: [1, 2, 3] }, expected: { sorted: [1, 2, 3], swaps: 0 } },
    ],
  },
  {
    id: 'quick-sort', title: '快速排序', chapter: '排序', entry: 'quick', argOrder: ['list'],
    starterJs: quickJs,
    referenceCpp: `int partition(vector<int>& a, int low, int high) {
  int pivot = a[high], slot = low;
  for (int j = low; j < high; ++j) if (a[j] < pivot) swap(a[slot++], a[j]);
  swap(a[slot], a[high]);
  return slot;
}
void quickSort(vector<int>& a, int low, int high) {
  if (low >= high) return;
  int mid = partition(a, low, high);
  quickSort(a, low, mid - 1);
  quickSort(a, mid + 1, high);
}`,
    cases: [
      { name: '常规', input: { list: [5, 3, 8, 4, 2] }, expected: [2, 3, 4, 5, 8] },
      { name: '重复', input: { list: [2, 2, 1, 2] }, expected: [1, 2, 2, 2] },
      { name: '单元素', input: { list: [7] }, expected: [7] },
    ],
  },
  {
    id: 'selection-sort', title: '简单选择排序', chapter: '排序', entry: 'selection', argOrder: ['list'],
    starterJs: selectJs,
    referenceCpp: `void selection(vector<int>& a) {
  for (int i = 0; i < (int)a.size(); ++i) {
    int best = i;
    for (int j = i + 1; j < (int)a.size(); ++j) if (a[j] < a[best]) best = j;
    if (best != i) swap(a[i], a[best]);
  }
}`,
    cases: [
      { name: '常规', input: { list: [5, 1, 4, 2] }, expected: { sorted: [1, 2, 4, 5], swaps: 2 } },
      { name: '已排序', input: { list: [1, 2, 3] }, expected: { sorted: [1, 2, 3], swaps: 0 } },
    ],
  },
  {
    id: 'heap-sort', title: '堆排序', chapter: '排序', entry: 'heap', argOrder: ['list'], visualizer: 'heap',
    starterJs: heapJs,
    referenceCpp: `void sink(vector<int>& a, int i, int size) {
  while (true) {
    int best = i, l = i * 2 + 1, r = l + 1;
    if (l < size && a[l] > a[best]) best = l;
    if (r < size && a[r] > a[best]) best = r;
    if (best == i) break;
    swap(a[i], a[best]);
    i = best;
  }
}
void heapSort(vector<int>& a) {
  for (int i = (int)a.size() / 2 - 1; i >= 0; --i) sink(a, i, (int)a.size());
  for (int end = (int)a.size() - 1; end > 0; --end) { swap(a[0], a[end]); sink(a, 0, end); }
}`,
    cases: [
      { name: '常规', input: { list: [3, 1, 4, 2] }, expected: { sorted: [1, 2, 3, 4], built: [4, 2, 3, 1] } },
      { name: '逆序', input: { list: [3, 2, 1] }, expected: { sorted: [1, 2, 3], built: [3, 2, 1] } },
    ],
  },
  {
    id: 'merge-sort', title: '二路归并排序', chapter: '排序', entry: 'mergeSort', argOrder: ['list'],
    starterJs: mergeJs,
    referenceCpp: `void mergeRange(vector<int>& a, int low, int mid, int high, vector<int>& buf) {
  int i = low, j = mid, k = 0;
  while (i < mid || j < high) {
    if (j >= high || (i < mid && a[i] <= a[j])) buf[k++] = a[i++];
    else buf[k++] = a[j++];
  }
  for (int t = 0; t < k; ++t) a[low + t] = buf[t];
}`,
    cases: [
      { name: '常规', input: { list: [5, 2, 4, 1] }, expected: { sorted: [1, 2, 4, 5], passes: 3 } },
      { name: '已排序', input: { list: [1, 2, 3, 4] }, expected: { sorted: [1, 2, 3, 4], passes: 3 } },
    ],
  },
  {
    id: 'radix-sort', title: '基数排序', chapter: '排序', entry: 'radix', argOrder: ['list'],
    starterJs: radixJs,
    referenceCpp: `void radix(vector<int>& a) {
  int maxValue = 0;
  for (int x : a) maxValue = max(maxValue, x);
  for (int exp = 1; maxValue / exp > 0; exp *= 10) {
    vector<vector<int>> buckets(10);
    for (int x : a) buckets[(x / exp) % 10].push_back(x);
    a.clear();
    for (auto& bucket : buckets) for (int x : bucket) a.push_back(x);
  }
}`,
    cases: [
      { name: '常规', input: { list: [170, 45, 75, 90, 2] }, expected: [2, 45, 75, 90, 170] },
      { name: '含零', input: { list: [0, 10, 2] }, expected: [0, 2, 10] },
    ],
  },
  {
    id: 'counting-sort', title: '计数排序', chapter: '排序', entry: 'counting', argOrder: ['items'],
    starterJs: countJs,
    referenceCpp: `vector<pair<int,char>> counting(const vector<pair<int,char>>& items) {
  int maxKey = 0;
  for (auto item : items) maxKey = max(maxKey, item.first);
  vector<int> count(maxKey + 1);
  for (auto item : items) count[item.first]++;
  for (int i = 1; i <= maxKey; ++i) count[i] += count[i - 1];
  vector<pair<int,char>> out(items.size());
  for (int i = (int)items.size() - 1; i >= 0; --i) out[--count[items[i].first]] = items[i];
  return out;
}`,
    cases: [
      {
        name: '稳定',
        input: { items: [{ k: 2, id: 'a' }, { k: 1, id: 'b' }, { k: 2, id: 'c' }] },
        expected: [{ k: 1, id: 'b' }, { k: 2, id: 'a' }, { k: 2, id: 'c' }],
      },
      { name: '单元素', input: { items: [{ k: 1, id: 'a' }] }, expected: [{ k: 1, id: 'a' }] },
    ],
  },
  {
    id: 'replacement-select', title: '置换选择', chapter: '排序', entry: 'replacement', argOrder: ['memory', 'list'],
    starterJs: replaceJs,
    referenceCpp: `vector<vector<int>> replacement(int memory, const vector<int>& list) {
  priority_queue<int, vector<int>, greater<int>> heap, pending;
  vector<vector<int>> runs;
  vector<int> current;
  size_t i = 0;
  while ((int)heap.size() < memory && i < list.size()) heap.push(list[i++]);
  while (!heap.empty() || !pending.empty()) {
    if (heap.empty()) { if (!current.empty()) runs.push_back(current); current.clear(); while (!pending.empty()) { heap.push(pending.top()); pending.pop(); } }
    int value = heap.top(); heap.pop();
    current.push_back(value);
    if (i < list.size()) { int next = list[i++]; if (next >= value) heap.push(next); else pending.push(next); }
  }
  if (!current.empty()) runs.push_back(current);
  return runs;
}`,
    cases: [
      { name: '两趟', input: { memory: 3, list: [6, 5, 3, 8, 7, 1, 4, 9, 2] }, expected: [[3, 5, 6, 7, 8, 9], [1, 2, 4]] },
      { name: '内存足够', input: { memory: 5, list: [3, 1, 2] }, expected: [[1, 2, 3]] },
    ],
  },
  {
    id: 'optimal-merge', title: '最佳归并树', chapter: '排序', entry: 'optimal', argOrder: ['k', 'runs'], visualizer: 'heap',
    starterJs: optimalJs,
    referenceCpp: `int optimal(int k, vector<int> runs) {
  int rem = ((int)runs.size() - 1) % (k - 1);
  if (rem) runs.insert(runs.end(), k - 1 - rem, 0);
  priority_queue<int, vector<int>, greater<int>> heap(runs.begin(), runs.end());
  int wpl = 0;
  while (heap.size() > 1) {
    int sum = 0, take = min(k, (int)heap.size());
    for (int i = 0; i < take; ++i) { sum += heap.top(); heap.pop(); }
    wpl += sum;
    heap.push(sum);
  }
  return wpl;
}`,
    cases: [
      { name: '三路', input: { k: 3, runs: [2, 3, 6, 9, 12, 17, 18, 24] }, expected: { wpl: 163, root: 91 } },
      { name: '二路', input: { k: 2, runs: [1, 2, 3] }, expected: { wpl: 9, root: 6 } },
    ],
  },
  {
    id: 'loser-tree', title: '败者树', chapter: '排序', entry: 'loser', argOrder: ['runs'], visualizer: 'heap',
    starterJs: loserJs,
    referenceCpp: `void adjust(vector<int>& tree, vector<int>& keys, int k, int slot) {
  for (int parent = (slot + k) / 2; parent > 0; parent /= 2) {
    if (keys[slot] > keys[tree[parent]]) swap(slot, tree[parent]);
  }
  tree[0] = slot;
}
vector<int> loserMerge(const vector<vector<int>>& runs) {
  int k = (int)runs.size();
  vector<int> pos(k), keys(k + 1), tree(k, k);
  for (int i = 0; i < k; ++i) keys[i] = runs[i].empty() ? INT_MAX : runs[i][0];
  keys[k] = INT_MIN;
  for (int i = k - 1; i >= 0; --i) adjust(tree, keys, k, i);
  vector<int> out;
  while (tree[0] < k && keys[tree[0]] != INT_MAX) {
    int slot = tree[0];
    out.push_back(keys[slot]);
    if (++pos[slot] < (int)runs[slot].size()) keys[slot] = runs[slot][pos[slot]];
    else keys[slot] = INT_MAX;
    adjust(tree, keys, k, slot);
  }
  return out;
}`,
    cases: [
      { name: '三路', input: { runs: [[1, 4, 7], [2, 5], [3, 6, 8]] }, expected: [1, 2, 3, 4, 5, 6, 7, 8] },
      { name: '两路', input: { runs: [[1], [2]] }, expected: [1, 2] },
    ],
  },
];
