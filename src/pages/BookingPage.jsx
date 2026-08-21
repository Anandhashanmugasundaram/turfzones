import React from 'react';
import { SportSelector } from '../components/SportSelector';
import { DateSelector } from '../components/DateSelector';
import { SlotGrid } from '../components/SlotGrid';
import { StickyBookingBar } from '../components/StickyBookingBar';
import { useTurf } from '../context/TurfContext';
import { ShieldCheck, Info, Sparkles, Flame, HelpCircle } from 'lucide-react';

export const BookingPage = () => {
  const { turf, sportType } = useTurf();

  return (
    <div className="py-10 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header Banner */}
        <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider mb-2 border border-emerald-500/30">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Live Turf Scheduling Engine
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
              BOOK YOUR GROUND SLOT
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
              Select sport, date, and preferred match duration. Instant reservation with WhatsApp confirmation and zero booking fee.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-neutral-950 p-4 rounded-2xl border border-neutral-800 self-start md:self-auto">
            <div>
              <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                Base Hourly Pricing
              </span>
              <span className="font-heading font-black text-2xl text-emerald-400 font-mono">
                ₹{turf?.pricePerHour || 1200}
                <span className="text-xs text-neutral-400 font-normal">/hour</span>
              </span>
            </div>
            <div className="h-8 w-px bg-neutral-800"></div>
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" /> Peak (6PM-11PM)
              </span>
              <span className="font-heading font-black text-2xl text-white font-mono">
                ₹1,620
                <span className="text-xs text-neutral-400 font-normal">/hour</span>
              </span>
            </div>
          </div>
        </div>

        {/* 1. Sport Selector */}
        <SportSelector />

        {/* 2. 14-Day Date Selector */}
        <DateSelector />

        {/* 3. Slot Grid */}
        <SlotGrid />

        {/* 4. Booking Policy & Ground Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              👟
            </div>
            <h3 className="font-heading font-extrabold text-base text-neutral-900">
              Footwear Policy
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Only flat turf shoes, trainers, or rubber-molded studs are permitted. Metal/iron spikes are strictly barred to safeguard the synthetic turf surface.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              🔄
            </div>
            <h3 className="font-heading font-extrabold text-base text-neutral-900">
              Cancellation & Refund
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Cancel with 100% refund up to 4 hours prior to your scheduled match slot. Instant credit back to your original payment mode or UPI.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              🏏
            </div>
            <h3 className="font-heading font-extrabold text-base text-neutral-900">
              Equipment Provided
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Complimentary match cricket stumps, balls, bibs, and corner flags are available at ground reception upon check-in.
            </p>
          </div>
        </div>

        {/* Sticky Booking Summary Bar */}
        <StickyBookingBar />
      </div>
    </div>
  );
};
