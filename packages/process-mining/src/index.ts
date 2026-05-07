export interface RuntimeEvent { processId: string; instanceId: string; nodeId: string; eventType: 'enter' | 'complete' | 'fail' | 'retry'; ts: string; durationMs?: number; }
export interface PathStats { path: string; count: number; avgDurationMs: number; }
export interface ProcessMiningReport { topology: Record<string, string[]>; pathHeatmap: PathStats[]; bottlenecks: Array<{ nodeId: string; avgDurationMs: number }>; driftNodes: string[]; slaHotspots: string[]; }

export function mineProcess(events: RuntimeEvent[], expectedPath: string[]): ProcessMiningReport {
  const topology: Record<string, string[]> = {}; const durations = new Map<string, number[]>(); const pathCounts = new Map<string, number>();
  const grouped = new Map<string, RuntimeEvent[]>();
  events.forEach((e) => grouped.set(e.instanceId, [...(grouped.get(e.instanceId) ?? []), e]));
  grouped.forEach((instanceEvents) => {
    const ordered = [...instanceEvents].sort((a, b) => a.ts.localeCompare(b.ts));
    const path = ordered.filter((e) => e.eventType === 'enter').map((e) => e.nodeId);
    const key = path.join('>'); pathCounts.set(key, (pathCounts.get(key) ?? 0) + 1);
    path.forEach((nodeId, i) => { const next = path[i + 1]; if (!next) return; topology[nodeId] = [...new Set([...(topology[nodeId] ?? []), next])]; });
    ordered.forEach((e) => { if (typeof e.durationMs === 'number') durations.set(e.nodeId, [...(durations.get(e.nodeId) ?? []), e.durationMs]); });
  });
  const bottlenecks = [...durations.entries()].map(([nodeId, vals]) => ({ nodeId, avgDurationMs: vals.reduce((a, b) => a + b, 0) / vals.length })).sort((a, b) => b.avgDurationMs - a.avgDurationMs).slice(0, 5);
  const pathHeatmap = [...pathCounts.entries()].map(([path, count]) => ({ path, count, avgDurationMs: 0 }));
  const observedNodes = new Set(events.map((e) => e.nodeId));
  const driftNodes = [...observedNodes].filter((n) => !expectedPath.includes(n));
  const slaHotspots = bottlenecks.filter((b) => b.avgDurationMs > 3000).map((b) => b.nodeId);
  return { topology, pathHeatmap, bottlenecks, driftNodes, slaHotspots };
}
