import type { ProcessDsl } from '@shared-types/index';

export interface DeploymentRisk { score: number; blastRadius: string[]; riskyChanges: string[]; summary: string; }

export function assessDeploymentRisk(previousDsl: ProcessDsl, nextDsl: ProcessDsl): DeploymentRisk {
  const prevNodes = new Set(previousDsl.nodes.map((n) => n.id));
  const nextNodes = new Set(nextDsl.nodes.map((n) => n.id));
  const added = [...nextNodes].filter((n) => !prevNodes.has(n));
  const removed = [...prevNodes].filter((n) => !nextNodes.has(n));
  const riskyChanges = [...added.map((n) => `Added node ${n}`), ...removed.map((n) => `Removed node ${n}`)];
  const score = Math.min(100, riskyChanges.length * 20 + (nextDsl.nodes.some((n) => n.integration?.synchronous) ? 20 : 0));
  return { score, blastRadius: [...added, ...removed], riskyChanges, summary: `Risk score ${score} with ${riskyChanges.length} topology deltas.` };
}
