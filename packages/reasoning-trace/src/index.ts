export interface ReasoningEvidence { source: 'telemetry' | 'graph' | 'simulation' | 'policy'; detail: string; }
export interface ReasoningTrace { recommendationId: string; confidence: number; evidences: ReasoningEvidence[]; tradeOffs: string[]; }

export function buildReasoningTrace(recommendationId: string): ReasoningTrace {
  return {
    recommendationId,
    confidence: 0.81,
    evidences: [
      { source: 'telemetry', detail: 'Retry events exceeded threshold on fraud task.' },
      { source: 'simulation', detail: 'Digital twin indicates lower failures after async conversion.' },
      { source: 'graph', detail: 'Task dependency chain shows synchronous coupling to SAP.' }
    ],
    tradeOffs: ['Eventual consistency risk', 'Higher observability requirements for async paths']
  };
}
