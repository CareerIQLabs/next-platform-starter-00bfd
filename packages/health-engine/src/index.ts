import type { ProcessDsl } from '@shared-types/index';
import type { SimulationResult } from '@runtime-engine/index';

export interface HealthScorecard { maturityScore: number; operationalRiskScore: number; scalabilityScore: number; couplingScore: number; retryExplosionRisk: number; }

export function scoreOrchestrationHealth(dsl: ProcessDsl, sim: SimulationResult): HealthScorecard {
  const syncCount = dsl.nodes.filter((n) => n.integration?.synchronous).length;
  const retryEvents = sim.executionTimeline.filter((e) => e.status === 'retry').length;
  const couplingScore = Math.max(0, 100 - syncCount * 20);
  const retryExplosionRisk = Math.min(100, retryEvents * 15);
  const operationalRiskScore = Math.min(100, sim.failedTasks.length * 20 + sim.slaViolations.length * 10 + retryExplosionRisk / 2);
  return { maturityScore: Math.max(0, 100 - operationalRiskScore / 1.5), operationalRiskScore, scalabilityScore: Math.max(0, 100 - syncCount * 15 - retryEvents * 5), couplingScore, retryExplosionRisk };
}
