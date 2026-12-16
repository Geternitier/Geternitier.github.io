import type { AlgoSpec } from './types';

const adj = `function neighbors(n, edges, directed) {
  const graph = Array.from({ length: n }, () => []);
  for (const edge of edges) {
    graph[edge[0]].push({ v: edge[1], w: edge.length > 2 ? edge[2] : 1 });
    if (!directed) graph[edge[1]].push({ v: edge[0], w: edge.length > 2 ? edge[2] : 1 });
  }
  for (const row of graph) row.sort((a, b) => a.v - b.v);
  return graph;
}`;

const dfsJs = `${adj}
function dfs(n, edges, start) {
  const graph = neighbors(n, edges, false);
  const seen = Array(n).fill(false);
  const order = [];
  const walk = (u) => {
    seen[u] = true;
    order.push(u);
    console.log('visit', u);
    for (const edge of graph[u]) if (!seen[edge.v]) walk(edge.v);
  };
  walk(start);
  return { order };
}`;

const bfsJs = `${adj}
function bfs(n, edges, start) {
  const graph = neighbors(n, edges, false);
  const dist = Array(n).fill(null);
  const order = [];
  const queue = [start];
  dist[start] = 0;
  while (queue.length) {
    const u = queue.shift();
    order.push(u);
    console.log('visit', u, dist[u]);
    for (const edge of graph[u]) if (dist[edge.v] === null) {
      dist[edge.v] = dist[u] + 1;
      queue.push(edge.v);
    }
  }
  return { order, dist };
}`;

const primJs = `${adj}
function prim(n, edges) {
  const graph = neighbors(n, edges, false);
  const seen = Array(n).fill(false);
  seen[0] = true;
  const picked = [];
  let cost = 0;
  for (let count = 1; count < n; count++) {
    let best = null;
    for (let u = 0; u < n; u++) if (seen[u]) {
      for (const edge of graph[u]) if (!seen[edge.v]) {
        const candidate = { u, v: edge.v, w: edge.w };
        if (!best || candidate.w < best.w || (candidate.w === best.w && (candidate.u < best.u || (candidate.u === best.u && candidate.v < best.v)))) best = candidate;
      }
    }
    seen[best.v] = true;
    const side = best.u < best.v ? [best.u, best.v, best.w] : [best.v, best.u, best.w];
    picked.push(side);
    cost += best.w;
    console.log('take', side.join('-'));
  }
  return { edges: picked, cost };
}`;

const kruskalJs = `function kruskal(n, edges) {
  const sorted = edges.map((edge) => [edge[0], edge[1], edge[2]]).sort((a, b) => a[2] - b[2] || a[0] - b[0] || a[1] - b[1]);
  const parent = Array.from({ length: n }, (_, index) => index);
  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
  const picked = [];
  let cost = 0;
  for (const edge of sorted) {
    const left = find(edge[0]);
    const right = find(edge[1]);
    if (left === right) continue;
    parent[left] = right;
    const side = edge[0] < edge[1] ? [edge[0], edge[1], edge[2]] : [edge[1], edge[0], edge[2]];
    picked.push(side);
    cost += edge[2];
    console.log('take', side.join('-'));
    if (picked.length === n - 1) break;
  }
  return { edges: picked, cost };
}`;

const dijkstraJs = `${adj}
function dijkstra(n, edges, start) {
  const graph = neighbors(n, edges, true);
  const dist = Array(n).fill(null);
  const prev = Array(n).fill(null);
  const used = Array(n).fill(false);
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!used[i] && dist[i] !== null && (u < 0 || dist[i] < dist[u])) u = i;
    }
    if (u < 0) break;
    used[u] = true;
    console.log('fix', u, dist[u]);
    for (const edge of graph[u]) {
      const next = dist[u] + edge.w;
      if (dist[edge.v] === null || next < dist[edge.v]) {
        dist[edge.v] = next;
        prev[edge.v] = u;
      }
    }
  }
  return { dist, prev };
}`;

