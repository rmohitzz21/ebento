import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { calendarEvents } from '@/data/calendar';
import { cn } from '@/lib/utils';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days: Date[] = [];
  let day = calendarStart;
  while (day <= calendarEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getEventsForDate = (date: Date) => {
    return calendarEvents.filter(event => 
      isSameDay(new Date(event.date), date)
    );
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-semibold text-[#1B1B2F]">Calendar</h1>
          <p className="text-[#6B6B82] mt-1">View and manage your event schedule</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setCurrentDate(new Date())}
            className="rounded-xl"
          >
            Today
          </Button>
          <div className="flex items-center bg-white rounded-xl border border-[#E7E7EF] p-1">
            <button
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="px-4 font-medium text-[#1B1B2F] min-w-[140px] text-center">
              {format(currentDate, 'MMMM yyyy')}
            </span>
            <button
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Calendar Grid */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-[28px] shadow-[0_18px_40px_rgba(27,27,47,0.10)] overflow-hidden"
      >
        {/* Week Days Header */}
        <div className="grid grid-cols-7 border-b border-[#E7E7EF]">
          {weekDays.map(weekDay => (
            <div key={weekDay} className="py-4 text-center text-sm font-medium text-[#6B6B82]">
              {weekDay}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {days.map((date, index) => {
            const events = getEventsForDate(date);
            const isCurrentMonth = isSameMonth(date, currentDate);
            const isToday = isSameDay(date, new Date());
            const isSelected = selectedDate && isSameDay(date, selectedDate);

            return (
              <motion.button
                key={date.toISOString()}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.01 }}
                onClick={() => setSelectedDate(date)}
                className={cn(
                  "min-h-[100px] p-2 border-b border-r border-[#E7E7EF] text-left transition-colors",
                  !isCurrentMonth && "bg-[#F8F8FC]/50",
                  isSelected && "bg-[#F3F0FF]",
                  !isSelected && "hover:bg-[#F8F8FC]"
                )}
              >
                <div className="flex flex-col h-full">
                  <span className={cn(
                    "w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium",
                    isToday 
                      ? "bg-[#6E56F8] text-white" 
                      : isCurrentMonth 
                        ? "text-[#1B1B2F]" 
                        : "text-[#6B6B82]"
                  )}>
                    {format(date, 'd')}
                  </span>
                  <div className="mt-1 space-y-1">
                    {events.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={cn(
                          "px-2 py-1 rounded-lg text-xs truncate",
                          event.status === 'confirmed'
                            ? "bg-[#F3F0FF] text-[#6E56F8]"
                            : "bg-amber-50 text-amber-600"
                        )}
                      >
                        {event.title}
                      </div>
                    ))}
                    {events.length > 2 && (
                      <div className="px-2 py-1 rounded-lg text-xs text-[#6B6B82] bg-[#F8F8FC]">
                        +{events.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Selected Date Events */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <h3 className="font-semibold text-[#1B1B2F] mb-4">
            Events on {format(selectedDate, 'MMMM d, yyyy')}
          </h3>
          {selectedDateEvents.length === 0 ? (
            <p className="text-[#6B6B82]">No events scheduled for this day.</p>
          ) : (
            <div className="space-y-3">
              {selectedDateEvents.map(event => (
                <div
                  key={event.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#F8F8FC]"
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                    event.status === 'confirmed' ? "bg-[#F3F0FF]" : "bg-amber-50"
                  )}>
                    <CalendarIcon className={cn(
                      "w-5 h-5",
                      event.status === 'confirmed' ? "text-[#6E56F8]" : "text-amber-600"
                    )} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#1B1B2F]">{event.title}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-[#6B6B82]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {event.clientName}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {event.serviceName}
                      </span>
                    </div>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium",
                    event.status === 'confirmed'
                      ? "bg-green-50 text-green-600"
                      : "bg-amber-50 text-amber-600"
                  )}>
                    {event.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
