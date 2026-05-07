import type { ModelGateway } from '@ai-core/index';
import { structuredDslSchema } from '@ai-schema/index';

export class ProcessArchitectAgent {
  constructor(private readonly gateway: ModelGateway) {}
  async run(prompt: string, correlationId: string): Promise<{ processId: string }> {
    const result = await this.gateway.generateStructured({ modelClass: 'orchestration_reasoning', promptKey: 'process_architect', promptVars: { user_prompt: prompt }, schema: structuredDslSchema, correlationId, latencyRanking: ['gemini', 'openai', 'anthropic', 'azure-openai'] });
    return { processId: result.processId };
  }
}
