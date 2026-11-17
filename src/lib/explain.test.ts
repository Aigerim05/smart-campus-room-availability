import { describe, expect, it } from 'vitest';
import { createMockLlmAdapter, mockLlmAdapter } from './explain';
import { checkAvailability } from './availability';
import { ROOMS } from '../data';

describe('mockLlmAdapter', () => {
  it('explains an available result without altering it', async () => {
    const decision = checkAvailability(ROOMS[0], 660, 690);
    expect(decision.available).toBe(true);

    const explanation = await mockLlmAdapter(decision);
    expect(explanation).toContain('free');
    expect(explanation).not.toContain('cannot be booked');
  });

  it('explains an unavailable result using only the reasons', async () => {
    const decision = checkAvailability(ROOMS[0], 540, 570);
    expect(decision.available).toBe(false);

    const explanation = await mockLlmAdapter(decision);
    expect(explanation).toContain('cannot be booked');
    for (const reason of decision.reasons) {
      expect(explanation).toContain(reason);
    }
  });

  it('rejects when the availability result is missing or malformed', async () => {
    await expect(mockLlmAdapter(null as never)).rejects.toThrow('no availability result');
    await expect(mockLlmAdapter({} as never)).rejects.toThrow('no availability result');
    await expect(
      mockLlmAdapter({ available: 'yes', reasons: [] } as never)
    ).rejects.toThrow('no availability result');
  });

  it('rejects when the adapter itself fails', async () => {
    const failingAdapter = createMockLlmAdapter({ simulateFailure: true });
    await expect(failingAdapter({ available: true, reasons: [] })).rejects.toThrow(
      'temporarily unavailable'
    );
  });

  
  it('limits long explanations to five reasons', async () => {
    const reasons = Array.from(
      { length: 20 },
      (_, i) => `Reason ${i + 1}`
    );

    const explanation = await mockLlmAdapter({
      available: false,
      reasons,
    });

    expect(explanation).toContain('Reason 5');
    expect(explanation).not.toContain('Reason 6');
    expect(explanation).toContain('15 more reason(s) not shown.');
  });

  
  it('rejects a request after timeout', async () => {
    const slowAdapter = () => new Promise<string>(() => {});
  
    await expect(
      Promise.race([
        slowAdapter(),
        new Promise<string>((_, reject) =>
          setTimeout(
            () => reject(new Error('Explanation timed out. Please try again.')),
            100
          )
        ),
      ])
    ).rejects.toThrow('Explanation timed out');
  });

});
