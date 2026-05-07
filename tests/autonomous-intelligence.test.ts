import { describe, expect, it } from 'vitest';
import { extractIntent, buildDslFromIntent } from '../packages/process-dsl/src/index';
import { optimizeProcess } from '../packages/optimization-engine/src/index';
import { planHealingActions } from '../packages/self-healing/src/index';
import { simulateProcess } from '../packages/runtime-engine/src/index';
import { scoreOrchestrationHealth } from '../packages/health-engine/src/index';

describe('autonomous intelligence', () => {
  it('generates optimization, healing and health score', () => {
    const dsl = buildDslFromIntent(extractIntent('Create onboarding workflow with KYC and fraud checks.'));
    const sim = simulateProcess(dsl);
    const optimization = optimizeProcess(dsl);
    const healing = planHealingActions(sim);
    const health = scoreOrchestrationHealth(dsl, sim);
    expect(optimization.length).toBeGreaterThan(0);
    expect(healing.length).toBeGreaterThan(0);
    expect(health.operationalRiskScore).toBeGreaterThanOrEqual(0);
  });
});
