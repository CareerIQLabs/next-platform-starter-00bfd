import { createServer } from 'node:http';
import { runConversationPipeline, analyzeRuntime } from '@ai-agents/index';
import { buildDslFromIntent, extractIntent } from '@process-dsl/index';
import { compileToBpmnXml, validateProcess } from '@bpmn-compiler/index';
import { simulateProcess } from '@runtime-engine/index';
import { mineProcess } from '@process-mining/index';
import { analyzeArchitecture } from '@architecture-intelligence/index';
import { optimizeProcess } from '@optimization-engine/index';
import { planHealingActions } from '@self-healing/index';
import { debugIncident } from '@incident-debugger/index';
import { explainProcess } from '@explainability/index';
import { scoreOrchestrationHealth } from '@health-engine/index';
import { routeModel } from '@model-router/index';
import { buildReasoningTrace } from '@reasoning-trace/index';
import { buildOperationCenter } from '@operation-center/index';

function json(body: unknown): string { return JSON.stringify(body); }

const server = createServer(async (req, res) => {
  const chunks: Uint8Array[] = [];
  for await (const chunk of req) chunks.push(chunk as Uint8Array);
  const payloadText = Buffer.concat(chunks).toString('utf-8') || '{}';
  const payload = JSON.parse(payloadText) as Record<string, string>;

  if (req.url === '/generate-process' && req.method === 'POST') {
    const output = runConversationPipeline(payload.prompt ?? '');
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json(output)); return;
  }
  if (req.url === '/simulate' && req.method === 'POST') {
    const dsl = buildDslFromIntent(extractIntent(payload.prompt ?? ''));
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json(simulateProcess(dsl))); return;
  }
  if (req.url === '/validate' && req.method === 'POST') {
    const dsl = buildDslFromIntent(extractIntent(payload.prompt ?? ''));
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json(validateProcess(dsl))); return;
  }
  if (req.url === '/runtime-metrics' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json({ processId: 'customer-onboarding', activeInstances: 3, failedTasks: 1, slaBreaches: 2, updatedAt: new Date().toISOString() })); return;
  }
  if (req.url === '/recommendations' && req.method === 'GET') {
    const dsl = buildDslFromIntent(extractIntent('create onboarding workflow with fraud checks and manual approval'));
    const simulation = simulateProcess(dsl);
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json(analyzeRuntime(simulation))); return;
  }

  if (req.url === '/intelligence/report' && req.method === 'POST') {
    const dsl = buildDslFromIntent(extractIntent(payload.prompt ?? ''));
    const simulation = simulateProcess(dsl);
    const runtimeEvents = simulation.executionTimeline.map((e) => ({ processId: dsl.processId, instanceId: 'demo-instance', nodeId: e.nodeId, eventType: e.status === 'failed' ? 'fail' : 'enter', ts: e.ts, durationMs: e.status === 'sla-warning' ? 5000 : 1000 }));
    const mining = mineProcess(runtimeEvents, dsl.nodes.map((n) => n.id));
    const architecture = analyzeArchitecture(dsl);
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json({ mining, architecture })); return;
  }


  if (req.url === '/autonomous/intelligence' && req.method === 'POST') {
    const dsl = buildDslFromIntent(extractIntent(payload.prompt ?? ''));
    const simulation = simulateProcess(dsl);
    const optimization = optimizeProcess(dsl);
    const healing = planHealingActions(simulation);
    const incident = debugIncident(dsl, simulation);
    const explainability = explainProcess(dsl, simulation);
    const health = scoreOrchestrationHealth(dsl, simulation);
    const modelRoute = routeModel({ task: 'architecture-reasoning', tokenBudget: 16000 });
    const reasoningTrace = buildReasoningTrace('opt_async_sap');
    const operationCenter = buildOperationCenter([{ processId: dsl.processId, activeInstances: 1, failedTasks: simulation.failedTasks.length, slaBreaches: simulation.slaViolations.length, updatedAt: new Date().toISOString() }], health);
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json({ optimization, healing, incident, explainability, health, modelRoute, reasoningTrace, operationCenter })); return;
  }

  if (req.url === '/deploy' && req.method === 'POST') {
    const dsl = buildDslFromIntent(extractIntent(payload.prompt ?? ''));
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(json({ deploymentId: `dep_${dsl.processId}_001`, status: 'accepted', bpmnSize: compileToBpmnXml(dsl).length })); return;
  }
  res.writeHead(404); res.end();
});
server.listen(Number(process.env.API_PORT ?? 4101));
