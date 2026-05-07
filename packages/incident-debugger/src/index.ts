import type { SimulationResult } from '@runtime-engine/index';
import type { ProcessDsl } from '@shared-types/index';

export interface IncidentReport { rootCause: string; explodingRetryNodeIds: string[]; suspectedApi: string[]; timelineSummary: string; }

export function debugIncident(dsl: ProcessDsl, sim: SimulationResult): IncidentReport {
  const retryNodes = sim.executionTimeline.filter((e) => e.status === 'retry').map((e) => e.nodeId);
  const explodingRetryNodeIds = [...new Set(retryNodes.filter((id) => retryNodes.filter((x) => x === id).length >= 2))];
  const suspectedApi = dsl.nodes.filter((n) => explodingRetryNodeIds.includes(n.id)).flatMap((n) => n.integration ? [n.integration.system] : []);
  return {
    rootCause: explodingRetryNodeIds.length ? 'Retry storm caused by unstable integration boundary.' : 'No retry storm detected.',
    explodingRetryNodeIds,
    suspectedApi,
    timelineSummary: `events=${sim.executionTimeline.length};failed=${sim.failedTasks.length};sla=${sim.slaViolations.length}`
  };
}
