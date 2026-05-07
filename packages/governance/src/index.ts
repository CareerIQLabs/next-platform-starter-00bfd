export interface RbacPolicy { role: string; actions: string[]; }
export interface TenantContext { tenantId: string; userId: string; roles: string[]; }
export function canAccess(policy: RbacPolicy, context: TenantContext, action: string): boolean { return context.roles.includes(policy.role) && policy.actions.includes(action); }
export function sanitizePrompt(input: string): string { return input.replace(/<script/gi, '&lt;script'); }
