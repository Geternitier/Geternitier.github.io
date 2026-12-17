import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { csDiagram } from '../src/utils/cs-diagrams.mjs';

// The pilot uses absolute lines for traces and triangles for tips.
// Include the tip in the intersection check, but exclude it from shaft length.
for (let id = 1; id <= 6; id++) {
  const name = `computer-systems/fig-5-${id}.svg`;
  test(`${name} keeps the schematic contract`, () => {
    const svg = readFileSync('public/images/cs/' + name, 'utf8');
    assert.equal(csDiagram(name).category, 'A');
    assert.match(svg, /<svg [^>]*width="720" height="(\d+)" viewBox="0 0 720 \1"/);
    assert.match(svg, /<title>.+<\/title>/);
    assert.doesNotMatch(svg, /\s(?:style|transform)=|<(?:path|polyline)\b/);
    const traces = [...svg.matchAll(/<line x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="(\d+)"/g)]
      .map(match => match.slice(1).map(Number));
    assert.equal(traces.length, svg.match(/<line\b/g).length);
    // The six drawings terminate exactly one unit outside a side midpoint.
    const ports = new Set();
    for (const match of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)) {
      const [x, y, w, h] = match.slice(1).map(Number);
      for (const u of [x - 1, x + w + 1]) ports.add([u, y + h / 2].join(','));
      for (const v of [y - 1, y + h + 1]) ports.add([x + w / 2, v].join(','));
    }
    assert.match(svg, /<polygon points=/);
    for (const [, points] of svg.matchAll(/<polygon points="([^"]+)"/g)) {
      const [x, y, a, b, c, d] = points.split(/[ ,]/).map(Number);
      assert.ok(ports.has([x, y].join(',')), points);
      const shaft = traces.find(([, , u, v]) => u === (a + c) / 2 && v === (b + d) / 2);
      assert.ok(shaft, points);
      const [sx, sy, ex, ey] = shaft;
      assert.ok(Math.hypot(ex - sx, ey - sy) >= 28, points);
      assert.equal(Math.hypot(x - ex, y - ey), 8);
      shaft[2] = x;
      shaft[3] = y;
    }
    for (const [index, [x, y, u, v]] of traces.entries()) {
      assert.notEqual(x === u, y === v);
      for (const [a, b, c, d] of traces.slice(index + 1)) {
        const dx = Math.min(Math.max(x, u), Math.max(a, c)) - Math.max(Math.min(x, u), Math.min(a, c));
        const dy = Math.min(Math.max(y, v), Math.max(b, d)) - Math.max(Math.min(y, v), Math.min(b, d));
        if (dx < 0 || dy < 0) continue;
        const joint = [[x, y], [u, v]].some(([i, j]) => (i === a && j === b) || (i === c && j === d));
        assert.ok(joint && !dx && !dy, `Crossing or overlap at trace ${index}`);
      }
    }
  });
}
