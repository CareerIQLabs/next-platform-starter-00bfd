import type { SimulationResult } from '@runtime-engine/index';

export interface HealingAction { id: string; type: 'retry-worker' | 'reroute' | 'trigger-compensation' | 'human-approval'; target: string; reason: string; autoExecutable: boolean; }

export function planHealingActions(sim: SimulationResult): HealingAction[] {
  const actions: HealingAction[] = [];
  sim.failedTasks.forEach((taskId) => actions.push({ id: `heal_retry_${taskId}`, type: 'retry-worker', target: taskId, reason: 'Task failure detected with retry policy.', autoExecutable: true }));
  if (sim.slaViolations.length > 0) actions.push({ id: 'heal_human_gate', type: 'human-approval', target: sim.slaViolations.join(','), reason: 'SLA violation requires approval before auto-reroute.', autoExecutable: false });
  return actions;
}
