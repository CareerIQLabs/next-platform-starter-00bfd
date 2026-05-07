export interface ContextLayer { name: 'conversation' | 'process-dsl' | 'runtime-telemetry' | 'graph' | 'governance' | 'deployment-history' | 'patterns'; content: string; priority: number; estimatedTokens: number; }
export interface BuiltContext { text: string; usedTokens: number; selectedLayers: string[]; }

export function buildContext(layers: ContextLayer[], maxTokens: number): BuiltContext {
  const sorted = [...layers].sort((a, b) => b.priority - a.priority);
  let used = 0; const selected: ContextLayer[] = [];
  for (const layer of sorted) { if (used + layer.estimatedTokens > maxTokens) continue; selected.push(layer); used += layer.estimatedTokens; }
  return { text: selected.map((l) => `[${l.name}] ${l.content}`).join('\n'), usedTokens: used, selectedLayers: selected.map((l) => l.name) };
}
