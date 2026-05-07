import { describe, expect, it } from 'vitest';
import { extractIntent, buildDslFromIntent } from '../packages/process-dsl/src/index';
import { analyzeArchitecture } from '../packages/architecture-intelligence/src/index';

describe('architecture intelligence', () => {
  it('returns insights and scores', () => {
    const dsl = buildDslFromIntent(extractIntent('onboarding with fraud and manual approval'));
    const result = analyzeArchitecture(dsl);
    expect(result.score.healthScore).toBeLessThanOrEqual(100);
    expect(result.insights.length).toBeGreaterThan(0);
  });
});
