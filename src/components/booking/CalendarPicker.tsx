import { useState } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { format, parseISO, addWeeks, subWeeks, startOfWeek, addDays, isSameDay } from 'date-fns'
import { ar } from 'date-fns/locale'
import type { AvailabilityDay } from '../../mock/workers'
import { cn } from '../../utils/cn'

interface CalendarPickerProps {
  availability: AvailabilityDay[]
  selectedDate: string
  selectedTime: string
  onSelect: (date: string, time: string) => void
}

export function CalendarPicker({ availability, selectedDate, selectedTime, onSelect }: CalendarPickerProps) {
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date(), { weekStartsOn: 6 }))

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const getAvailability = (date: Date) =>
    availability.find(a => isSameDay(parseISO(a.date), date))

  return (
    <div className="space-y-4">
      {/* Week navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setWeekStart(d => subWeeks(d, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
        <span className="font-semibold text-gray-700 text-sm">
          {format(weekStart, 'MMMM yyyy', { locale: ar })}
        </span>
        <button
          type="button"
          onClick={() => setWeekStart(d => addWeeks(d, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Days row */}
      <div className="grid grid-cols-7 gap-1">
        {weekDays.map(day => {
          const dayAvail = getAvailability(day)
          const hasSlots = dayAvail?.slots.some(s => s.available)
          const isSelected = selectedDate && isSameDay(parseISO(selectedDate), day)
          const isPast = day < new Date(new Date().setHours(0, 0, 0, 0))

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={isPast || !hasSlots}
              onClick={() => { if (hasSlots && dayAvail) onSelect(dayAvail.date, '') }}
              className={cn(
                'flex flex-col items-center py-2 rounded-xl text-xs font-medium transition-all',
                isSelected ? 'bg-primary text-white shadow-md' :
                hasSlots && !isPast ? 'hover:bg-primary/10 text-gray-700 cursor-pointer' :
                'text-gray-300 cursor-not-allowed'
              )}
            >
              <span className="mb-1">{format(day, 'EEE', { locale: ar })}</span>
              <span className="text-base font-bold">{format(day, 'd')}</span>
              {hasSlots && !isPast && !isSelected && (
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1" />
              )}
            </button>
          )
        })}
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">اختر الوقت المناسب:</p>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {getAvailability(parseISO(selectedDate))?.slots.map(slot => (
              <button
                key={slot.time}
                type="button"
                disabled={!slot.available}
                onClick={() => onSelect(selectedDate, slot.time)}
                className={cn(
                  'py-2 px-3 rounded-xl text-sm font-medium border transition-all',
                  !slot.available ? 'border-gray-100 text-gray-300 cursor-not-allowed bg-gray-50' :
                  selectedTime === slot.time
                    ? 'border-accent bg-accent text-white shadow-sm'
                    : 'border-gray-200 text-gray-700 hover:border-primary hover:text-primary'
                )}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
