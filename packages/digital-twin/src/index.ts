import type { ProcessDsl } from '@shared-types/index';
import { simulateProcess } from '@runtime-engine/index';

export interface TwinComparison { beforeFailures: number; afterFailures: number; beforeSla: number; afterSla: number; summary: string; }

export function compareTopologies(beforeDsl: ProcessDsl, afterDsl: ProcessDsl): TwinComparison {
  const before = simulateProcess(beforeDsl);
  const after = simulateProcess(afterDsl, null);
  return {
    beforeFailures: before.failedTasks.length,
    afterFailures: after.failedTasks.length,
    beforeSla: before.slaViolations.length,
    afterSla: after.slaViolations.length,
    summary: `Failures ${before.failedTasks.length}->${after.failedTasks.length}; SLA warnings ${before.slaViolations.length}->${after.slaViolations.length}`
  };
}
