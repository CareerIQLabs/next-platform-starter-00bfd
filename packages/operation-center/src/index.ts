import type { RuntimeMetric } from '@shared-types/index';
import type { HealthScorecard } from '@health-engine/index';

export interface OperationCenterSnapshot { globalMap: Array<{ processId: string; active: number }>; incidentHeat: Array<{ processId: string; incidents: number }>; slaPanel: Array<{ processId: string; breaches: number }>; health: HealthScorecard; }

export function buildOperationCenter(metrics: RuntimeMetric[], health: HealthScorecard): OperationCenterSnapshot {
  return {
    globalMap: metrics.map((m) => ({ processId: m.processId, active: m.activeInstances })),
    incidentHeat: metrics.map((m) => ({ processId: m.processId, incidents: m.failedTasks })),
    slaPanel: metrics.map((m) => ({ processId: m.processId, breaches: m.slaBreaches })),
    health
  };
}
