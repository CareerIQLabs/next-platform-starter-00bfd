import type { ProcessDsl, ValidationIssue } from '@shared-types/index';

export function validateGraph(dsl: ProcessDsl): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const nodeIds = new Set(dsl.nodes.map((node) => node.id));
  for (const edge of dsl.edges) if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) issues.push({ code: 'ORPHAN_EDGE', severity: 'error', message: `Orphan edge ${edge.id}`, nodeId: edge.from });
  const visited = new Set<string>();
  const stack = new Set<string>();
  const adjacency = new Map<string, string[]>();
  dsl.edges.forEach((edge) => adjacency.set(edge.from, [...(adjacency.get(edge.from) ?? []), edge.to]));
  function dfs(nodeId: string): void {
    if (stack.has(nodeId)) { issues.push({ code: 'CYCLE', severity: 'warning', message: `Cycle detected at ${nodeId}`, nodeId }); return; }
    if (visited.has(nodeId)) return;
    visited.add(nodeId); stack.add(nodeId); (adjacency.get(nodeId) ?? []).forEach(dfs); stack.delete(nodeId);
  }
  const start = dsl.nodes.find((n) => n.kind === 'start-event');
  if (start) dfs(start.id);
  for (const node of dsl.nodes) if (!visited.has(node.id) && node.kind !== 'boundary-timer') issues.push({ code: 'UNREACHABLE_NODE', severity: 'error', message: `Unreachable node ${node.id}`, nodeId: node.id });
  return issues;
}
