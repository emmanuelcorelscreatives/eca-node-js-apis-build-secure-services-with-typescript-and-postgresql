import { Problem, type Draft } from './validation.js';

/** Injected functional boundary only: no URL, fetch, socket or network client. */
export type Availability = (items: Draft['items'], signal: AbortSignal) => Promise<unknown>;
export async function checkAvailability(check: Availability, items: Draft['items'], timeoutMs: number) {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      Promise.resolve().then(() => check(items, controller.signal)),
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => {
          controller.abort();
          reject(new Problem(503, 'Availability unavailable'));
        }, timeoutMs);
      }),
    ]);
    if (typeof result === 'object' && result !== null &&
        'available' in result && typeof result.available === 'boolean') {
      return result.available;
    }
    throw new Error('Invalid availability response');
  } catch {
    throw new Problem(503, 'Availability unavailable');
  } finally {
    if (timer !== undefined) clearTimeout(timer);
    controller.abort();
  }
}

/** Bounded, per-app, fixed window for authenticated create requests. Not distributed. */
export class CreateLimiter {
  private readonly entries = new Map<string, {start: number; count: number}>();
  constructor(private readonly max: number, private readonly windowMs: number,
    private readonly capacity: number, private readonly now: () => number) {}
  admit(subject: string) {
    const now = this.now();
    for (const [key, value] of this.entries) {
      if (now - value.start >= this.windowMs) this.entries.delete(key);
    }
    let entry = this.entries.get(subject);
    if (!entry) {
      if (this.entries.size >= this.capacity) throw new Problem(503, 'Create admission unavailable');
      entry = {start:now,count:0};
      this.entries.set(subject,entry);
    }
    if (entry.count >= this.max) throw new Problem(429, 'Create limit reached');
    entry.count++;
  }
}
export interface ReliabilityOptions {
  availability: Availability;
  timeoutMs: number;
  limit: {max: number; windowMs: number; capacity: number; now?: () => number};
}
export function validateReliability(options: ReliabilityOptions) {
  for (const value of [options.timeoutMs, options.limit.max, options.limit.windowMs, options.limit.capacity]) {
    if (!Number.isSafeInteger(value) || value < 1 || value > 2147483647) {
      throw new Error('Reliability settings must be bounded positive integers');
    }
  }
}
