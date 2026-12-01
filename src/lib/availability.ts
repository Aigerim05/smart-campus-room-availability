import type { AvailabilityResult, Room, ValidationResult } from '../types';


export const minutesToLabel = (m: number): string => {
  const h = Math.floor(m / 60);
  const min = m % 60;
  const normalizedHour = h % 24;
  const period = normalizedHour < 12 ? 'AM' : 'PM';
  const displayH = normalizedHour % 12 || 12;

  return `${displayH}:${min.toString().padStart(2, '0')} ${period}`;
};


export const timeStringToMinutes = (time: string): number => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const minutesToTimeString = (m: number): string => {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${h.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
};

export const getCurrentMinutes = (): number => {
  return 540; // Fixed current time: 09:00 AM
};

export const validateInterval = (
  start: number,
  end: number,
  currentMinutes: number
): ValidationResult => {
  const messages: string[] = [];

  if (start < 0) {
    messages.push('Start time cannot be before 12:00 AM.');
  }
  if (end > 1440) {
    messages.push('End time cannot be after 11:59 PM (1440 minutes).');
  }
  if (start >= end) {
    messages.push('End time must be after the start time.');
  }
  if (start <= currentMinutes) {
    messages.push(`Start time must be strictly after the current time (${minutesToLabel(currentMinutes)}).`);
  }
  const duration = end - start;

  if (duration > 120) {
    messages.push(`Selected duration is ${duration} minutes. Maximum allowed duration is 120 minutes. Please select a shorter time interval.`);
  }

  return { ok: messages.length === 0, messages };
};

const overlaps = (s1: number, e1: number, s2: number, e2: number): boolean =>
  s1 < e2 && s2 < e1;

export const checkAvailability = (
  room: Room,
  start: number,
  end: number
): AvailabilityResult => {
  const reasons: string[] = [];

  if (room.blocked) {
    reasons.push('Unavailable: this room is blocked and cannot be booked.');
  }
 

  for (const block of room.blockedSlots) {
    if (overlaps(start, end, block.start, block.end)) {
      reasons.push(
        `Unavailable: the room is blocked from ${minutesToLabel(block.start)} to ${minutesToLabel(block.end)} (${block.reason}).`
      );
    }
  }

  for (const booking of room.bookings) {
    if (overlaps(start, end, booking.start, booking.end)) {
      reasons.push(
        `Unavailable: overlaps an existing booking by ${booking.bookedBy} for "${booking.purpose}", scheduled from ${minutesToLabel(booking.start)} to ${minutesToLabel(booking.end)}.`
      );
    }
  }

  return { available: reasons.length === 0, reasons };
};
