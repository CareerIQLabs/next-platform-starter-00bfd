import type { IntentModel } from '@shared-types/index';

export function extractIntent(prompt: string): IntentModel {
  const lower = prompt.toLowerCase();
  return {
    processType: 'customer-onboarding',
    includeFraudCheck: lower.includes('fraud'),
    includeManualApproval: lower.includes('manual') || lower.includes('approval')
  };
}
