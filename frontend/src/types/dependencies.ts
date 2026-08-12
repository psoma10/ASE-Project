export type DependencyNodeType = "file" | "module" | "service" | "test";

export interface DependencyNode {
  id: string;
  label: string;
  type: DependencyNodeType;
}

export interface DependencyEdge {
  source: string;
  target: string;
}

export interface DependencyGraph {
  nodes: DependencyNode[];
  edges: DependencyEdge[];
}

export interface AffectedResult {
  changedFile: string;
  affectedModules: string[];
  affectedTests: string[];
}
