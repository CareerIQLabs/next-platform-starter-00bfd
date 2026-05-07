export interface ConversationTurn { id: string; role: 'user' | 'assistant'; content: string; ts: string; }
export class AiMemoryStore {
  private readonly turns = new Map<string, ConversationTurn[]>();
  append(threadId: string, turn: ConversationTurn): void { this.turns.set(threadId, [...(this.turns.get(threadId) ?? []), turn]); }
  get(threadId: string): ConversationTurn[] { return this.turns.get(threadId) ?? []; }
}
