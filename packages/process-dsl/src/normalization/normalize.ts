import type { ProcessDsl } from '@shared-types/index';

export function normalizeDsl(dsl: ProcessDsl): ProcessDsl {
  const normalizedEdges = dsl.edges.map((edge, index) => ({ ...edge, id: edge.id || `edge_${index}` }));
  return { ...dsl, processId: dsl.processId.trim(), edges: normalizedEdges };
}
