export interface SearchDocument { id: string; text: string; embedding: number[]; metadata: Record<string, string>; }
export interface RetrievalResult { id: string; score: number; text: string; }

export function cosine(a: number[], b: number[]): number { const dot = a.reduce((acc, val, i) => acc + val * (b[i] ?? 0), 0); const ma = Math.sqrt(a.reduce((acc, val) => acc + val * val, 0)); const mb = Math.sqrt(b.reduce((acc, val) => acc + val * val, 0)); return dot / (ma * mb || 1); }
export function semanticSearch(queryEmbedding: number[], docs: SearchDocument[], topK = 3): RetrievalResult[] {
  return docs.map((d) => ({ id: d.id, text: d.text, score: cosine(queryEmbedding, d.embedding) })).sort((a, b) => b.score - a.score).slice(0, topK);
}
