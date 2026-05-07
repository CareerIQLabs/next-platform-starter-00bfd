export type AiModelClass = 'orchestration_reasoning' | 'runtime_analysis' | 'code_generation' | 'governance_validation' | 'embeddings' | 'fast_chat';
export interface ModelProfile { modelClass: AiModelClass; providerOrder: string[]; temperature: number; maxTokens: number; contextLimit: number; structured: boolean; }
export class ModelRegistry {
  constructor(private readonly profiles: Record<AiModelClass, ModelProfile>) {}
  get(modelClass: AiModelClass): ModelProfile { return this.profiles[modelClass]; }
}
export function selectProvider(profile: ModelProfile, latencyRanking: string[]): string {
  return latencyRanking.find((p) => profile.providerOrder.includes(p)) ?? profile.providerOrder[0];
}
