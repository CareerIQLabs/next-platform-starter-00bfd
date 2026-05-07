import { describe, expect, it } from 'vitest';
import { mineProcess } from '../packages/process-mining/src/index';

describe('process mining', () => {
  it('builds topology and bottleneck report', () => {
    const report = mineProcess([
      { processId: 'p1', instanceId: 'i1', nodeId: 'start', eventType: 'enter', ts: '2026-01-01T00:00:00Z' },
      { processId: 'p1', instanceId: 'i1', nodeId: 'kyc', eventType: 'enter', ts: '2026-01-01T00:00:01Z', durationMs: 1000 },
      { processId: 'p1', instanceId: 'i1', nodeId: 'sap', eventType: 'enter', ts: '2026-01-01T00:00:02Z', durationMs: 5000 }
    ], ['start', 'kyc', 'fraud', 'sap', 'end']);
    expect(report.bottlenecks.length).toBeGreaterThan(0);
    expect(report.slaHotspots.includes('sap')).toBe(true);
  });
});
