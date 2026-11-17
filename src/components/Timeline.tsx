import type { Room } from '../types';
import { minutesToLabel } from '../lib/availability';

interface TimelineProps {
  room: Room;
  queryStart: number | null;
  queryEnd: number | null;
}

const RULER_HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24];

export default function Timeline({ room, queryStart, queryEnd }: TimelineProps) {
  const pct = (m: number) => `${(m / 1440) * 100}%`;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-slate-700">Today's Schedule — {room.name}</h3>
        <span className="text-xs text-slate-400">12:00 AM → 11:59 PM</span>
      </div>

      {/* Ruler */}
      <div className="relative h-6 mb-1">
        {RULER_HOURS.map((h) => (
          <div
            key={h}
            className="absolute top-0 flex flex-col items-center"
            style={{ left: pct(h * 60), transform: 'translateX(-50%)' }}
          >
            <span className="text-[10px] text-slate-400">{minutesToLabel(h * 60)}</span>
          </div>
        ))}
      </div>

      {/* Track */}
      <div className="relative h-10 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden">
        {/* Ruler tick marks */}
        {RULER_HOURS.map((h) => (
          <div
            key={h}
            className="absolute top-0 bottom-0 w-px bg-slate-200"
            style={{ left: pct(h * 60) }}
          />
        ))}

        {/* Blocked slots */}
        {room.blockedSlots.map((block, i) => (
          <div
            key={`blk-${i}`}
            className="absolute top-0 bottom-0 bg-slate-300/80 border-x border-slate-400 flex items-center justify-center overflow-hidden"
            style={{ left: pct(block.start), width: pct(block.end - block.start) }}
            title={`Blocked: ${block.reason}`}
          >
            <span className="text-[9px] text-slate-600 font-medium truncate px-1">
              {block.reason}
            </span>
          </div>
        ))}

        {/* Existing bookings */}
        {room.bookings.map((b) => (
          <div
            key={b.id}
            className="absolute top-0 bottom-0 bg-amber-400/80 border-x border-amber-500 flex items-center justify-center overflow-hidden"
            style={{ left: pct(b.start), width: pct(b.end - b.start) }}
            title={`Booked by ${b.bookedBy}: ${b.purpose}`}
          >
            <span className="text-[9px] text-amber-900 font-medium truncate px-1">
              {b.purpose}
            </span>
          </div>
        ))}

        {/* Query interval */}
        {queryStart !== null && queryEnd !== null && (
          <div
            className="absolute top-0 bottom-0 border-2 border-dashed border-sky-500 bg-sky-400/30 flex items-center justify-center overflow-hidden"
            style={{ left: pct(queryStart), width: pct(queryEnd - queryStart) }}
          >
            <span className="text-[9px] text-sky-800 font-semibold truncate px-1">
              {minutesToLabel(queryStart)}–{minutesToLabel(queryEnd)}
            </span>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-amber-400/80 border border-amber-500" />
          Existing booking
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-slate-300/80 border border-slate-400" />
          Blocked
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded border-2 border-dashed border-sky-500 bg-sky-400/30" />
          Your query
        </span>
      </div>
    </div>
  );
}
