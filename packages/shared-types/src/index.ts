export type NodeKind = 'start-event' | 'end-event' | 'service-task' | 'user-task' | 'exclusive-gateway' | 'boundary-timer' | 'compensation-event';
export type BackoffStrategy = 'LINEAR' | 'EXPONENTIAL';

export interface RetryPolicy { retries: number; backoff: BackoffStrategy; intervalSeconds: number; }
export interface ServiceIntegration { system: 'SAP' | 'Email' | 'KYC' | 'Fraud'; operation: string; synchronous: boolean; }
export interface FormDefinition { formId: string; fields: Array<{ key: string; type: 'string' | 'number' | 'boolean'; required: boolean }>; }

export interface ProcessNode {
  id: string; name: string; kind: NodeKind;
  retryPolicy?: RetryPolicy; integration?: ServiceIntegration; form?: FormDefinition;
  slaMinutes?: number; attachedToRef?: string; compensationFor?: string;
}
export interface ProcessEdge { id: string; from: string; to: string; condition?: string; }
export interface ProcessDsl {
  processId: string; version: string; tenantId: string; variables: Record<string, string>;
  nodes: ProcessNode[]; edges: ProcessEdge[];
}

export interface ValidationIssue { code: string; severity: 'warning' | 'error'; message: string; nodeId?: string; }
export interface RuntimeMetric { processId: string; activeInstances: number; failedTasks: number; slaBreaches: number; updatedAt: string; }

export interface IntentModel { processType: 'customer-onboarding'; includeFraudCheck: boolean; includeManualApproval: boolean; }
