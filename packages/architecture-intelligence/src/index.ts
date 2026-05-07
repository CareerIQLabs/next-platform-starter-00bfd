import type { ProcessDsl } from '@shared-types/index';

export interface ArchitectureInsight { id: string; severity: 'high' | 'medium' | 'low'; finding: string; recommendation: string; scoreImpact: number; }
export interface TopologyScore { couplingScore: number; retryRisk: number; compensationCoverage: number; healthScore: number; }

export function analyzeArchitecture(dsl: ProcessDsl): { insights: ArchitectureInsight[]; score: TopologyScore } {
  const insights: ArchitectureInsight[] = [];
  const syncIntegrations = dsl.nodes.filter((n) => n.integration?.synchronous).length;
  const retries = dsl.nodes.filter((n) => (n.retryPolicy?.retries ?? 0) >= 3).length;
  if (syncIntegrations >= 2) insights.push({ id: 'sync-coupling', severity: 'medium', finding: 'Multiple synchronous integrations increase coupling.', recommendation: 'Introduce event-driven decoupling boundary for long-latency integrations.', scoreImpact: -10 });
  if (retries >= 1) insights.push({ id: 'retry-risk', severity: 'high', finding: 'High retry configuration may trigger retry storms.', recommendation: 'Use bounded exponential backoff and dead-letter workflow.', scoreImpact: -15 });
  const score = { couplingScore: Math.max(0, 100 - syncIntegrations * 15), retryRisk: retries * 20, compensationCoverage: dsl.nodes.some((n) => n.kind === 'compensation-event') ? 80 : 30, healthScore: Math.max(0, 100 - syncIntegrations * 10 - retries * 12) };
  return { insights, score };
}
