export interface JsonSchema<T> { name: string; validate: (input: unknown) => input is T; }
export interface StructuredDslOutput { processId: string; nodes: Array<{ id: string; kind: string }>; edges: Array<{ from: string; to: string }>; }
export const structuredDslSchema: JsonSchema<StructuredDslOutput> = {
  name: 'StructuredDslOutput',
  validate: (input): input is StructuredDslOutput => {
    if (typeof input !== 'object' || input === null) return false;
    const value = input as Record<string, unknown>;
    return typeof value.processId === 'string' && Array.isArray(value.nodes) && Array.isArray(value.edges);
  }
};
