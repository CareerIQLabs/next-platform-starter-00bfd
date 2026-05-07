export interface Pattern { id: string; category: 'workflow' | 'integration' | 'retry' | 'compensation' | 'sla'; title: string; description: string; }
export const enterprisePatterns: Pattern[] = [
  { id: 'retry-exp-backoff', category: 'retry', title: 'Exponential Backoff', description: 'Use capped exponential backoff with jitter for unstable dependencies.' },
  { id: 'async-sap', category: 'integration', title: 'Async SAP Integration', description: 'Prefer event-driven SAP write paths for high throughput orchestration.' }
];
