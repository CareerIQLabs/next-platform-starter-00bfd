export interface AgentEvent<T extends Record<string, unknown>> { type: string; correlationId: string; payload: T; timestamp: string; }
export type ToolExecutionEvent = AgentEvent<{ tool: string; status: 'started' | 'completed'; details: string }>;
export type RecommendationEvent = AgentEvent<{ recommendationId: string; severity: 'high' | 'medium' | 'low'; message: string }>;
export type SimulationEvent = AgentEvent<{ nodeId: string; status: string; step: number }>;

export class AgentEventBus {
  private readonly listeners = new Map<string, Array<(event: AgentEvent<Record<string, unknown>>) => void>>();
  publish<T extends Record<string, unknown>>(event: AgentEvent<T>): void { (this.listeners.get(event.type) ?? []).forEach((listener) => listener(event)); }
  subscribe(type: string, listener: (event: AgentEvent<Record<string, unknown>>) => void): void { this.listeners.set(type, [...(this.listeners.get(type) ?? []), listener]); }
}
