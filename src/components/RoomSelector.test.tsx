import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Room } from '@/types';
import RoomSelector from './RoomSelector';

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

const open = buildRoom({ id: 'room-open', name: 'O-1' });
const closed = buildRoom({ id: 'room-closed', name: 'X-9', blocked: true });

describe('RoomSelector', () => {
  it('shows the empty-state message and no room buttons when no rooms match', () => {
    const html = renderToStaticMarkup(
      <RoomSelector
        rooms={[]}
        selectedRoomId={null}
        onSelect={() => {}}
        emptyMessage="No rooms match your filters."
      />
    );
    expect(html).toContain('No rooms match your filters.');
    expect(html).not.toContain('<button');
  });

  it('marks a blocked room with a Blocked badge and leaves open rooms unmarked', () => {
    const html = renderToStaticMarkup(
      <RoomSelector
        rooms={[open, closed]}
        selectedRoomId="room-open"
        onSelect={() => {}}
        emptyMessage="none"
      />
    );
    expect(html.match(/Blocked/g)).toHaveLength(1);
    expect(html).toMatch(/X-9[\s\S]*Blocked/);
  });

  it('marks only the selected room as pressed', () => {
    const html = renderToStaticMarkup(
      <RoomSelector
        rooms={[open, closed]}
        selectedRoomId="room-closed"
        onSelect={() => {}}
        emptyMessage="none"
      />
    );
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toMatch(/aria-pressed="true"[^>]*>[\s\S]*X-9/);
  });
});
