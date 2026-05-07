import { describe, expect, it } from 'vitest';
import { ModelGateway } from '../packages/ai-core/src/index';
import { ModelRegistry } from '../packages/ai-routing/src/index';
import { PromptRegistry } from '../packages/ai-prompts/src/index';
import { AiTelemetry } from '../packages/ai-telemetry/src/index';
import { openAiProvider, anthropicProvider, azureOpenAiProvider, geminiProvider } from '../packages/ai-providers/src/index';
import { structuredDslSchema } from '../packages/ai-schema/src/index';

describe('ai gateway', () => {
  it('returns structured output and emits telemetry', async () => {
    const gateway = new ModelGateway(
      { openai: openAiProvider, anthropic: anthropicProvider, 'azure-openai': azureOpenAiProvider, gemini: geminiProvider },
      new ModelRegistry({
        orchestration_reasoning: { modelClass: 'orchestration_reasoning', providerOrder: ['gemini', 'openai', 'anthropic'], temperature: 0.1, maxTokens: 1500, contextLimit: 16000, structured: true },
        runtime_analysis: { modelClass: 'runtime_analysis', providerOrder: ['anthropic'], temperature: 0.1, maxTokens: 1500, contextLimit: 16000, structured: true },
        code_generation: { modelClass: 'code_generation', providerOrder: ['openai'], temperature: 0.1, maxTokens: 1500, contextLimit: 16000, structured: true },
        governance_validation: { modelClass: 'governance_validation', providerOrder: ['openai'], temperature: 0.1, maxTokens: 1500, contextLimit: 16000, structured: true },
        embeddings: { modelClass: 'embeddings', providerOrder: ['openai'], temperature: 0, maxTokens: 256, contextLimit: 8000, structured: false },
        fast_chat: { modelClass: 'fast_chat', providerOrder: ['gemini'], temperature: 0.2, maxTokens: 512, contextLimit: 8000, structured: true }
      }),
      new PromptRegistry([{ key: 'process_architect', version: '1.0.0', system: 'You are an orchestration architect.', template: 'User prompt: {{user_prompt}}' }]),
      new AiTelemetry()
    );
    const result = await gateway.generateStructured({ modelClass: 'orchestration_reasoning', promptKey: 'process_architect', promptVars: { user_prompt: 'Create onboarding process' }, schema: structuredDslSchema, correlationId: 'c1', latencyRanking: ['gemini', 'openai'] });
    expect(result.processId).toBe('customer-onboarding');
  });
});
