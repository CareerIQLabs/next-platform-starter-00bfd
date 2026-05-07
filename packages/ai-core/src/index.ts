import type { BaseLlmProvider, GenerateRequest } from '@ai-providers/index';
import type { ModelRegistry } from '@ai-routing/index';
import { selectProvider } from '@ai-routing/index';
import type { PromptRegistry } from '@ai-prompts/index';
import { enforcePolicy } from '@ai-safety/index';
import type { AiTelemetry } from '@ai-telemetry/index';
import type { JsonSchema } from '@ai-schema/index';

export interface GatewayRequest<T> { modelClass: Parameters<ModelRegistry['get']>[0]; promptKey: string; promptVars: Record<string, string>; schema: JsonSchema<T>; correlationId: string; latencyRanking: string[]; }

export class ModelGateway {
  constructor(private readonly providers: Record<string, BaseLlmProvider>, private readonly models: ModelRegistry, private readonly prompts: PromptRegistry, private readonly telemetry: AiTelemetry) {}

  async generateStructured<T>(req: GatewayRequest<T>): Promise<T> {
    const prompt = this.prompts.resolve(req.promptKey, req.promptVars);
    const safety = enforcePolicy(prompt.content);
    if (!safety.allowed) throw new Error(`Policy blocked prompt: ${safety.reasons.join(',')}`);
    const profile = this.models.get(req.modelClass);
    const providerKey = selectProvider(profile, req.latencyRanking);
    const provider = this.providers[providerKey] ?? this.providers[profile.providerOrder[0]];
    const llmReq: GenerateRequest = { model: profile.modelClass, messages: [{ role: 'system', content: 'Return valid JSON only.' }, { role: 'user', content: safety.sanitized }], temperature: profile.temperature, maxTokens: profile.maxTokens };
    const started = Date.now();
    try {
      const parsed = await provider.structured(llmReq, (raw) => JSON.parse(raw) as T);
      if (!req.schema.validate(parsed)) throw new Error(`Schema validation failed for ${req.schema.name}`);
      this.telemetry.record({ type: 'response', correlationId: req.correlationId, provider: provider.name, model: llmReq.model, latencyMs: Date.now() - started, tokensIn: 100, tokensOut: 40, promptVersion: prompt.version, costUsd: 0.002 });
      return parsed;
    } catch (error) {
      this.telemetry.record({ type: 'failure', correlationId: req.correlationId, provider: provider.name, model: llmReq.model, latencyMs: Date.now() - started, tokensIn: 100, tokensOut: 0, promptVersion: prompt.version, costUsd: 0 });
      throw error;
    }
  }
}
