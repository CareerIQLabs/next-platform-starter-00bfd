import { EventEmitter } from 'node:events';

export type TelemetryEventType = 'process-started' | 'task-completed' | 'task-failed' | 'retry-triggered' | 'sla-warning' | 'process-completed';
export interface TelemetryEvent { type: TelemetryEventType; processId: string; nodeId?: string; timestamp: string; correlationId: string; }

export class TelemetryStream {
  private readonly emitter = new EventEmitter();
  publish(event: TelemetryEvent): void { this.emitter.emit('event', event); }
  subscribe(handler: (event: TelemetryEvent) => void): () => void { this.emitter.on('event', handler); return () => this.emitter.off('event', handler); }
}
