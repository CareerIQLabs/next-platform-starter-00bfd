export interface ParseResult<T> { success: boolean; data?: T; errors?: string[]; }
export interface Schema<T> { parse(input: unknown): ParseResult<T>; }
export const stringSchema: Schema<string> = { parse: (input) => typeof input === 'string' ? { success: true, data: input } : { success: false, errors: ['Expected string'] } };
export const booleanSchema: Schema<boolean> = { parse: (input) => typeof input === 'boolean' ? { success: true, data: input } : { success: false, errors: ['Expected boolean'] } };
