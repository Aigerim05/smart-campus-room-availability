export interface Booking {
  id: string;
  start: number; // minutes from midnight
  end: number; // minutes from midnight
  bookedBy: string;
  purpose: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  bookings: Booking[];
  blockedSlots: { start: number; end: number; reason: string }[];
  equipment: string[];
  blocked: boolean;
}

export interface ValidationResult {
  ok: boolean;
  messages: string[];
}

export interface AvailabilityResult {
  available: boolean;
  reasons: string[];
}
