import { describe, expect, it } from 'vitest';
import type { Booking, Room } from '../types';
import { minutesToLabel } from './availability';
import { checkAvailability, validateInterval } from './availability';

const NOW = 540;

const baseBooking = (start: number, end: number): Booking => ({
  id: 'booking-existing',
  start,
  end,
  bookedBy: 'Dr. Patel',
  purpose: 'Organic Chem Lab',
});

const buildRoom = (overrides: Partial<Room> = {}): Room => ({
  id: 'room-test',
  name: 'Test Room',
  building: 'Science Block',
  capacity: 25,
  bookings: [baseBooking(600, 660)],
  blockedSlots: [],
  equipment: [],
  blocked: false,
  ...overrides,
});

describe('validateInterval', () => {
  it('T02: start equals current time -> validation fails (start must be strictly after now)', () => {
    const result = validateInterval(540, 570, NOW);
    expect(result.ok).toBe(false);
    expect(result.messages).toContainEqual(
      `Start time must be strictly after the current time (${minutesToLabel(NOW)}).`
    );
  });

  it('T03: zero duration interval -> validation fails', () => {
    const result = validateInterval(720, 720, NOW);
    expect(result.ok).toBe(false);
    expect(result.messages).toContain('End time must be after the start time.');
  });

  it('T04: reversed interval (end before start) -> validation fails', () => {
    const result = validateInterval(750, 720, NOW);
    expect(result.ok).toBe(false);
    expect(result.messages).toContain('End time must be after the start time.');
  });

  it('T05: end past day end (1441) -> validation fails', () => {
    const result = validateInterval(1380, 1441, NOW);
    expect(result.ok).toBe(false);
    expect(result.messages).toContain(
      'End time cannot be after 11:59 PM (1440 minutes).'
    );
  });

  it('T06: exactly 120 minutes -> validation passes', () => {
    const room = buildRoom();
    const result = validateInterval(720, 840, NOW);
    expect(result.ok).toBe(true);
    const availability = checkAvailability(room, 720, 840);
    expect(availability.available).toBe(true);
  });

  it('T07: 121 minutes -> validation fails (exceeds max duration)', () => {
    const result = validateInterval(720, 841, NOW);
    expect(result.ok).toBe(false);
    expect(result.messages).toContain('Selected duration is 121 minutes. Maximum allowed duration is 120 minutes. Please select a shorter time interval.');
  });

  it('R3: 121 minutes returns clear duration feedback', () => {
    const result = validateInterval(600, 721, NOW);

    expect(result.ok).toBe(false);
    expect(result.messages).toHaveLength(1);
    expect(result.messages[0]).toContain('121 minutes');
    expect(result.messages[0]).toContain('120 minutes');
    expect(result.messages[0]).toContain('Please select a shorter time interval.');
  });

  it('T16: start one minute after now -> validation passes and room is available', () => {
    const room = buildRoom();
    const result = validateInterval(541, 542, NOW);
    expect(result.ok).toBe(true);
    const availability = checkAvailability(room, 541, 542);
    expect(availability.available).toBe(true);
  });

  it('T17: last minute of day (1439-1440) -> validation passes and room is available', () => {
    const room = buildRoom();
    const result = validateInterval(1439, 1440, NOW);
    expect(result.ok).toBe(true);
    const availability = checkAvailability(room, 1439, 1440);
    expect(availability.available).toBe(true);
  });
});

describe('checkAvailability', () => {
  it('T01: touches existing booking on the trailing edge -> available (touching after)', () => {
    const room = buildRoom();
    const result = checkAvailability(room, 660, 720);
    expect(result.available).toBe(true);
    expect(result.reasons).toHaveLength(0);
  });

  it('T08: touches existing booking on the leading edge -> available (touching before)', () => {
    const room = buildRoom();
    const result = checkAvailability(room, 570, 600);
    expect(result.available).toBe(true);
    expect(result.reasons).toHaveLength(0);
  });

  it('T09: partial overlap with existing booking -> unavailable', () => {
    const room = buildRoom();
    const result = checkAvailability(room, 630, 690);
    expect(result.available).toBe(false);
    expect(result.reasons.length).toBeGreaterThan(0);
  });

  it('T10: proposed interval fully contains existing booking -> unavailable', () => {
    const room = buildRoom();
    const result = checkAvailability(room, 570, 690);
    expect(result.available).toBe(false);
    expect(result.reasons.length).toBeGreaterThan(0);
  });

  it('T11: proposed interval fully inside existing booking -> unavailable', () => {
    const room = buildRoom();
    const result = checkAvailability(room, 615, 645);
    expect(result.available).toBe(false);
    expect(result.reasons.length).toBeGreaterThan(0);
  });

  it('T12: identical interval to existing booking -> unavailable', () => {
    const room = buildRoom();
    const result = checkAvailability(room, 600, 660);
    expect(result.available).toBe(false);
    expect(result.reasons.length).toBeGreaterThan(0);
  });

  it('T13: overlap with a blocked slot -> unavailable even when booking only touches', () => {
    const room = buildRoom({
      bookings: [baseBooking(600, 660)],
      blockedSlots: [{ start: 660, end: 720, reason: 'Maintenance — HVAC service' }],
    });
    const result = checkAvailability(room, 660, 720);
    expect(result.available).toBe(false);
    expect(result.reasons).toContainEqual(
      `Unavailable: the room is blocked from ${minutesToLabel(660)} to ${minutesToLabel(720)} (Maintenance — HVAC service).`
    );
    expect(
      result.reasons.some((r) => r.includes('overlaps an existing booking'))
    ).toBe(false);
  });

  it('T14: empty bookings and blockedSlots -> available', () => {
    const room = buildRoom({ bookings: [], blockedSlots: [] });
    const result = checkAvailability(room, 630, 690);
    expect(result.available).toBe(true);
    expect(result.reasons).toHaveLength(0);
  });

  it('T15: conflict detection does not mutate room booking or blocked-slot data', () => {
    const room = buildRoom();
    const snapshotBookings = room.bookings.map((b) => ({ ...b }));
    const snapshotBlocked = room.blockedSlots.map((b) => ({ ...b }));

    const result = checkAvailability(room, 630, 690);

    expect(result.available).toBe(false);
    expect(result.reasons.length).toBeGreaterThan(0);

    expect(room.bookings.map((b) => ({ ...b }))).toEqual(snapshotBookings);
    expect(room.blockedSlots.map((b) => ({ ...b }))).toEqual(snapshotBlocked);
  });
  
});


describe('R2 — Midnight label regression', () => {
  it('formats midnight as 12:00 AM', async () => {
    const { minutesToLabel } = await import('./availability');

    expect(minutesToLabel(1440)).toBe('12:00 AM');
  });
});