const floydJs = `function floyd(n, edges) {
  const dist = Array.from({ length: n }, () => Array(n).fill(null));
  for (let i = 0; i < n; i++) dist[i][i] = 0;
  for (const edge of edges) {
    if (dist[edge[0]][edge[1]] === null || edge[2] < dist[edge[0]][edge[1]]) dist[edge[0]][edge[1]] = edge[2];
  }
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) if (dist[i][k] !== null) {
      for (let j = 0; j < n; j++) if (dist[k][j] !== null) {
        const next = dist[i][k] + dist[k][j];
        if (dist[i][j] === null || next < dist[i][j]) dist[i][j] = next;
      }
    }
    console.log('k', k);
  }
  return dist;
}`;

const topoJs = `function topo(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  const indeg = Array(n).fill(0);
  for (const edge of edges) {
    graph[edge[0]].push(edge[1]);
    indeg[edge[1]] += 1;
  }
  const ready = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) ready.push(i);
  const order = [];
  while (ready.length) {
    ready.sort((a, b) => a - b);
    const u = ready.shift();
    order.push(u);
    console.log('out', u);
    for (const v of graph[u]) {
      indeg[v] -= 1;
      if (indeg[v] === 0) ready.push(v);
    }
  }
  return { order: order.length === n ? order : null };
}`;

const aoeJs = `function aoe(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  const indeg = Array(n).fill(0);
  for (const edge of edges) {
    graph[edge[0]].push({ v: edge[1], w: edge[2] });
    indeg[edge[1]] += 1;
  }
  const ready = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) ready.push(i);
  const order = [];
  while (ready.length) {
    ready.sort((a, b) => a - b);
    const u = ready.shift();
    order.push(u);
    for (const edge of graph[u]) if (--indeg[edge.v] === 0) ready.push(edge.v);
  }
  const ve = Array(n).fill(0);
  for (const u of order) for (const edge of graph[u]) ve[edge.v] = Math.max(ve[edge.v], ve[u] + edge.w);
  const vl = Array(n).fill(ve[n - 1]);
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    for (const edge of graph[u]) vl[u] = Math.min(vl[u], vl[edge.v] - edge.w);
  }
  const critical = [];
  for (const edge of edges) {
    const early = ve[edge[0]];
    const late = vl[edge[1]] - edge[2];
    if (late - early === 0) critical.push([edge[0], edge[1], edge[2]]);
  }
  console.log('len', ve[n - 1]);
  return { length: ve[n - 1], ve, vl, critical };
}`;

const mst = [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 6], [2, 3, 3]];

