import React from 'react';
import { useBooking } from '../context/BookingContext';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export const DateSelector = () => {
  const { selectedDate, setSelectedDate } = useBooking();

  // Generate next 14 days
  const daysList = [];
  const today = new Date();

  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = d.getDate();

    let tag = '';
    if (i === 0) tag = 'Today';
    else if (i === 1) tag = 'Tomorrow';

    daysList.push({
      dateStr,
      dayName,
      monthName,
      dayNum,
      tag,
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
    });
  }

  return (
    <div className="w-full mb-6">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <span className="font-heading font-bold text-lg text-neutral-900">
            Select Match Date
          </span>
        </div>
        <div className="text-xs font-semibold text-neutral-500 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>14-Day Advance Booking Window</span>
        </div>
      </div>

      {/* Horizontal scrolling date cards */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin pt-1 px-1 -mx-1">
        {daysList.map((item) => {
          const isSelected = selectedDate === item.dateStr;

          return (
            <button
              key={item.dateStr}
              type="button"
              onClick={() => setSelectedDate(item.dateStr)}
              className={`flex-shrink-0 flex flex-col items-center justify-between w-20 sm:w-24 py-3 px-2 rounded-2xl border transition-all duration-200 ${
                isSelected
                  ? 'bg-neutral-900 border-emerald-500 text-white shadow-md scale-[1.03]'
                  : 'bg-white border-neutral-200/90 text-neutral-800 hover:border-emerald-400 hover:shadow-sm'
              }`}
            >
              {item.tag ? (
                <span
                  className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full mb-1 ${
                    isSelected
                      ? 'bg-emerald-500 text-neutral-950'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {item.tag}
                </span>
              ) : (
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">
                  {item.monthName}
                </span>
              )}

              <span className={`font-heading font-black text-2xl ${isSelected ? 'text-white' : 'text-neutral-900'}`}>
                {item.dayNum}
              </span>

              <span
                className={`text-xs font-semibold mt-1 ${
                  isSelected
                    ? 'text-emerald-400'
                    : item.isWeekend
                    ? 'text-amber-600 font-bold'
                    : 'text-neutral-500'
                }`}
              >
                {item.dayName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
