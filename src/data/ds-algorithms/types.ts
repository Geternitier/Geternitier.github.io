export type VisualizerKind = 'binary-tree' | 'graph' | 'b-tree' | 'heap';

export interface AlgoCase {
  name: string;
  input: Record<string, unknown>;
  expected: unknown;
}

export interface AlgoSpec {
  id: string;
  title: string;
  chapter: string;
  entry: string;
  argOrder: string[];
  visualizer?: VisualizerKind;
  starterJs: string;
  referenceCpp: string;
  cases: AlgoCase[];
}

export interface RunOutcome {
  ok: boolean;
  value?: unknown;
  error?: string;
  logs: string[];
  elapsed: number;
}
