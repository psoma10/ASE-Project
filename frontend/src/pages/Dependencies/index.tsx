import { useMemo, useRef, useState } from "react";
import type { MouseEvent, WheelEvent } from "react";
import { useAffected, useDependencyGraph } from "@/hooks/useDependencies";
import { QueryState } from "@/components/QueryState";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SearchBar } from "@/components/ui/SearchBar";
import { cn } from "@/utils/cn";
import type { DependencyEdge, DependencyGraph, DependencyNode, DependencyNodeType } from "@/types";

const NODE_WIDTH = 168;
const NODE_HEIGHT = 40;
const COLUMN_GAP = 220;
const ROW_GAP = 68;
const PADDING = 48;

const typeColor: Record<DependencyNodeType, string> = {
  file: "#3b82f6",
  module: "#a855f7",
  service: "#f59e0b",
  test: "#10b981",
};

interface PositionedNode extends DependencyNode {
  x: number;
  y: number;
}

function layoutGraph(graph: DependencyGraph) {
  const incoming = new Map<string, string[]>();
  for (const node of graph.nodes) incoming.set(node.id, []);
  for (const edge of graph.edges) {
    if (!incoming.has(edge.target)) incoming.set(edge.target, []);
    incoming.get(edge.target)!.push(edge.source);
  }

  const levelMemo = new Map<string, number>();
  function levelOf(id: string, visiting: Set<string>): number {
    if (levelMemo.has(id)) return levelMemo.get(id)!;
    if (visiting.has(id)) return 0;
    visiting.add(id);
    const parents = incoming.get(id) ?? [];
    const level = parents.length === 0 ? 0 : Math.max(...parents.map((p) => levelOf(p, visiting))) + 1;
    visiting.delete(id);
    levelMemo.set(id, level);
    return level;
  }

  const levels = new Map<number, DependencyNode[]>();
  for (const node of graph.nodes) {
    const level = levelOf(node.id, new Set());
    if (!levels.has(level)) levels.set(level, []);
    levels.get(level)!.push(node);
  }

  const positioned = new Map<string, PositionedNode>();
  let maxRows = 1;
  for (const [level, nodes] of levels) {
    nodes.sort((a, b) => a.type.localeCompare(b.type) || a.label.localeCompare(b.label));
    maxRows = Math.max(maxRows, nodes.length);
    nodes.forEach((node, idx) => {
      positioned.set(node.id, {
        ...node,
        x: PADDING + level * COLUMN_GAP,
        y: PADDING + idx * ROW_GAP,
      });
    });
  }

  const maxLevel = Math.max(...Array.from(levels.keys()), 0);
  const width = PADDING * 2 + (maxLevel + 1) * COLUMN_GAP - (COLUMN_GAP - NODE_WIDTH);
  const height = PADDING * 2 + maxRows * ROW_GAP;

  return { positioned, width, height };
}

