import type { SimulationResult } from '@runtime-engine/index';

export interface RuntimeRecommendation { id: string; severity: 'high' | 'medium' | 'low'; category: 'retry' | 'sla' | 'integration' | 'bottleneck'; nodeId: string; summary: string; action: string; }

export function analyzeRuntime(result: SimulationResult): RuntimeRecommendation[] {
  const recommendations: RuntimeRecommendation[] = [];
  const retryCount = result.executionTimeline.filter((event) => event.status === 'retry').length;
  if (retryCount >= 2) recommendations.push({ id: 'rec_retry_async', severity: 'high', category: 'retry', nodeId: 'fraud', summary: `Retry volume is ${retryCount} on fraud task`, action: 'Recommend async continuation and tuned retry interval.' });
  for (const nodeId of result.slaViolations) recommendations.push({ id: `rec_sla_${nodeId}`, severity: 'medium', category: 'sla', nodeId, summary: `SLA warning detected at ${nodeId}`, action: 'Add escalation boundary timer and owner notification.' });
  return recommendations;
}
