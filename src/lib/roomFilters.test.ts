import { describe, expect, it } from 'vitest';
import type { Room } from '../types';
import { filterRooms } from './roomFilters';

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

const small = buildRoom({ id: 'room-small', name: 'S-1', capacity: 10, equipment: ['Whiteboard'] });
const medium = buildRoom({
  id: 'room-medium',
  name: 'M-1',
  capacity: 20,
  equipment: ['Projector', 'Whiteboard'],
});
const large = buildRoom({
  id: 'room-large',
  name: 'L-1',
  capacity: 50,
  equipment: ['Projector', 'Video Conferencing Unit', 'Whiteboard'],
});
const fixtures = [small, medium, large];

describe('filterRooms capacity', () => {
  it('includes a room whose capacity exactly equals the attendee count', () => {
    expect(filterRooms(fixtures, 20, [])).toEqual([medium, large]);
  });

  it('excludes rooms whose capacity is below the attendee count', () => {
    expect(filterRooms(fixtures, 11, [])).toEqual([medium, large]);
  });

  it('includes rooms whose capacity is above the attendee count', () => {
    expect(filterRooms(fixtures, 5, [])).toEqual(fixtures);
  });
});

describe('filterRooms equipment', () => {
  it('returns rooms containing a single required equipment item', () => {
    expect(filterRooms(fixtures, 1, ['Video Conferencing Unit'])).toEqual([large]);
  });

  it('returns only rooms containing all required equipment items', () => {
    expect(filterRooms(fixtures, 1, ['Projector', 'Whiteboard'])).toEqual([medium, large]);
  });

  it('excludes rooms that have only some of the required equipment items', () => {
    expect(filterRooms(fixtures, 1, ['Projector', 'Video Conferencing Unit'])).toEqual([large]);
    expect(filterRooms([small, medium], 1, ['Projector', 'Video Conferencing Unit'])).toEqual([]);
  });

  it('applies no equipment restriction when no equipment is required', () => {
    expect(filterRooms(fixtures, 1, [])).toEqual(fixtures);
  });
});

describe('filterRooms combined criteria', () => {
  it('applies capacity and equipment requirements together', () => {
    expect(filterRooms(fixtures, 15, ['Projector'])).toEqual([medium, large]);
    expect(filterRooms(fixtures, 15, ['Video Conferencing Unit'])).toEqual([large]);
    expect(filterRooms(fixtures, 60, ['Projector'])).toEqual([]);
  });

  it('returns an empty array when no room matches', () => {
    expect(filterRooms(fixtures, 100, [])).toEqual([]);
    expect(filterRooms(fixtures, 1, ['Fume Hood'])).toEqual([]);
  });

  it('preserves the original room order', () => {
    expect(filterRooms([large, small, medium], 1, ['Whiteboard'])).toEqual([large, small, medium]);
  });
});

describe('filterRooms immutability', () => {
  it('does not mutate the input rooms or their equipment arrays', () => {
    const rooms = [small, medium, large];
    const snapshot = JSON.parse(JSON.stringify(rooms));
    const requiredEquipment = ['Whiteboard'];
    const requiredSnapshot = [...requiredEquipment];

    filterRooms(rooms, 15, requiredEquipment);

    expect(rooms).toEqual(snapshot);
    expect(requiredEquipment).toEqual(requiredSnapshot);
  });
});

describe('filterRooms invalid attendee counts', () => {
  it.each([0, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY])(
    'rejects attendee count %s with a RangeError',
    (attendees) => {
      expect(() => filterRooms(fixtures, attendees, [])).toThrow(RangeError);
    }
  );
});
