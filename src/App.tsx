import { useEffect, useMemo, useState } from 'react';
import { Ban, CalendarClock, CheckCircle2, Clock, DoorClosed, Sparkles, XCircle } from 'lucide-react';
import { ROOMS } from './data';
import {
  checkAvailability,
  getCurrentMinutes,
  minutesToLabel,
  minutesToTimeString,
  timeStringToMinutes,
  validateInterval,
} from './lib/availability';
import {
  filterRooms,
  parseAttendeeCount,
  resolveSelectedRoomId,
} from './lib/roomFilters';
import { mockLlmAdapter } from './lib/explain';
import type { AvailabilityResult, ValidationResult } from './types';
import Timeline from './components/Timeline';
import RoomFilters from './components/RoomFilters';
import RoomSelector from './components/RoomSelector';

const EQUIPMENT_OPTIONS = Array.from(new Set(ROOMS.flatMap((room) => room.equipment))).sort();

export default function App() {
  const [attendeesInput, setAttendeesInput] = useState('1');
  const [requiredEquipment, setRequiredEquipment] = useState<string[]>([]);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(ROOMS[0].id);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const attendeeCount = parseAttendeeCount(attendeesInput);

  const matchingRooms = useMemo(
    () => (attendeeCount === null ? [] : filterRooms(ROOMS, attendeeCount, requiredEquipment)),
    [attendeeCount, requiredEquipment]
  );

  const effectiveRoomId = resolveSelectedRoomId(matchingRooms, selectedRoomId);
  const selectedRoom = matchingRooms.find((room) => room.id === effectiveRoomId) ?? null;

  const currentMin = getCurrentMinutes();

  const startMin = startTime ? timeStringToMinutes(startTime) : null;
  const endMin = endTime ? timeStringToMinutes(endTime) : null;

  const validation: ValidationResult | null = useMemo(() => {
    if (startMin === null || endMin === null) return null;
    return validateInterval(startMin, endMin, currentMin);
  }, [startMin, endMin, currentMin]);

  const availability: AvailabilityResult | null = useMemo(() => {
    if (!selectedRoom || !validation?.ok || startMin === null || endMin === null) return null;
    return checkAvailability(selectedRoom, startMin, endMin);
  }, [selectedRoom, validation, startMin, endMin]);

  const noInput = startMin === null || endMin === null;

  const [explanation, setExplanation] = useState<string | null>(null);
  const [explainError, setExplainError] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);

  useEffect(() => {
    setExplanation(null);
    setExplainError(null);
  }, [availability]);

  const handleExplain = async () => {
    if (!availability || explaining) return;
    setExplaining(true);
    setExplainError(null);
    try {
      
        const result = await Promise.race([
          mockLlmAdapter(availability),
          new Promise<string>((_, reject) =>
            setTimeout(() => reject(new Error('Explanation timed out. Please try again.')), 5000)
          ),
        ]);
        
        setExplanation(result);

    } catch (err) {
      setExplanation(null);
      setExplainError(
        err instanceof Error
          ? err.message
          : 'Sorry, an explanation could not be generated right now.'
      );
    } finally {
      setExplaining(false);
    }
  };

  const quickFill = (offset: number, duration: number) => {
    const s = Math.max(currentMin + offset, 0);
    const e = Math.min(s + duration, 1440);
    setStartTime(minutesToTimeString(s));
    setEndTime(minutesToTimeString(e));
  };

  const toggleEquipment = (item: string) => {
    setRequiredEquipment((prev) =>
      prev.includes(item) ? prev.filter((existing) => existing !== item) : [...prev, item]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center shadow-sm shrink-0">
            <CalendarClock className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 leading-tight">
              Smart Campus Room Availability
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Check if a room is free before you book — no reservation is made.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Room filters */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-600 mb-4 uppercase tracking-wide">
            1. Filter rooms
          </h2>
          <RoomFilters
            attendeesInput={attendeesInput}
            onAttendeesChange={setAttendeesInput}
            equipmentOptions={EQUIPMENT_OPTIONS}
            selectedEquipment={requiredEquipment}
            onToggleEquipment={toggleEquipment}
          />
        </section>

        {/* Room selector */}
        <section>
          <h2 className="text-sm font-semibold text-slate-600 mb-3 uppercase tracking-wide">
            2. Select a room
          </h2>
          <RoomSelector
            rooms={matchingRooms}
            selectedRoomId={effectiveRoomId}
            onSelect={setSelectedRoomId}
            emptyMessage={
              attendeeCount === null
                ? 'Enter a whole number of attendees (1 or more) to see matching rooms.'
                : 'No rooms match the attendee count and equipment you selected. Try fewer attendees or fewer equipment items.'
            }
          />
        </section>

        {/* Time input */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-600 mb-4 uppercase tracking-wide">
            3. Choose a time interval
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <label className="flex-1">
              <span className="block text-xs font-medium text-slate-500 mb-1.5">Start time</span>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition"
                />
              </div>
            </label>
            <label className="flex-1">
              <span className="block text-xs font-medium text-slate-500 mb-1.5">End time</span>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition"
                />
              </div>
            </label>
          </div>

          {/* Quick fill */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="text-xs text-slate-400 self-center mr-1">Quick pick:</span>
            {[
              { label: 'In 15 min · 30 min', offset: 15, dur: 30 },
              { label: 'In 30 min · 60 min', offset: 30, dur: 60 },
              { label: 'In 60 min · 90 min', offset: 60, dur: 90 },
            ].map((q) => (
              <button
                key={q.label}
                onClick={() => quickFill(q.offset, q.dur)}
                className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 transition"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Current time indicator */}
          <div className="mt-4 text-xs text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Current time: <span className="font-medium text-slate-600">{minutesToLabel(currentMin)}</span>
          </div>
        </section>

        {/* Timeline */}
        {selectedRoom && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            {selectedRoom.blocked && (
              <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <Ban className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{selectedRoom.name} is blocked and cannot be booked at any time.</span>
              </div>
            )}
            <Timeline
              room={selectedRoom}
              queryStart={validation?.ok ? startMin : null}
              queryEnd={validation?.ok ? endMin : null}
            />
          </section>
        )}

        {/* Results */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-600 mb-4 uppercase tracking-wide">
            4. Availability result
          </h2>

          {!selectedRoom && (
            <div className="flex items-center gap-3 text-slate-400 text-sm py-4">
              <DoorClosed className="w-5 h-5" />
              Select a matching room to see its availability.
            </div>
          )}

          {selectedRoom && noInput && (
            <div className="flex items-center gap-3 text-slate-400 text-sm py-4">
              <Clock className="w-5 h-5" />
              Enter both a start and end time to see availability.
            </div>
          )}

          {selectedRoom && !noInput && validation && !validation.ok && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                <span className="font-semibold text-red-700">Invalid time interval</span>
              </div>
              <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                {validation.messages.map((msg, i) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            </div>
          )}

          {selectedRoom && !noInput && validation?.ok && availability && (
            <div
              className={`rounded-lg border p-4 transition-all duration-300 ${
                availability.available
                  ? 'border-emerald-200 bg-emerald-50'
                  : 'border-red-200 bg-red-50'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {availability.available ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                )}
                <span
                  className={`font-bold text-base ${
                    availability.available ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {availability.available ? 'Available' : 'Unavailable'}
                </span>
                <span className="text-sm text-slate-500 ml-1">
                  · {minutesToLabel(startMin!)} to {minutesToLabel(endMin!)} ({endMin! - startMin!} min)
                </span>
              </div>
              {availability.available ? (
                <p className="text-sm text-emerald-600">
                  This room is free during your requested interval. You may proceed to book it.
                </p>
              ) : (
                <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                  {availability.reasons.map((reason, i) => (
                    <li key={i}>{reason}</li>
                  ))}
                </ul>
              )}

              <div className="mt-3 pt-3 border-t border-slate-200/70">
                {explanation && !explainError && (
                  <p className="text-sm text-slate-600 italic mb-3">{explanation}</p>
                )}
                {explainError && (
                  <p className="text-sm text-amber-600 mb-3">{explainError}</p>
                )}
                <button
                  onClick={handleExplain}
                  disabled={explaining}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {explaining ? 'Explaining…' : 'Explain Availability'}
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 text-center">
        <p className="text-xs text-slate-400">
          Fictional data for demonstration · No bookings are actually created
        </p>
      </footer>
    </div>
  );
}
