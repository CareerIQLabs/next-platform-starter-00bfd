import type { ProcessDsl } from '@shared-types/index';

export interface RefactorPlan { summary: string; changes: string[]; updatedDsl: ProcessDsl; }

export function applyRefactorCommand(dsl: ProcessDsl, command: 'convert-sap-to-async'): RefactorPlan {
  const updatedNodes = dsl.nodes.map((n) => n.id === 'sap' && n.integration ? { ...n, integration: { ...n.integration, synchronous: false } } : n);
  const updatedDsl: ProcessDsl = { ...dsl, version: `${dsl.version}-refactored`, nodes: updatedNodes };
  return { summary: 'Converted SAP integration to async.', changes: ['sap.integration.synchronous: true -> false'], updatedDsl };
}
