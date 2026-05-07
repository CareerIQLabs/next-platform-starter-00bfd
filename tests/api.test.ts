import { describe, expect, it } from 'vitest';
import { runConversationPipeline } from '../packages/ai-agents/src/index';

describe('api pipeline contract', () => {
  it('returns compiled bpmn and recommendations count', () => {
    const response = runConversationPipeline('Create onboarding workflow with KYC and fraud checks.');
    expect(response.dslProcessId).toBe('customer-onboarding');
    expect(response.bpmnXml.includes('bpmn:definitions')).toBe(true);
    expect(response.recommendationCount).toBeGreaterThanOrEqual(1);
  });
});