export default function Dependencies() {
  const graphQuery = useDependencyGraph();
  const [search, setSearch] = useState("");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const affectedQuery = useAffected(selectedNodeId);

  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragState = useRef<{ dragging: boolean; lastX: number; lastY: number }>({
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const highlightSet = useMemo(() => {
    if (!selectedNodeId) return null;
    const set = new Set<string>([selectedNodeId]);
    if (affectedQuery.data) {
      affectedQuery.data.affectedModules.forEach((id) => set.add(id));
      affectedQuery.data.affectedTests.forEach((id) => set.add(id));
    }
    return set;
  }, [selectedNodeId, affectedQuery.data]);

  const searchTerm = search.trim().toLowerCase();

  function handleWheel(e: WheelEvent<HTMLDivElement>) {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setScale((prev) => Math.min(2.5, Math.max(0.4, prev + delta)));
  }

  function handleMouseDown(e: MouseEvent<HTMLDivElement>) {
    dragState.current = { dragging: true, lastX: e.clientX, lastY: e.clientY };
  }

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.lastX;
    const dy = e.clientY - dragState.current.lastY;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  }

  function stopDragging() {
    dragState.current.dragging = false;
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Dependency Graph</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Explore relationships between source files, modules, services and tests.
        </p>
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
        <SearchBar
          placeholder="Search nodes by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex items-center gap-4">
          <Legend />
          {selectedNodeId && (
            <Button variant="ghost" size="sm" onClick={() => setSelectedNodeId(null)}>
              Clear selection
            </Button>
          )}
        </div>
      </Card>

      <Card className="p-4">
        <QueryState
          isLoading={graphQuery.isLoading}
          isError={graphQuery.isError}
          error={graphQuery.error}
          data={graphQuery.data}
          onRetry={graphQuery.refetch}
          isEmpty={(data) => data.nodes.length === 0}
          emptyMessage="No dependency data available."
        >
          {(graph) => {
            const { positioned, width, height } = layoutGraph(graph);
            const nodes = Array.from(positioned.values());
            return (
              <div className="flex flex-col gap-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Scroll to zoom, drag to pan. Click a node to trace its affected modules and tests.
                </p>
                <div
                  className="relative h-[520px] w-full overflow-hidden rounded-md border border-border-light bg-panel-light dark:border-border-dark dark:bg-panel-dark"
                  onWheel={handleWheel}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={stopDragging}
                  onMouseLeave={stopDragging}
                >
                  <svg
                    width={width}
                    height={height}
                    style={{
                      transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                      transformOrigin: "0 0",
                      cursor: dragState.current.dragging ? "grabbing" : "grab",
                    }}
                  >
                    <defs>
                      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0,0 L10,5 L0,10 Z" fill="#94a3b8" />
                      </marker>
                    </defs>
                    {graph.edges.map((edge) => (
                      <Edge
                        key={`${edge.source}->${edge.target}`}
                        edge={edge}
                        positioned={positioned}
                        highlighted={Boolean(highlightSet?.has(edge.source) && highlightSet?.has(edge.target))}
                      />
                    ))}
                    {nodes.map((node) => (
                      <Node
                        key={node.id}
                        node={node}
                        isSelected={node.id === selectedNodeId}
                        isAffected={Boolean(highlightSet?.has(node.id)) && node.id !== selectedNodeId}
                        isSearchMatch={searchTerm.length === 0 || node.label.toLowerCase().includes(searchTerm)}
                        isSearchActive={searchTerm.length > 0}
                        onClick={() => setSelectedNodeId(node.id === selectedNodeId ? null : node.id)}
                      />
                    ))}
                  </svg>
                </div>
                {selectedNodeId && (
                  <AffectedSummary
                    changedFile={selectedNodeId}
                    isLoading={affectedQuery.isLoading}
                    isError={affectedQuery.isError}
                    affectedModules={affectedQuery.data?.affectedModules ?? []}
                    affectedTests={affectedQuery.data?.affectedTests ?? []}
                  />
                )}
              </div>
            );
          }}
        </QueryState>
      </Card>
    </div>
  );
}

function Edge({
  edge,
  positioned,
  highlighted,
}: {
  edge: DependencyEdge;
  positioned: Map<string, PositionedNode>;
  highlighted: boolean;
}) {
  const source = positioned.get(edge.source);
  const target = positioned.get(edge.target);
  if (!source || !target) return null;
  const x1 = source.x + NODE_WIDTH;
  const y1 = source.y + NODE_HEIGHT / 2;
  const x2 = target.x;
  const y2 = target.y + NODE_HEIGHT / 2;
  const midX = (x1 + x2) / 2;
  return (
    <path
      d={`M${x1},${y1} C${midX},${y1} ${midX},${y2} ${x2},${y2}`}
      fill="none"
      stroke={highlighted ? "#ef4444" : "#94a3b8"}
      strokeWidth={highlighted ? 2.5 : 1.5}
      opacity={highlighted ? 1 : 0.6}
      markerEnd="url(#arrow)"
    />
  );
}

function Node({
  node,
  isSelected,
  isAffected,
  isSearchMatch,
  isSearchActive,
  onClick,
}: {
  node: PositionedNode;
  isSelected: boolean;
  isAffected: boolean;
  isSearchMatch: boolean;
  isSearchActive: boolean;
  onClick: () => void;
}) {
  const dimmed = isSearchActive && !isSearchMatch;
  const strokeColor = isSelected ? "#facc15" : isAffected ? "#ef4444" : isSearchActive && isSearchMatch ? "#6366f1" : typeColor[node.type];
  const strokeWidth = isSelected || isAffected ? 3 : isSearchActive && isSearchMatch ? 2.5 : 1.5;

  return (
    <g
      transform={`translate(${node.x}, ${node.y})`}
      onClick={onClick}
      className="cursor-pointer"
      opacity={dimmed ? 0.3 : 1}
    >
      <title>{node.label}</title>
      <rect
        width={NODE_WIDTH}
        height={NODE_HEIGHT}
        rx={8}
        fill={typeColor[node.type]}
        fillOpacity={isSelected || isAffected ? 0.28 : 0.14}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
      <text
        x={NODE_WIDTH / 2}
        y={NODE_HEIGHT / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={11}
        fill="currentColor"
        className="select-none fill-slate-700 dark:fill-slate-100"
      >
        {node.label.length > 22 ? `${node.label.slice(0, 20)}...` : node.label}
      </text>
    </g>
  );
}

function Legend() {
  const entries: { type: DependencyNodeType; label: string }[] = [
    { type: "file", label: "File" },
    { type: "module", label: "Module" },
    { type: "service", label: "Service" },
    { type: "test", label: "Test" },
  ];
  return (
    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
      {entries.map((entry) => (
        <span key={entry.type} className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: typeColor[entry.type] }} />
          {entry.label}
        </span>
      ))}
    </div>
  );
}

function AffectedSummary({
  changedFile,
  isLoading,
  isError,
  affectedModules,
  affectedTests,
}: {
  changedFile: string;
  isLoading: boolean;
  isError: boolean;
  affectedModules: string[];
  affectedTests: string[];
}) {
  return (
    <div className="rounded-md border border-border-light p-3 text-sm dark:border-border-dark">
      <p className="font-medium text-slate-900 dark:text-slate-100">
        Changed file: <span className="font-normal text-slate-600 dark:text-slate-300">{changedFile}</span>
      </p>
      {isLoading && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Loading affected impact...</p>}
      {isError && <p className="mt-1 text-xs text-red-500">Unable to load affected impact.</p>}
      {!isLoading && !isError && (
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Affected Modules
            </p>
            <p className={cn("mt-1 text-sm text-slate-700 dark:text-slate-200", affectedModules.length === 0 && "text-slate-400")}>
              {affectedModules.length > 0 ? affectedModules.join(", ") : "None"}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Affected Tests
            </p>
            <p className={cn("mt-1 text-sm text-slate-700 dark:text-slate-200", affectedTests.length === 0 && "text-slate-400")}>
              {affectedTests.length > 0 ? affectedTests.join(", ") : "None"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
