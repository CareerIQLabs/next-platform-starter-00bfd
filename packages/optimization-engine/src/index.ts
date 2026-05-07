import type { ProcessDsl } from '@shared-types/index';
import { simulateProcess } from '@runtime-engine/index';
import { applyRefactorCommand } from '@autonomous-refactor/index';
import { compareTopologies } from '@digital-twin/index';

export interface OptimizationProposal { id: string; rationale: string; beforeSummary: string; afterSummary: string; tradeOffs: string[]; }

export function optimizeProcess(dsl: ProcessDsl): OptimizationProposal[] {
  const base = simulateProcess(dsl);
  const refactor = applyRefactorCommand(dsl, 'convert-sap-to-async');
  const twin = compareTopologies(dsl, refactor.updatedDsl);
  return [{ id: 'opt_async_sap', rationale: 'Synchronous SAP path increases coupling and latency under retry pressure.', beforeSummary: `failures=${base.failedTasks.length};sla=${base.slaViolations.length}`, afterSummary: twin.summary, tradeOffs: ['Eventual consistency in customer master state', 'Requires idempotent worker handling'] }];
}
