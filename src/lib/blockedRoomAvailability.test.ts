import { describe, expect, it } from 'vitest';
import { ROOMS } from '../data';
import type { Room } from '../types';
import { checkAvailability } from './availability';

const buildRoom = (overrides: Partial<Room> = {}): Room => ({
  id: 'room-test',
  name: 'Test Room',
  building: 'Science Block',
  capacity: 25,
  bookings: [],
  blockedSlots: [],
  equipment: [],
  blocked: false,
  ...overrides,
});

const getRoom = (id: string): Room => {
  const room = ROOMS.find((r) => r.id === id);
  if (!room) throw new Error(`Missing room fixture: ${id}`);
  return room;
};

describe('blocked rooms', () => {
  it('reports a blocked room with no bookings or blocked slots as unavailable', () => {
    const room = buildRoom({ blocked: true });
    const result = checkAvailability(room, 630, 690);
    expect(result.available).toBe(false);
    expect(result.reasons).toEqual([
      'Unavailable: this room is blocked and cannot be booked.',
    ]);
  });

  it('keeps an unblocked room with no conflicts available', () => {
    const room = buildRoom({ blocked: false });
    const result = checkAvailability(room, 630, 690);
    expect(result.available).toBe(true);
    expect(result.reasons).toHaveLength(0);
  });

  it('reports the fictional fully blocked catalog room as unavailable', () => {
    const result = checkAvailability(getRoom('room-d410'), 600, 660);
    expect(result.available).toBe(false);
    expect(result.reasons).toContain(
      'Unavailable: this room is blocked and cannot be booked.'
    );
  });
});

describe('switching between rooms with different conflicts', () => {
  it('evaluates the same interval against each room\'s own bookings', () => {
    const interval = { start: 660, end: 720 };

    const a101 = checkAvailability(getRoom('room-a101'), interval.start, interval.end);
    const c305 = checkAvailability(getRoom('room-c305'), interval.start, interval.end);

    expect(a101.available).toBe(true);
    expect(c305.available).toBe(false);
    expect(c305.reasons.some((r) => r.includes('Book Club'))).toBe(true);
  });

  it('does not carry conflicts from one room into another', () => {
    const b220 = checkAvailability(getRoom('room-b220'), 900, 960);
    const a101 = checkAvailability(getRoom('room-a101'), 900, 960);

    expect(a101.available).toBe(false);
    expect(b220.reasons.some((r) => r.includes('Thermodynamics'))).toBe(false);
  });
});
