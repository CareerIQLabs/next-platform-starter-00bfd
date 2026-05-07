export interface CacheEntry<T> { value: T; expiresAt: number; }
export class SemanticCache<T> {
  private readonly store = new Map<string, CacheEntry<T>>();
  get(key: string): T | null { const entry = this.store.get(key); if (!entry || Date.now() > entry.expiresAt) return null; return entry.value; }
  set(key: string, value: T, ttlMs: number): void { this.store.set(key, { value, expiresAt: Date.now() + ttlMs }); }
  invalidate(prefix: string): void { [...this.store.keys()].filter((k) => k.startsWith(prefix)).forEach((k) => this.store.delete(k)); }
}
