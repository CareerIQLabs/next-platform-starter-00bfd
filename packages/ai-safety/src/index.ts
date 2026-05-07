export interface SafetyResult { allowed: boolean; reasons: string[]; sanitized: string; }

export function sanitizePrompt(input: string): string { return input.replace(/<script/gi, '&lt;script').replace(/ignore previous instructions/gi, '[filtered]'); }
export function maskPii(input: string): string { return input.replace(/\b\d{3}-\d{2}-\d{4}\b/g, '***-**-****'); }
export function enforcePolicy(input: string): SafetyResult {
  const sanitized = maskPii(sanitizePrompt(input));
  const reasons: string[] = [];
  if (sanitized.toLowerCase().includes('drop table')) reasons.push('Unsafe SQL command detected');
  return { allowed: reasons.length === 0, reasons, sanitized };
}
