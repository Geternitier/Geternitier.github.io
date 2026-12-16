import type { AlgoSpec } from './types';
import { graphAlgorithms } from './graph.ts';
import { linearAlgorithms } from './linear.ts';
import { searchAlgorithms } from './search.ts';
import { sortAlgorithms } from './sort.ts';
import { treeAlgorithms } from './tree.ts';

export const algorithmList: AlgoSpec[] = [
  ...linearAlgorithms,
  ...treeAlgorithms,
  ...graphAlgorithms,
  ...searchAlgorithms,
  ...sortAlgorithms,
];

export const algorithms: Record<string, AlgoSpec> = Object.fromEntries(
  algorithmList.map((algo) => [algo.id, algo]),
);
