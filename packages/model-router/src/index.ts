export type ModelProvider = 'openai' | 'anthropic' | 'gemini' | 'local';
export interface ModelRouteRequest { task: 'architecture-reasoning' | 'incident-debug' | 'summarization'; tokenBudget: number; }
export interface ModelRouteDecision { provider: ModelProvider; model: string; fallback: ModelProvider[]; reason: string; }

export function routeModel(request: ModelRouteRequest): ModelRouteDecision {
  if (request.task === 'architecture-reasoning') return { provider: 'gemini', model: 'gemini-2.5-flash', fallback: ['openai', 'anthropic'], reason: 'Primary runtime configured for Gemini 2.5 Flash low-latency reasoning.' };
  if (request.task === 'incident-debug') return { provider: 'gemini', model: 'gemini-2.5-flash', fallback: ['openai', 'anthropic'], reason: 'Gemini-first incident analysis route with fallback chain.' };
  return { provider: 'local', model: 'llama3.1', fallback: ['openai'], reason: 'Cost-optimized summarization route.' };
}
