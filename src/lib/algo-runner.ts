import type { RunOutcome } from '../data/ds-algorithms/types';

const STEP_LIMIT = 200_000;
const LOG_LIMIT = 120;
const LOG_CHARS = 12_288;
const ident = /[A-Za-z0-9_$]/;

function isWord(code: string, index: number, word: string) {
  return code.startsWith(word, index)
    && !ident.test(code[index - 1] ?? '')
    && !ident.test(code[index + word.length] ?? '');
}

function skipSpace(code: string, index: number) {
  while (' \t\n\r'.includes(code[index] ?? '')) index += 1;
  return index;
}

function scanQuoted(code: string, start: number) {
  const quote = code[start];
  let index = start + 1;
  while (index < code.length) {
    if (code[index] === '\\') { index += 2; continue; }
    if (code[index] === quote) return index + 1;
    index += 1;
  }
  return code.length;
}

function balanced(code: string, start: number) {
  const open = code[start];
  const close = open === '(' ? ')' : open === '[' ? ']' : '}';
  let depth = 0;
  let index = start;
  while (index < code.length) {
    const char = code[index];
    if (char === '/' && code[index + 1] === '/') {
      const line = code.indexOf('\n', index);
      index = line < 0 ? code.length : line;
      continue;
    }
    if (char === '/' && code[index + 1] === '*') {
      const end = code.indexOf('*/', index + 2);
      index = end < 0 ? code.length : end + 2;
      continue;
    }
    if (char === "'" || char === '"') { index = scanQuoted(code, index); continue; }
    if (char === '`') { index = scanTemplateEnd(code, index); continue; }
    if (char === open) depth += 1;
    else if (char === close) {
      depth -= 1;
      if (depth === 0) return index + 1;
    }
    index += 1;
  }
  return code.length;
}

function scanTemplateEnd(code: string, start: number) {
  let index = start + 1;
  while (index < code.length) {
    if (code[index] === '\\') { index += 2; continue; }
    if (code[index] === '`') return index + 1;
    if (code[index] === '$' && code[index + 1] === '{') {
      index = balanced(code, index + 1);
      continue;
    }
    index += 1;
  }
  return code.length;
}

function statementEnd(code: string, start: number): number {
  let index = skipSpace(code, start);
  if (isWord(code, index, 'if')) {
    index = skipSpace(code, index + 2);
    if (code[index] === '(') index = balanced(code, index);
    index = statementEnd(code, index);
    const next = skipSpace(code, index);
    if (isWord(code, next, 'else')) return statementEnd(code, next + 4);
    return index;
  }
  if (code[index] === '{') return balanced(code, index);
  let depth = 0;
  while (index < code.length) {
    const char = code[index];
    if (char === '/' && code[index + 1] === '/') {
      const line = code.indexOf('\n', index);
      index = line < 0 ? code.length : line;
      continue;
    }
    if (char === '/' && code[index + 1] === '*') {
      const end = code.indexOf('*/', index + 2);
      index = end < 0 ? code.length : end + 2;
      continue;
    }
    if (char === "'" || char === '"') { index = scanQuoted(code, index); continue; }
    if (char === '`') { index = scanTemplateEnd(code, index); continue; }
    if (char === '(' || char === '[' || char === '{') depth += 1;
    else if (char === ')' || char === ']' || char === '}') depth = Math.max(0, depth - 1);
    else if (char === ';' && depth === 0) return index + 1;
    index += 1;
  }
  return index;
}