export const graphAlgorithms: AlgoSpec[] = [
  {
    id: 'dfs', title: '深度优先搜索', chapter: '图', entry: 'dfs', argOrder: ['n', 'edges', 'start'], visualizer: 'graph',
    starterJs: dfsJs,
    referenceCpp: `void dfs(const vector<vector<int>>& g, int u, vector<int>& seen, vector<int>& order) {
  seen[u] = 1;
  order.push_back(u);
  for (int v : g[u]) if (!seen[v]) dfs(g, v, seen, order);
}`,
    cases: [
      { name: '连通图', input: { n: 5, edges: [[0, 1], [0, 2], [1, 3], [2, 4]], start: 0 }, expected: { order: [0, 1, 3, 2, 4] } },
      { name: '三角形', input: { n: 3, edges: [[0, 1], [1, 2], [2, 0]], start: 0 }, expected: { order: [0, 1, 2] } },
    ],
  },
  {
    id: 'bfs', title: '广度优先搜索', chapter: '图', entry: 'bfs', argOrder: ['n', 'edges', 'start'], visualizer: 'graph',
    starterJs: bfsJs,
    referenceCpp: `pair<vector<int>, vector<int>> bfs(const vector<vector<int>>& g, int start) {
  int n = (int)g.size();
  vector<int> dist(n, -1), order;
  queue<int> q;
  dist[start] = 0;
  q.push(start);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : g[u]) if (dist[v] < 0) { dist[v] = dist[u] + 1; q.push(v); }
  }
  return {order, dist};
}`,
    cases: [
      { name: '无权最短路', input: { n: 5, edges: [[0, 1], [0, 2], [1, 3], [2, 4]], start: 0 }, expected: { order: [0, 1, 2, 3, 4], dist: [0, 1, 1, 2, 2] } },
      { name: '不可达', input: { n: 3, edges: [[0, 1]], start: 0 }, expected: { order: [0, 1], dist: [0, 1, null] } },
    ],
  },
  {
    id: 'prim', title: 'Prim 最小生成树', chapter: '图', entry: 'prim', argOrder: ['n', 'edges'], visualizer: 'graph',
    starterJs: primJs,
    referenceCpp: `int prim(const vector<vector<pair<int,int>>>& g) {
  int n = (int)g.size(), cost = 0;
  vector<int> seen(n);
  seen[0] = 1;
  for (int taken = 1; taken < n; ++taken) {
    int bu = -1, bv = -1, bw = 0;
    for (int u = 0; u < n; ++u) if (seen[u]) for (auto [v, w] : g[u]) if (!seen[v]) {
      if (bu < 0 || w < bw) { bu = u; bv = v; bw = w; }
    }
    seen[bv] = 1;
    cost += bw;
  }
  return cost;
}`,
    cases: [
      { name: '常规', input: { n: 4, edges: mst }, expected: { edges: [[0, 1, 1], [1, 2, 2], [2, 3, 3]], cost: 6 } },
      { name: '三点', input: { n: 3, edges: [[0, 1, 5], [1, 2, 1], [0, 2, 2]] }, expected: { edges: [[0, 2, 2], [1, 2, 1]], cost: 3 } },
    ],
  },
  {
    id: 'kruskal', title: 'Kruskal 最小生成树', chapter: '图', entry: 'kruskal', argOrder: ['n', 'edges'], visualizer: 'graph',
    starterJs: kruskalJs,
    referenceCpp: `int kruskal(int n, vector<array<int,3>> edges) {
  sort(edges.begin(), edges.end(), [](auto a, auto b) { return a[2] < b[2]; });
  vector<int> parent(n);
  iota(parent.begin(), parent.end(), 0);
  function<int(int)> find = [&](int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); };
  int cost = 0, used = 0;
  for (auto e : edges) {
    int a = find(e[0]), b = find(e[1]);
    if (a == b) continue;
    parent[a] = b;
    cost += e[2];
    if (++used == n - 1) break;
  }
  return cost;
}`,
    cases: [
      { name: '常规', input: { n: 4, edges: mst }, expected: { edges: [[0, 1, 1], [1, 2, 2], [2, 3, 3]], cost: 6 } },
      { name: '三点', input: { n: 3, edges: [[0, 1, 5], [1, 2, 1], [0, 2, 2]] }, expected: { edges: [[1, 2, 1], [0, 2, 2]], cost: 3 } },
    ],
  },
  {
    id: 'dijkstra', title: 'Dijkstra 最短路', chapter: '图', entry: 'dijkstra', argOrder: ['n', 'edges', 'start'], visualizer: 'graph',
    starterJs: dijkstraJs,
    referenceCpp: `vector<int> dijkstra(const vector<vector<pair<int,int>>>& g, int start) {
  int n = (int)g.size();
  const int INF = 1e9;
  vector<int> dist(n, INF), used(n);
  dist[start] = 0;
  for (int round = 0; round < n; ++round) {
    int u = -1;
    for (int i = 0; i < n; ++i) if (!used[i] && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0 || dist[u] >= INF) break;
    used[u] = 1;
    for (auto [v, w] : g[u]) dist[v] = min(dist[v], dist[u] + w);
  }
  return dist;
}`,
    cases: [
      { name: '有向带权', input: { n: 4, edges: mst, start: 0 }, expected: { dist: [0, 1, 3, 6], prev: [null, 0, 1, 2] } },
      { name: '不可达', input: { n: 3, edges: [[0, 1, 2]], start: 0 }, expected: { dist: [0, 2, null], prev: [null, 0, null] } },
    ],
  },
  {
    id: 'floyd', title: 'Floyd 最短路', chapter: '图', entry: 'floyd', argOrder: ['n', 'edges'], visualizer: 'graph',
    starterJs: floydJs,
    referenceCpp: `vector<vector<int>> floyd(int n, const vector<array<int,3>>& edges) {
  const int INF = 1e9;
  vector<vector<int>> dist(n, vector<int>(n, INF));
  for (int i = 0; i < n; ++i) dist[i][i] = 0;
  for (auto e : edges) dist[e[0]][e[1]] = min(dist[e[0]][e[1]], e[2]);
  for (int k = 0; k < n; ++k)
    for (int i = 0; i < n; ++i) if (dist[i][k] < INF)
      for (int j = 0; j < n; ++j) if (dist[k][j] < INF)
        dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
  return dist;
}`,
    cases: [
      {
        name: '四边',
        input: { n: 3, edges: [[0, 1, 4], [1, 2, 1], [0, 2, 8], [2, 0, 2]] },
        expected: [[0, 4, 5], [3, 0, 1], [2, 6, 0]],
      },
      { name: '单边', input: { n: 2, edges: [[0, 1, 3]] }, expected: [[0, 3], [null, 0]] },
    ],
  },
  {
    id: 'topo', title: '拓扑排序', chapter: '图', entry: 'topo', argOrder: ['n', 'edges'], visualizer: 'graph',
    starterJs: topoJs,
    referenceCpp: `vector<int> kahn(int n, const vector<pair<int,int>>& edges) {
  vector<vector<int>> g(n);
  vector<int> indeg(n), order;
  for (auto [u, v] : edges) { g[u].push_back(v); indeg[v]++; }
  priority_queue<int, vector<int>, greater<int>> ready;
  for (int i = 0; i < n; ++i) if (!indeg[i]) ready.push(i);
  while (!ready.empty()) {
    int u = ready.top(); ready.pop();
    order.push_back(u);
    for (int v : g[u]) if (--indeg[v] == 0) ready.push(v);
  }
  if ((int)order.size() != n) order.clear();
  return order;
}`,
    cases: [
      { name: '常规', input: { n: 4, edges: [[0, 1], [0, 2], [1, 3], [2, 3]] }, expected: { order: [0, 1, 2, 3] } },
      { name: '有环', input: { n: 2, edges: [[0, 1], [1, 0]] }, expected: { order: null } },
      { name: '双源', input: { n: 3, edges: [[0, 2], [1, 2]] }, expected: { order: [0, 1, 2] } },
    ],
  },
  {
    id: 'aoe', title: '关键路径', chapter: '图', entry: 'aoe', argOrder: ['n', 'edges'], visualizer: 'graph',
    starterJs: aoeJs,
    referenceCpp: `int criticalLength(int n, const vector<array<int,3>>& edges) {
  vector<vector<pair<int,int>>> g(n);
  vector<int> indeg(n);
  for (auto e : edges) { g[e[0]].push_back({e[1], e[2]}); indeg[e[1]]++; }
  queue<int> q;
  for (int i = 0; i < n; ++i) if (!indeg[i]) q.push(i);
  vector<int> order, ve(n);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (auto [v, w] : g[u]) {
      ve[v] = max(ve[v], ve[u] + w);
      if (--indeg[v] == 0) q.push(v);
    }
  }
  return ve[n - 1];
}`,
    cases: [
      {
        name: '两条关键路径',
        input: { n: 4, edges: [[0, 1, 2], [0, 2, 6], [1, 2, 3], [1, 3, 5], [2, 3, 1]] },
        expected: { length: 7, ve: [0, 2, 6, 7], vl: [0, 2, 6, 7], critical: [[0, 1, 2], [0, 2, 6], [1, 3, 5], [2, 3, 1]] },
      },
      {
        name: '单链',
        input: { n: 3, edges: [[0, 1, 4], [1, 2, 5]] },
        expected: { length: 9, ve: [0, 4, 9], vl: [0, 4, 9], critical: [[0, 1, 4], [1, 2, 5]] },
      },
    ],
  },
];
