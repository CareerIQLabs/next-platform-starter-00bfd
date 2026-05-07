export interface AiTelemetryEvent { type: 'request' | 'response' | 'retry' | 'fallback' | 'failure'; correlationId: string; provider: string; model: string; latencyMs: number; tokensIn: number; tokensOut: number; promptVersion: string; costUsd: number; }
export class AiTelemetry {
  private readonly events: AiTelemetryEvent[] = [];
  record(event: AiTelemetryEvent): void { this.events.push(event); }
  list(): AiTelemetryEvent[] { return [...this.events]; }
}
