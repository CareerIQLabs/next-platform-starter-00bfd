export interface ProcessKnowledgeNode { id: string; label: 'Process' | 'Task' | 'API' | 'Owner' | 'SLA' | 'Metric' | 'Incident' | 'Deployment' | 'Worker'; properties: Record<string, string | number>; }
export interface GraphEdge { fromId: string; toId: string; relation: 'CALLS_API' | 'OWNED_BY' | 'IMPACTS_SLA' | 'GENERATES_INCIDENT' | 'DEPENDS_ON' | 'DEPLOYED_BY'; }
export interface GraphMemoryRepository { upsert(node: ProcessKnowledgeNode): Promise<void>; link(edge: GraphEdge): Promise<void>; queryByProcess(processId: string): Promise<ProcessKnowledgeNode[]>; }

export interface SemanticGraphEngine {
  traverse(startId: string, maxDepth: number): Promise<ProcessKnowledgeNode[]>;
  impactAnalysis(nodeId: string): Promise<ProcessKnowledgeNode[]>;
  semanticSearch(query: string): Promise<ProcessKnowledgeNode[]>;
}
