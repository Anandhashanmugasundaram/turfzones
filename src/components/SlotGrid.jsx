import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { useTurf } from '../context/TurfContext';
import { useAuth } from '../context/AuthContext';
import {
  Clock,
  Flame,
  Check,
  Lock,
  Sun,
  Sunset,
  Moon,
  AlertTriangle,
  Info,
  Sparkles,
  Users,
  BellRing
} from 'lucide-react';

export const SlotGrid = () => {
  const { slotsData, isLoadingSlots, selectedSlots, toggleSlot, openWaitlist } = useBooking();
  const { sportType } = useTurf();
  const { isAdmin } = useAuth();
  const [timeFilter, setTimeFilter] = useState('all'); // 'all' | 'morning' | 'afternoon' | 'evening'

  const slots = slotsData?.slots || [];
  const availableCount = slotsData?.availableCount || 0;
  const bookedCount = slotsData?.bookedCount || 0;

  // Filter slots by time of day
  const filteredSlots = slots.filter((slot) => {
    const hour = parseInt(slot.startTime.split(':')[0], 10);
    if (timeFilter === 'morning') return hour >= 6 && hour < 12;
    if (timeFilter === 'afternoon') return hour >= 12 && hour < 17;
    if (timeFilter === 'evening') return hour >= 17 && hour < 24;
    return true;
  });

  return (
    <div className="w-full bg-white rounded-3xl p-5 sm:p-7 border border-neutral-200/90 shadow-sm">
      {/* Header with Slot Legend & Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-100">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-heading font-extrabold text-2xl text-neutral-900">
              Select Match Slots
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              60 Min / Slot
            </span>
          </div>
          <p className="text-xs text-neutral-500 mt-1">
            Pick 1 or multiple consecutive slots. Bookings are confirmed instantly.
          </p>
        </div>

        {/* Urgency indicator & Legend */}
        <div className="flex flex-wrap items-center gap-3">
          {availableCount <= 4 && availableCount > 0 && (
            <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
              <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
              <span>High Demand: Only {availableCount} slots left today!</span>
            </div>
          )}

          {/* Legend */}
          <div className="flex items-center gap-3 text-xs font-semibold bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-200/70">
            <span className="flex items-center gap-1.5 text-neutral-700">
              <span className="w-3 h-3 rounded bg-white border-2 border-emerald-500"></span>
              Available
            </span>
            <span className="flex items-center gap-1.5 text-neutral-700">
              <span className="w-3 h-3 rounded bg-emerald-600"></span>
              Selected
            </span>
            <span className="flex items-center gap-1.5 text-neutral-400">
              <span className="w-3 h-3 rounded bg-neutral-200"></span>
              Booked
            </span>
          </div>
        </div>
      </div>

      {/* Time of Day Filter Tabs */}
      <div className="flex items-center gap-2 my-5 overflow-x-auto pb-1">
        <button
          onClick={() => setTimeFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            timeFilter === 'all'
              ? 'bg-neutral-900 text-white shadow-sm'
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
        >
          All Slots ({slots.length})
        </button>
        <button
          onClick={() => setTimeFilter('morning')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            timeFilter === 'morning'
              ? 'bg-neutral-900 text-white shadow-sm'
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
        >
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          Morning (06:00 - 12:00)
        </button>
        <button
          onClick={() => setTimeFilter('afternoon')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            timeFilter === 'afternoon'
              ? 'bg-neutral-900 text-white shadow-sm'
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
        >
          <Sunset className="w-3.5 h-3.5 text-orange-500" />
          Afternoon (12:00 - 17:00)
        </button>
        <button
          onClick={() => setTimeFilter('evening')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            timeFilter === 'evening'
              ? 'bg-neutral-900 text-white shadow-sm'
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
        >
          <Moon className="w-3.5 h-3.5 text-indigo-400" />
          Prime Night (17:00 - 24:00)
        </button>
      </div>

      {/* Grid of Hourly Slots */}
      {isLoadingSlots ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 py-8">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-neutral-100 animate-pulse border border-neutral-200/60"
            ></div>
          ))}
        </div>
      ) : filteredSlots.length === 0 ? (
        <div className="text-center py-12 bg-neutral-50 rounded-2xl border border-neutral-200/60">
          <Clock className="w-10 h-10 text-neutral-400 mx-auto mb-2" />
          <p className="font-heading font-bold text-neutral-800">No slots available for this filter</p>
          <p className="text-xs text-neutral-500 mt-1">Try switching to another time period or date.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredSlots.map((slot) => {
            const isSelected = selectedSlots.some((s) => s.slotId === slot.slotId);
            const isAvailable = slot.isAvailable;
            const isPeak = slot.isPeak;

            return (
              <div
                key={slot.slotId}
                className="relative group"
              >
                <button
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => toggleSlot(slot)}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between h-28 relative ${
                    !isAvailable
                      ? 'bg-neutral-100 border-neutral-200/80 text-neutral-400 cursor-not-allowed opacity-80'
                      : isSelected
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-[1.02] transform'
                      : 'bg-white border-neutral-200 text-neutral-800 hover:border-emerald-500 hover:shadow-md hover:bg-emerald-50/20'
                  }`}
                >
                  {/* Top row: Timing & Status Badge */}
                  <div className="flex items-start justify-between w-full">
                    <div>
                      <span className={`font-heading font-extrabold text-base tracking-tight block ${isSelected ? 'text-white' : 'text-neutral-900'}`}>
                        {slot.startTime}
                      </span>
                      <span className={`text-[11px] font-semibold block ${isSelected ? 'text-emerald-100' : 'text-neutral-500'}`}>
                        to {slot.endTime}
                      </span>
                    </div>

                    {/* Icon or Status Indicator */}
                    {isSelected ? (
                      <div className="w-5 h-5 rounded-full bg-white text-emerald-700 flex items-center justify-center shadow">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : !isAvailable ? (
                      <div className="flex items-center gap-1 text-[10px] font-bold bg-neutral-200 text-neutral-600 px-1.5 py-0.5 rounded">
                        <Lock className="w-2.5 h-2.5" />
                        <span>Booked</span>
                      </div>
                    ) : isPeak ? (
                      <div className="flex items-center gap-0.5 text-[10px] font-extrabold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                        <Flame className="w-3 h-3 text-amber-600 fill-amber-600" />
                        <span>Peak</span>
                      </div>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    )}
                  </div>

                  {/* Bottom row: Price & Sport Tag */}
                  <div className="w-full flex items-end justify-between pt-2 border-t border-dashed border-current/20">
                    <div>
                      <span className={`text-xs font-black block ${isSelected ? 'text-white' : 'text-neutral-900'}`}>
                        ₹{slot.price}
                      </span>
                      {isPeak && !isSelected && (
                        <span className="text-[9px] text-amber-700 font-semibold block">
                          Floodlight Rate
                        </span>
                      )}
                    </div>

                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-emerald-200' : 'text-emerald-700'}`}>
                      {isAvailable ? (isSelected ? 'Added' : 'Open') : 'Closed'}
                    </span>
                  </div>
                </button>

                {/* Waitlist / Admin Unbook Quick Action for Booked Slots */}
                {!isAvailable && (
                  <div className="mt-1 flex items-center justify-between px-1">
                    <button
                      onClick={() => openWaitlist(slot)}
                      className="text-[10px] font-bold text-neutral-500 hover:text-emerald-700 flex items-center gap-1 transition-colors"
                      title="Get notified if someone cancels"
                    >
                      <BellRing className="w-3 h-3 text-emerald-600" />
                      <span>Waitlist</span>
                    </button>
                    {isAdmin && (
                      <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-1 rounded">
                        {slot.bookedBy || 'Reserved'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Ground Guidelines summary at bottom of grid */}
      <div className="mt-8 pt-5 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>
            <strong>Footwear:</strong> Rubber studs or flat sneakers only. Match balls & referee whistles included.
          </span>
        </div>
        <div className="font-semibold text-neutral-700">
          Instant WhatsApp / SMS Confirmation with Google Calendar Sync
        </div>
      </div>
    </div>
  );
};
