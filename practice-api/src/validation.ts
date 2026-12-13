import { z } from 'zod';
export const draftSchema = z.strictObject({
  customerId: z.uuid(),
  items: z.array(z.strictObject({
    sku: z.string().trim().min(1).max(40),
    quantity: z.number().int().min(1).max(100),
  })).min(1).max(20),
}).refine(draft => new Set(draft.items.map(item => item.sku)).size === draft.items.length,
  'Duplicate SKU');
export const patchSchema = z.strictObject({
  status: z.enum(['pending', 'confirmed']), expectedVersion: z.number().int().positive().max(2147483646),
});
export const listSchema = z.strictObject({
  limit: z.string().regex(/^(?:[1-9]|[1-4][0-9]|50)$/).default('10').transform(Number),
  status: z.enum(['pending', 'confirmed']).optional(),
});
export const uuidSchema = z.uuid();
export type Draft = z.infer<typeof draftSchema>;
export type Patch = z.infer<typeof patchSchema>;
export class Problem extends Error {
  constructor(public status: number, public title: string) { super(title); }
}