export function instrument(code: string) {
  let out = '';
  let index = 0;
  const injectBody = () => {
    while (' \t\n\r'.includes(code[index] ?? '')) out += code[index++];
    if (code[index] === '{') { out += '{__tick();'; index += 1; return; }
    if (code[index] === ';') { out += '{__tick();}'; index += 1; return; }
    const end = statementEnd(code, index);
    out += '{__tick();' + code.slice(index, end) + '}';
    index = end;
  };
  while (index < code.length) {
    const char = code[index];
    if (char === '/' && code[index + 1] === '/') {
      const line = code.indexOf('\n', index);
      const end = line < 0 ? code.length : line;
      out += code.slice(index, end);
      index = end;
      continue;
    }
    if (char === '/' && code[index + 1] === '*') {
      const end = code.indexOf('*/', index + 2);
      const stop = end < 0 ? code.length : end + 2;
      out += code.slice(index, stop);
      index = stop;
      continue;
    }
    if (char === "'" || char === '"') {
      const end = scanQuoted(code, index);
      out += code.slice(index, end);
      index = end;
      continue;
    }
    if (char === '`') {
      const end = scanTemplateEnd(code, index);
      const raw = code.slice(index, end);
      out += raw.replace(/\$\{([\s\S]*?)\}/g, (_match, expression) => '${' + instrument(expression) + '}');
      index = end;
      continue;
    }
    const word = (['while', 'for', 'do'] as const).find((name) => isWord(code, index, name));
    if (word) {
      out += word;
      index += word.length;
      if (word !== 'do') {
        const header = skipSpace(code, index);
        out += code.slice(index, header);
        index = header;
        if (code[index] === '(') {
          const end = balanced(code, index);
          out += code.slice(index, end);
          index = end;
          injectBody();
        }
      } else injectBody();
      continue;
    }
    out += char;
    index += 1;
  }
  return out;
}

function errorText(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (error instanceof RangeError || /Maximum call stack|stack/i.test(message)) return '递归过深，已熔断';
  return message || '执行失败';
}

function makeLogger(logs: string[]) {
  let chars = 0;
  let closed = false;
  return (...items: unknown[]) => {
    if (closed || logs.length >= LOG_LIMIT) return;
    const line = items.map((item) => safeStringify(item)).join(' ');
    if (chars + line.length > LOG_CHARS) {
      logs.push('…（已截断）');
      closed = true;
      return;
    }
    chars += line.length;
    logs.push(line);
  };
}

export function safeStringify(value: unknown) {
  const seen = new WeakSet<object>();
  try {
    return JSON.stringify(value, (_key, item) => {
      if (typeof item === 'number') {
        if (item === Infinity) return 'Infinity';
        if (item === -Infinity) return '-Infinity';
        if (Number.isNaN(item)) return 'NaN';
      }
      if (typeof item === 'bigint') return item.toString();
      if (item === undefined) return 'undefined';
      if (typeof item === 'function') return '[Function]';
      if (item && typeof item === 'object') {
        if (seen.has(item)) return '[Circular]';
        seen.add(item);
      }
      return item;
    }) ?? 'undefined';
  } catch {
    return String(value);
  }
}

function isShortRow(value: unknown): value is unknown[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 32) return false;
  if (!value.every((item) => item == null || typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean')) return false;
  return value.map((item) => JSON.stringify(item)).join(', ').length <= 96;
}

function formatValue(value: unknown, depth: number): string {
  if (isShortRow(value)) return '[' + value.map((item) => JSON.stringify(item)).join(', ') + ']';
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    const pad = '  '.repeat(depth);
    const inner = '  '.repeat(depth + 1);
    return `[\n${value.map((item) => inner + formatValue(item, depth + 1)).join(',\n')}\n${pad}]`;
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).filter((entry) => entry[1] !== undefined);
    if (entries.length === 0) return '{}';
    const pad = '  '.repeat(depth);
    const inner = '  '.repeat(depth + 1);
    return `{\n${entries.map(([key, item]) => `${inner}${JSON.stringify(key)}: ${formatValue(item, depth + 1)}`).join(',\n')}\n${pad}}`;
  }
  return JSON.stringify(value) ?? 'null';
}

export function formatCaseInput(value: unknown) {
  return formatValue(value, 0);
}

