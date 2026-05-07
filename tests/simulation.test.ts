import { describe, expect, it } from 'vitest';
import { extractIntent, buildDslFromIntent } from '../packages/process-dsl/src/index';
import { simulateProcess, replayAtStep } from '../packages/runtime-engine/src/index';

describe('simulation', () => {
  it('produces timeline and replay data', () => {
    const result = simulateProcess(buildDslFromIntent(extractIntent('onboarding with fraud and manual approval')));
    expect(result.executionTimeline.length).toBeGreaterThan(0);
    expect(result.slaViolations.length).toBeGreaterThan(0);
    expect(replayAtStep(result, 2).length).toBeGreaterThan(0);
  });
});
