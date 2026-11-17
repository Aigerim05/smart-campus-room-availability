import type { Room } from './types';

export const ROOMS: Room[] = [
  {
    id: 'room-a101',
    name: 'A-101',
    building: 'Engineering Block',
    capacity: 40,
    equipment: ['Projector', 'Whiteboard', 'Lectern Microphone', 'HDMI Input'],
    blocked: false,
    bookings: [
      { id: 'b1', start: 540, end: 600, bookedBy: 'Prof. Lin', purpose: 'Calculus Lecture' },
      { id: 'b2', start: 720, end: 780, bookedBy: 'Study Group', purpose: 'Robotics Workshop' },
      { id: 'b3', start: 900, end: 960, bookedBy: 'Prof. Okoro', purpose: 'Thermodynamics' },
      { id: 'b8', start: 1290, end: 1320, bookedBy: 'Film Society', purpose: 'Movie Night Setup' },
    ],
    blockedSlots: [
      { start: 780, end: 840, reason: 'Maintenance — HVAC service' },
    ],
  },
  {
    id: 'room-b220',
    name: 'B-220',
    building: 'Science Block',
    capacity: 25,
    equipment: ['Fume Hood', 'Lab Benches', 'Safety Shower', 'Whiteboard'],
    blocked: false,
    bookings: [
      { id: 'b4', start: 600, end: 660, bookedBy: 'Dr. Patel', purpose: 'Organic Chem Lab' },
      { id: 'b5', start: 840, end: 900, bookedBy: 'TA Sessions', purpose: 'Exam Review' },
    ],
    blockedSlots: [
      { start: 0, end: 480, reason: 'Closed — building locked before 8:00 AM' },
    ],
  },
  {
    id: 'room-c305',
    name: 'C-305',
    building: 'Library Wing',
    capacity: 12,
    equipment: ['Wall Display', 'Whiteboard'],
    blocked: false,
    bookings: [
      { id: 'b6', start: 660, end: 720, bookedBy: 'Book Club', purpose: 'Weekly Meeting' },
      { id: 'b7', start: 1260, end: 1320, bookedBy: 'Debate Team', purpose: 'Practice Session' },
    ],
    blockedSlots: [
      { start: 1320, end: 1380, reason: 'Cleaning — post-event sanitation' },
    ],
  },
  {
    id: 'room-d410',
    name: 'D-410',
    building: 'Innovation Hub',
    capacity: 60,
    equipment: ['Video Conferencing Unit', 'Dual Projectors', 'Modular Tables', 'Wireless Presentation Hub', 'Recording Kit'],
    blocked: true,
    bookings: [
      { id: 'b9', start: 600, end: 660, bookedBy: 'Design Society', purpose: 'Design Critique' },
      { id: 'b10', start: 1000, end: 1060, bookedBy: 'Startup Incubator', purpose: 'Pitch Practice' },
    ],
    blockedSlots: [
      { start: 0, end: 1440, reason: 'Closed — full-day renovation' },
    ],
  },
];
