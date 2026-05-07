import type { ProcessDsl } from '@shared-types/index';

export interface SimulationEvent { step: number; nodeId: string; status: 'started' | 'completed' | 'failed' | 'retry' | 'sla-warning'; ts: string; }
export interface SimulationResult {
  activeTokens: string[];
  completedTasks: string[];
  failedTasks: string[];
  slaViolations: string[];
  executionTimeline: SimulationEvent[];
}

export function simulateProcess(dsl: ProcessDsl, failureNodeId: string | null = 'fraud'): SimulationResult {
  const completedTasks: string[] = []; const failedTasks: string[] = []; const slaViolations: string[] = []; const executionTimeline: SimulationEvent[] = [];
  const activeTokens: string[] = ['start'];
  let step = 0;
  while (activeTokens.length > 0) {
    const current = activeTokens.shift();
    if (!current) break;
    step += 1;
    const now = new Date(Date.now() + step * 1000).toISOString();
    executionTimeline.push({ step, nodeId: current, status: 'started', ts: now });
    const node = dsl.nodes.find((n) => n.id === current);
    if (node && node.slaMinutes && node.slaMinutes <= 5) { executionTimeline.push({ step, nodeId: current, status: 'sla-warning', ts: now }); slaViolations.push(current); }
    if (failureNodeId === current && node?.retryPolicy) {
      failedTasks.push(current);
      executionTimeline.push({ step, nodeId: current, status: 'failed', ts: now });
      for (let i = 1; i <= node.retryPolicy.retries; i += 1) executionTimeline.push({ step: step + i, nodeId: current, status: 'retry', ts: new Date(Date.now() + (step + i) * 1000).toISOString() });
    } else {
      completedTasks.push(current);
      executionTimeline.push({ step, nodeId: current, status: 'completed', ts: now });
      dsl.edges.filter((edge) => edge.from === current).forEach((edge) => activeTokens.push(edge.to));
    }
  }
  return { activeTokens, completedTasks, failedTasks, slaViolations, executionTimeline };
}

export function replayAtStep(result: SimulationResult, step: number): SimulationEvent[] { return result.executionTimeline.filter((event) => event.step <= step); }
