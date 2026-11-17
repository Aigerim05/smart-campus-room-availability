import { Check, Users } from 'lucide-react';
import { parseAttendeeCount } from '@/lib/roomFilters';

interface RoomFiltersProps {
  attendeesInput: string;
  onAttendeesChange: (value: string) => void;
  equipmentOptions: string[];
  selectedEquipment: string[];
  onToggleEquipment: (item: string) => void;
}

export default function RoomFilters({
  attendeesInput,
  onAttendeesChange,
  equipmentOptions,
  selectedEquipment,
  onToggleEquipment,
}: RoomFiltersProps) {
  const attendeesValid = parseAttendeeCount(attendeesInput) !== null;

  return (
    <div className="space-y-6">
      <label className="block max-w-xs">
        <span className="block text-xs font-medium text-slate-500 mb-1.5">Number of attendees</span>
        <div className="relative">
          <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={attendeesInput}
            onChange={(e) => onAttendeesChange(e.target.value)}
            aria-invalid={!attendeesValid}
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition aria-[invalid=true]:border-red-400"
          />
        </div>
        {!attendeesValid && (
          <p className="mt-1.5 text-xs text-red-600" role="alert">
            Enter a whole number of 1 or more.
          </p>
        )}
      </label>

      <fieldset>
        <legend className="block text-xs font-medium text-slate-500 mb-2">Required equipment</legend>
        <div className="flex flex-wrap gap-2">
          {equipmentOptions.map((item) => {
            const active = selectedEquipment.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleEquipment(item)}
                className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition ${
                  active
                    ? 'border-sky-500 bg-sky-50 text-sky-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700'
                }`}
              >
                {active && <Check className="w-3 h-3" />}
                {item}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
