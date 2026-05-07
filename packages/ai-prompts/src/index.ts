import { createHash } from 'node:crypto';

export interface PromptTemplate { key: string; version: string; system: string; template: string; }
export interface ResolvedPrompt { key: string; version: string; hash: string; content: string; }

export class PromptRegistry {
  constructor(private readonly templates: PromptTemplate[]) {}
  resolve(key: string, values: Record<string, string>): ResolvedPrompt {
    const template = this.templates.find((t) => t.key === key);
    if (!template) throw new Error(`Missing prompt template ${key}`);
    const content = Object.entries(values).reduce((acc, [k, v]) => acc.replaceAll(`{{${k}}}`, v), `${template.system}\n${template.template}`);
    return { key: template.key, version: template.version, hash: createHash('sha256').update(content).digest('hex'), content };
  }
}
