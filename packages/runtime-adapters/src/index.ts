export interface RuntimeAdapter {
  runtime: 'camunda' | 'temporal' | 'conductor' | 'step-functions';
  deploy(bpmnXml: string): Promise<{ deploymentId: string }>;
  startInstance(processId: string, variables: Record<string, unknown>): Promise<{ instanceId: string }>;
  fetchIncidents(processId: string): Promise<Array<{ id: string; message: string }>>;
}
