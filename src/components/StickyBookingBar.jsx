import React from 'react';
import { useBooking } from '../context/BookingContext';
import { useTurf } from '../context/TurfContext';
import { ArrowRight, Trash2, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const StickyBookingBar = () => {
  const { selectedSlots, clearSlots, subtotal, totalHours, openCheckout, selectedDate } = useBooking();
  const { sportType } = useTurf();

  if (selectedSlots.length === 0) return null;

  const formattedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-md border-t-2 border-emerald-500 text-white shadow-2xl transition-all duration-300 animate-slide-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Left summary info */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 font-black text-base">
                {totalHours}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-extrabold text-white text-base">
                    {totalHours} {totalHours === 1 ? 'Slot' : 'Slots'} Selected
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                    {sportType}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 flex items-center gap-2">
                  <span>📅 {formattedDate}</span>
                  <span>•</span>
                  <span>
                    ⏰ {selectedSlots.map((s) => s.startTime).join(', ')}
                  </span>
                </p>
              </div>
            </div>

            {/* Clear slots button */}
            <button
              onClick={clearSlots}
              className="text-neutral-400 hover:text-rose-400 p-2 transition-colors sm:hidden"
              title="Clear Selection"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Right Price & Proceed CTA */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-right">
              <div className="flex items-baseline gap-1.5 justify-end">
                <span className="text-xs text-neutral-400">Total:</span>
                <span className="font-heading font-black text-2xl text-emerald-400 tracking-tight">
                  ₹{subtotal}
                </span>
              </div>
              <span className="text-[10px] text-neutral-400 flex items-center gap-1 justify-end">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                No hidden charges • 100% Refundable
              </span>
            </div>

            <button
              onClick={clearSlots}
              className="hidden sm:flex items-center gap-1 text-xs text-neutral-400 hover:text-rose-400 font-semibold px-2 py-2 transition-colors"
              title="Clear selection"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear</span>
            </button>

            <button
              onClick={openCheckout}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-black text-sm px-6 py-3 rounded-xl shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-[1.02] active:scale-95"
            >
              <span>Proceed to Book</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
