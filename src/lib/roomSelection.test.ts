import { describe, expect, it } from 'vitest';
import type { Room } from '../types';
import { filterRooms, parseAttendeeCount, resolveSelectedRoomId } from './roomFilters';

const buildRoom = (overrides: Partial<Room> = {}): Room => ({
  id: 'room-test',
  name: 'Test Room',
  building: 'Science Block',
  capacity: 20,
  bookings: [],
  blockedSlots: [],
  equipment: [],
  blocked: false,
  ...overrides,
});

const small = buildRoom({ id: 'room-small', capacity: 10, equipment: ['Whiteboard'] });
const medium = buildRoom({ id: 'room-medium', capacity: 20, equipment: ['Projector'] });

describe('parseAttendeeCount', () => {
  it.each([
    ['1', 1],
    [' 42 ', 42],
  ])('accepts whole number entry %j as %i', (raw, expected) => {
    expect(parseAttendeeCount(raw)).toBe(expected);
  });

  it.each(['', '0', '-3', '2.5', 'abc', '1e2'])('rejects invalid entry %j', (raw) => {
    expect(parseAttendeeCount(raw)).toBeNull();
  });
});

describe('resolveSelectedRoomId', () => {
  it('keeps the selected room when it still matches', () => {
    expect(resolveSelectedRoomId([small, medium], 'room-medium')).toBe('room-medium');
  });

  it('selects the first matching room when the selected room is excluded', () => {
    expect(resolveSelectedRoomId([medium], 'room-small')).toBe('room-medium');
  });

  it('clears the selection when no rooms match', () => {
    expect(resolveSelectedRoomId([], 'room-small')).toBeNull();
  });

  it('selects the first matching room when nothing was selected', () => {
    expect(resolveSelectedRoomId([small, medium], null)).toBe('room-small');
  });
});

describe('filter results feeding the selection', () => {
  it('returns no matches when attendee count exceeds every capacity', () => {
    const matches = filterRooms([small, medium], 50, []);
    expect(matches).toEqual([]);
    expect(resolveSelectedRoomId(matches, 'room-medium')).toBeNull();
  });

  it('drops a selected room that the active filters exclude', () => {
    const matches = filterRooms([small, medium], 15, []);
    expect(resolveSelectedRoomId(matches, 'room-small')).toBe('room-medium');
  });
});
