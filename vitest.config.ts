import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  test: { include: ['tests/**/*.test.ts'] },
  resolve: {
    alias: {
      '@shared-types': resolve(__dirname, 'packages/shared-types/src'),
      '@process-dsl': resolve(__dirname, 'packages/process-dsl/src'),
      '@bpmn-compiler': resolve(__dirname, 'packages/bpmn-compiler/src'),
      '@runtime-engine': resolve(__dirname, 'packages/runtime-engine/src'),
      '@ai-agents': resolve(__dirname, 'packages/ai-agents/src'),
      '@process-mining': resolve(__dirname, 'packages/process-mining/src'),
      '@architecture-intelligence': resolve(__dirname, 'packages/architecture-intelligence/src'),
      '@optimization-engine': resolve(__dirname, 'packages/optimization-engine/src'),
      '@self-healing': resolve(__dirname, 'packages/self-healing/src'),
      '@incident-debugger': resolve(__dirname, 'packages/incident-debugger/src'),
      '@explainability': resolve(__dirname, 'packages/explainability/src'),
      '@health-engine': resolve(__dirname, 'packages/health-engine/src'),
      '@model-router': resolve(__dirname, 'packages/model-router/src'),
      '@reasoning-trace': resolve(__dirname, 'packages/reasoning-trace/src'),
      '@operation-center': resolve(__dirname, 'packages/operation-center/src'),
      '@autonomous-refactor': resolve(__dirname, 'packages/autonomous-refactor/src'),
      '@digital-twin': resolve(__dirname, 'packages/digital-twin/src'),
      '@ai-core': resolve(__dirname, 'packages/ai-core/src'),
      '@ai-routing': resolve(__dirname, 'packages/ai-routing/src'),
      '@ai-providers': resolve(__dirname, 'packages/ai-providers/src'),
      '@ai-prompts': resolve(__dirname, 'packages/ai-prompts/src'),
      '@ai-memory': resolve(__dirname, 'packages/ai-memory/src'),
      '@ai-rag': resolve(__dirname, 'packages/ai-rag/src'),
      '@ai-safety': resolve(__dirname, 'packages/ai-safety/src'),
      '@ai-telemetry': resolve(__dirname, 'packages/ai-telemetry/src'),
      '@ai-context': resolve(__dirname, 'packages/ai-context/src'),
      '@ai-schema': resolve(__dirname, 'packages/ai-schema/src'),
      '@ai-cache': resolve(__dirname, 'packages/ai-cache/src')
    }
  }
});
