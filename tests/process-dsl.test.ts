import { describe, expect, it } from 'vitest';
import { extractIntent, buildDslFromIntent, validateGraph } from '../packages/process-dsl/src/index';

describe('process dsl', () => {
  it('builds valid onboarding dsl from prompt intent', () => {
    const dsl = buildDslFromIntent(extractIntent('create onboarding workflow with fraud checks and manual approval'));
    expect(dsl.processId).toBe('customer-onboarding');
    expect(validateGraph(dsl).filter((i) => i.severity === 'error').length).toBe(0);
  });
});
