export interface LlmMessage { role: 'system' | 'user' | 'assistant'; content: string; }
export interface GenerateRequest { model: string; messages: LlmMessage[]; temperature: number; maxTokens: number; }
export interface GenerateResponse { content: string; tokensIn: number; tokensOut: number; provider: string; model: string; }
export interface BaseLlmProvider { name: string; generate(req: GenerateRequest): Promise<GenerateResponse>; stream(req: GenerateRequest): AsyncGenerator<string>; embeddings(input: string[]): Promise<number[][]>; structured<T>(req: GenerateRequest, parse: (raw: string) => T): Promise<T>; }

class MockProvider implements BaseLlmProvider {
  constructor(public readonly name: string) {}
  async generate(req: GenerateRequest): Promise<GenerateResponse> { return { content: JSON.stringify({ processId: 'customer-onboarding', nodes: [{ id: 'start', kind: 'start-event' }], edges: [] }), tokensIn: 100, tokensOut: 40, provider: this.name, model: req.model }; }
  async *stream(req: GenerateRequest): AsyncGenerator<string> { const content = (await this.generate(req)).content; for (const token of content.split('')) yield token; }
  async embeddings(input: string[]): Promise<number[][]> { return input.map((t) => [t.length / 10, 0.5, 0.25]); }
  async structured<T>(req: GenerateRequest, parse: (raw: string) => T): Promise<T> { return parse((await this.generate(req)).content); }
}

export const openAiProvider = new MockProvider('openai');
export const anthropicProvider = new MockProvider('anthropic');
export const azureOpenAiProvider = new MockProvider('azure-openai');
export const geminiProvider = new MockProvider('gemini');
