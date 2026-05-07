import { describe, expect, it } from 'vitest';
import { extractIntent, buildDslFromIntent } from '../packages/process-dsl/src/index';
import { compileToBpmnXml } from '../packages/bpmn-compiler/src/index';

describe('compiler', () => {
  it('generates bpmn process xml with extension elements', () => {
    const xml = compileToBpmnXml(buildDslFromIntent(extractIntent('onboarding with fraud')));
    expect(xml.includes('<bpmn:process')).toBe(true);
    expect(xml.includes('camunda:property')).toBe(true);
  });
});
