'use client';
import { useMemo, useState } from 'react';
import { runConversationPipeline } from '@ai-agents/index';
import { buildDslFromIntent, extractIntent } from '@process-dsl/index';
import { simulateProcess } from '@runtime-engine/index';
import { analyzeRuntime } from '@ai-agents/index';

export default function Home(): JSX.Element {
  const [prompt, setPrompt] = useState('Create onboarding workflow with KYC and fraud checks.');
  const output = useMemo(() => runConversationPipeline(prompt), [prompt]);
  const dsl = useMemo(() => buildDslFromIntent(extractIntent(prompt)), [prompt]);
  const sim = useMemo(() => simulateProcess(dsl), [dsl]);
  const recs = useMemo(() => analyzeRuntime(sim), [sim]);

  return <main className='min-h-screen bg-zinc-950 text-zinc-100 p-5 grid grid-cols-12 gap-4'>
    <section className='col-span-3 rounded-xl border border-white/10 bg-white/5 p-4'><h2>Chat</h2><textarea value={prompt} onChange={(e)=>setPrompt(e.target.value)} className='w-full h-40 bg-zinc-900 p-2 text-xs'/><p className='text-xs mt-2'>{output.intentSummary}</p></section>
    <section className='col-span-5 rounded-xl border border-white/10 bg-white/5 p-4'><h2>BPMN XML</h2><pre className='text-[10px] max-h-96 overflow-auto'>{output.bpmnXml}</pre></section>
    <section className='col-span-4 rounded-xl border border-white/10 bg-white/5 p-4'><h2>Runtime + AI</h2><ul className='text-xs'>{sim.executionTimeline.slice(0,12).map((e)=><li key={`${e.step}-${e.nodeId}-${e.status}`}>{e.step} {e.nodeId} {e.status}</li>)}</ul><h3 className='mt-2'>Recommendations</h3><ul className='text-xs'>{recs.map((r)=><li key={r.id}>{r.summary} → {r.action}</li>)}</ul></section>
  </main>;
}
