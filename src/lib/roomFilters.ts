import type { Room } from '../types';

/**
 * Returns the rooms that can seat `attendees` and contain every item in `requiredEquipment`.
 * Input rooms are not mutated and their order is preserved.
 * Throws a RangeError unless `attendees` is a positive integer.
 */
export const filterRooms = (
  rooms: Room[],
  attendees: number,
  requiredEquipment: string[]
): Room[] => {
  if (!Number.isInteger(attendees) || attendees < 1) {
    throw new RangeError('Attendee count must be a positive whole number.');
  }

  return rooms.filter(
    (room) =>
      room.capacity >= attendees &&
      requiredEquipment.every((item) => room.equipment.includes(item))
  );
};

/** Returns the attendee count for a text entry, or null unless it is a whole number of at least 1. */
export const parseAttendeeCount = (raw: string): number | null => {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const count = Number(trimmed);
  return count >= 1 ? count : null;
};

/** Keeps the selected room when it still matches; otherwise falls back to the first matching room. */
export const resolveSelectedRoomId = (
  matchingRooms: Room[],
  selectedRoomId: string | null
): string | null => {
  if (matchingRooms.some((room) => room.id === selectedRoomId)) return selectedRoomId;
  return matchingRooms.length > 0 ? matchingRooms[0].id : null;
};
