import type { ProcessDsl } from '@shared-types/index';
import type { SimulationResult } from '@runtime-engine/index';

export interface ExplainabilityBundle { processExplanation: string; failureExplanation: string; slaExplanation: string; governanceExplanation: string; }

export function explainProcess(dsl: ProcessDsl, sim: SimulationResult): ExplainabilityBundle {
  const orderedNodes = dsl.edges.map((e) => e.from).concat(dsl.edges.length ? [dsl.edges[dsl.edges.length - 1].to] : []);
  return {
    processExplanation: `Flow executes in order: ${orderedNodes.join(' -> ')}`,
    failureExplanation: sim.failedTasks.length ? `Failures detected at: ${sim.failedTasks.join(', ')}` : 'No task failures detected.',
    slaExplanation: sim.slaViolations.length ? `SLA risk observed at: ${sim.slaViolations.join(', ')}` : 'No SLA risk observed.',
    governanceExplanation: 'Current automation requires policy checks for self-healing actions requiring approval.'
  };
}
