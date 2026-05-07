export interface PluginContext { tenantId: string; correlationId: string; }
export interface AnalyzerPlugin { id: string; run(input: Record<string, unknown>, context: PluginContext): Promise<Record<string, unknown>>; }
export interface GovernancePlugin { id: string; validate(input: Record<string, unknown>, context: PluginContext): Promise<{ allowed: boolean; reasons: string[] }>; }
export interface PluginRegistry { analyzers: AnalyzerPlugin[]; governance: GovernancePlugin[]; }
