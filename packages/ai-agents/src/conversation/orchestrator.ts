import { compileToBpmnXml } from '@bpmn-compiler/index';
import { analyzeRuntime } from '../runtime-analysis/index';
import { buildDslFromIntent } from '@process-dsl/index';
import { extractIntent } from '@process-dsl/index';
import { simulateProcess } from '@runtime-engine/index';

export interface ConversationResponse { intentSummary: string; dslProcessId: string; bpmnXml: string; recommendationCount: number; }

export function runConversationPipeline(prompt: string): ConversationResponse {
  const intent = extractIntent(prompt);
  const dsl = buildDslFromIntent(intent);
  const bpmnXml = compileToBpmnXml(dsl);
  const simulation = simulateProcess(dsl);
  const recommendations = analyzeRuntime(simulation);
  return {
    intentSummary: `process=${intent.processType};fraud=${intent.includeFraudCheck};manual=${intent.includeManualApproval}`,
    dslProcessId: dsl.processId,
    bpmnXml,
    recommendationCount: recommendations.length
  };
}
