import { Ban, DoorClosed, MapPin, Users } from 'lucide-react';
import type { Room } from '@/types';

interface RoomSelectorProps {
  rooms: Room[];
  selectedRoomId: string | null;
  onSelect: (roomId: string) => void;
  emptyMessage: string;
}

export default function RoomSelector({ rooms, selectedRoomId, onSelect, emptyMessage }: RoomSelectorProps) {
  if (rooms.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rooms.map((room) => {
        const active = room.id === selectedRoomId;
        return (
          <button
            key={room.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(room.id)}
            className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
              active
                ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-200 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-base font-bold text-slate-800">{room.name}</span>
              <DoorClosed className={`w-4 h-4 ${active ? 'text-sky-600' : 'text-slate-300'}`} />
            </div>
            <div className="space-y-1 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3" /> {room.building}
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-3 h-3" /> Capacity: {room.capacity}
              </div>
            </div>
            {room.blocked && (
              <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-700">
                <Ban className="w-3 h-3" /> Blocked
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
