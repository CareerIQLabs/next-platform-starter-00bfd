import type { IntentModel, ProcessDsl } from '@shared-types/index';

export function buildDslFromIntent(intent: IntentModel): ProcessDsl {
  const nodes = [
    { id: 'start', name: 'Start', kind: 'start-event' as const },
    { id: 'kyc', name: 'KYC Verification', kind: 'service-task' as const, retryPolicy: { retries: 3, backoff: 'EXPONENTIAL' as const, intervalSeconds: 30 }, integration: { system: 'KYC' as const, operation: 'verifyCustomer', synchronous: true }, slaMinutes: 5 },
    ...(intent.includeFraudCheck ? [{ id: 'fraud', name: 'Fraud Check', kind: 'service-task' as const, retryPolicy: { retries: 2, backoff: 'LINEAR' as const, intervalSeconds: 20 }, integration: { system: 'Fraud' as const, operation: 'screenCustomer', synchronous: true }, slaMinutes: 3 }] : []),
    ...(intent.includeManualApproval ? [{ id: 'approve', name: 'Manual Approval', kind: 'user-task' as const, slaMinutes: 15, form: { formId: 'manual-approval-form', fields: [{ key: 'approved', type: 'boolean' as const, required: true }] } }] : []),
    { id: 'sap', name: 'SAP Creation', kind: 'service-task' as const, integration: { system: 'SAP' as const, operation: 'createCustomer', synchronous: true }, slaMinutes: 8 },
    { id: 'email', name: 'Email Notification', kind: 'service-task' as const, integration: { system: 'Email' as const, operation: 'sendWelcomeEmail', synchronous: false } },
    { id: 'end', name: 'End', kind: 'end-event' as const },
    { id: 'approval-timeout', name: 'Approval Timeout', kind: 'boundary-timer' as const, attachedToRef: 'approve', slaMinutes: 15 }
  ];
  const sequence = nodes.filter((n) => n.kind !== 'boundary-timer').map((n) => n.id);
  const edges = sequence.slice(0, -1).map((from, i) => ({ id: `edge_${i}`, from, to: sequence[i + 1] }));
  return { processId: 'customer-onboarding', version: '1.0.0', tenantId: 'demo-tenant', variables: { customerId: 'string', riskScore: 'number' }, nodes, edges };
}
