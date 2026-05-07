import type { ProcessDsl, ProcessNode, ValidationIssue } from '@shared-types/index';
import { normalizeDsl, validateGraph } from '@process-dsl/index';

function bpmnTag(node: ProcessNode): string {
  if (node.kind === 'start-event') return 'startEvent';
  if (node.kind === 'end-event') return 'endEvent';
  if (node.kind === 'service-task') return 'serviceTask';
  if (node.kind === 'user-task') return 'userTask';
  if (node.kind === 'exclusive-gateway') return 'exclusiveGateway';
  if (node.kind === 'compensation-event') return 'intermediateThrowEvent';
  return 'boundaryEvent';
}

export function validateProcess(dsl: ProcessDsl): ValidationIssue[] { return validateGraph(normalizeDsl(dsl)); }

export function compileToBpmnXml(dslInput: ProcessDsl): string {
  const dsl = normalizeDsl(dslInput);
  const issues = validateProcess(dsl);
  if (issues.some((issue) => issue.severity === 'error')) throw new Error(issues.map((issue) => issue.message).join('; '));

  const nodes = dsl.nodes.map((node) => {
    const ext = node.retryPolicy ? `<bpmn:extensionElements><camunda:properties><camunda:property name="retry.retries" value="${node.retryPolicy.retries}"/><camunda:property name="retry.backoff" value="${node.retryPolicy.backoff}"/></camunda:properties></bpmn:extensionElements>` : '';
    const attached = node.attachedToRef ? ` attachedToRef="${node.attachedToRef}"` : '';
    return `<bpmn:${bpmnTag(node)} id="${node.id}" name="${node.name}"${attached}>${ext}</bpmn:${bpmnTag(node)}>`;
  }).join('');

  const flows = dsl.edges.map((edge) => `<bpmn:sequenceFlow id="${edge.id}" sourceRef="${edge.from}" targetRef="${edge.to}"/>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?><bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:camunda="http://camunda.org/schema/1.0/bpmn"><bpmn:process id="${dsl.processId}" isExecutable="true">${nodes}${flows}</bpmn:process></bpmn:definitions>`;
}
