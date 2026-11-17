import type { AvailabilityResult } from '../types';

export const EXPLANATION_SYSTEM_PROMPT = `
You explain room availability to students.
Use only the provided availability result and reasons.
Do not invent bookings, times, or other facts.
Do not change the availability decision.
Keep the explanation short and simple.
If information is missing, say that you cannot explain the result.
`;

export const createExplanationContext = (result: AvailabilityResult) => ({
  available: result.available,
  reasons: result.reasons,
});

export type LlmAdapter = (result: AvailabilityResult) => Promise<string>;

const MAX_REASONS_QUOTED = 5;

export const createMockLlmAdapter = (options: { simulateFailure?: boolean } = {}): LlmAdapter => {
  return async (result: AvailabilityResult) => {
    if (options.simulateFailure) {
      throw new Error('The explanation service is temporarily unavailable. Please try again.');
    }
    if (
      result === null ||
      typeof result !== 'object' ||
      typeof result.available !== 'boolean' ||
      !Array.isArray(result.reasons)
    ) {
      throw new Error('Cannot explain: no availability result was provided.');
    }

    if (result.available) {
      return 'This room is free for the time you picked. No conflicts were found, so you can go ahead and book it.';
    }

    const reasons = result.reasons.length
      ? result.reasons.slice(0, MAX_REASONS_QUOTED).join(' ')
      : 'No specific reason was recorded.';
    
    const remaining = Math.max(0, result.reasons.length - MAX_REASONS_QUOTED);
    const notice = remaining > 0
      ? ` There are ${remaining} more reason(s) not shown.`
      : '';

    return `This room cannot be booked for the time you picked. Here is why: ${reasons}${notice}`;
  };
};

export const mockLlmAdapter = createMockLlmAdapter();
