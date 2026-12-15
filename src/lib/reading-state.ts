export type ReadingPhase = 'PREAMBLE' | 'SA_INTRO' | 'WL_INTRO' | 'COL_ACTIVE' | 'BOTTOM_REACHED';
export interface ReadingState { phase: ReadingPhase; index: number }

interface Position {
  tops: number[];
  depths: number[];
  line: number;
  y: number;
  end: number;
  limit: number;
  atBottom: boolean;
  target?: number;
}

export function locate({ tops, depths, line, y, end, limit, atBottom, target }: Position): ReadingState {
  if (target === undefined && tops.length && y > 0 && limit > 0 && Math.min(end, limit) - y <= (atBottom ? 12 : 2)) {
    return { phase: 'BOTTOM_REACHED', index: tops.length - 1 };
  }
  let lo = 0, hi = tops.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (tops[mid] <= line) lo = mid + 1;
    else hi = mid;
  }
  const index = target ?? lo - 1;
  const phase = index < 0 ? 'PREAMBLE' : depths[index] === 2 ? 'SA_INTRO' :
    depths[index] === 3 ? 'WL_INTRO' : 'COL_ACTIVE';
  return { phase, index };
}

export function pathTo(index: number, parents: number[]) {
  const path: number[] = [];
  for (let i = index; i >= 0; i = parents[i]) path.unshift(i);
  return path;
}

export function visibleCurrent(path: number[], open: (index: number) => boolean) {
  return path.find((index) => !open(index)) ?? path.at(-1) ?? -1;
}

export function fitsTrunk(height: number, budget: number, previous?: boolean) {
  return height <= budget - (previous === false ? 8 : 0);
}