export function deepEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;
  if (typeof left !== 'object' || typeof right !== 'object' || !left || !right) return false;
  if (Array.isArray(left) || Array.isArray(right)) {
    return Array.isArray(left) && Array.isArray(right) && left.length === right.length
      && left.every((item, index) => deepEqual(item, right[index]));
  }
  const a = Object.keys(left).sort();
  const b = Object.keys(right).sort();
  return a.length === b.length && a.every((key, index) => key === b[index]
    && deepEqual((left as Record<string, unknown>)[key], (right as Record<string, unknown>)[key]));
}

const shadow = ['window', 'document', 'globalThis', 'self', 'fetch', 'XMLHttpRequest', 'localStorage', 'sessionStorage', 'location', 'history', 'eval', 'Function'];

export function executeSync(code: string, entry: string, args: unknown[]): RunOutcome {
  const started = performance.now();
  const logs: string[] = [];
  if (!/^[A-Za-z_$][\w$]*$/.test(entry)) {
    return { ok: false, error: '入口无效', logs, elapsed: performance.now() - started };
  }
  let source = '';
  try {
    source = instrument(code);
  } catch (error) {
    return { ok: false, error: errorText(error), logs, elapsed: performance.now() - started };
  }
  let steps = 0;
  const tick = () => {
    if (++steps > STEP_LIMIT) throw new Error('步数超过 200000，已熔断');
  };
  const body = `${source}\nif (typeof ${entry} !== 'function') throw new Error('未找到入口');\nreturn ${entry}(...__args);`;
  try {
    const fn = new Function('console', '__tick', '__args', ...shadow, body);
    const value = fn({ log: makeLogger(logs) }, tick, args, ...shadow.map(() => undefined));
    return { ok: true, value, logs, elapsed: performance.now() - started };
  } catch (error) {
    return { ok: false, error: errorText(error), logs, elapsed: performance.now() - started };
  }
}

export async function execute(code: string, entry: string, args: unknown[]): Promise<RunOutcome> {
  if (typeof Worker !== 'function' || typeof Blob !== 'undefined' && typeof window === 'undefined') {
    return executeSync(code, entry, args);
  }
  const started = performance.now();
  const logs: string[] = [];
  let source = '';
  try {
    source = instrument(code);
  } catch (error) {
    return { ok: false, error: errorText(error), logs, elapsed: performance.now() - started };
  }
  const workerSource = `
    let steps = 0;
    const tick = () => { if (++steps > ${STEP_LIMIT}) throw new Error('步数超过 200000，已熔断'); };
    const logs = [];
    let chars = 0;
    const log = (...items) => {
      if (logs.length >= ${LOG_LIMIT}) return;
      const line = items.map((item) => {
        try { return JSON.stringify(item); } catch { return String(item); }
      }).join(' ');
      if (chars + line.length > ${LOG_CHARS}) { logs.push('…（已截断）'); return; }
      chars += line.length;
      logs.push(line);
    };
    self.onmessage = (event) => {
      try {
        const run = new Function('console', '__tick', '__args', ${shadow.map((name) => JSON.stringify(name)).join(', ')}, event.data.source + '\\nif (typeof ' + event.data.entry + ' !== \\'function\\') throw new Error(\\'未找到入口\\');\\nreturn ' + event.data.entry + '(...__args);');
        const value = run({ log }, tick, event.data.args, ${shadow.map(() => 'undefined').join(', ')});
        self.postMessage({ ok: true, value, logs });
      } catch (error) {
        const message = /Maximum call stack|stack/i.test(String(error)) ? '递归过深，已熔断' : (error && error.message) || '执行失败';
        self.postMessage({ ok: false, error: message, logs });
      }
    };
  `;
  let worker: Worker;
  let url = '';
  try {
    url = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
    worker = new Worker(url);
  } catch {
    if (url) URL.revokeObjectURL(url);
    return executeSync(code, entry, args);
  }
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({ ok: false, error: '执行超过 1200 ms，已熔断', logs, elapsed: performance.now() - started });
    }, 1200);
    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({ ...event.data, logs: event.data.logs ?? logs, elapsed: performance.now() - started });
    };
    worker.onerror = () => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(executeSync(code, entry, args));
    };
    worker.postMessage({ source, entry, args });
  });
}
