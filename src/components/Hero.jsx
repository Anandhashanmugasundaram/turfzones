import React from 'react';
import { Link } from 'react-router-dom';
import { useTurf } from '../context/TurfContext';
import {
  Calendar,
  Sparkles,
  ShieldCheck,
  Zap,
  Flame,
  ArrowRight,
  MapPin,
  Clock,
  Star
} from 'lucide-react';

export const Hero = () => {
  const { turf, sportType, setSportType } = useTurf();

  return (
    <div className="relative bg-neutral-950 text-white overflow-hidden border-b border-neutral-800">
      {/* Background image with high-contrast gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=1920&q=80"
          alt="TURFZONE Premier Arena Floodlit Ground"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter saturate-150"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 bg-neutral-900/90 border border-emerald-500/40 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-400 uppercase tracking-wider text-[11px]">
                Ground Status: Open Now
              </span>
              <span className="text-neutral-500">•</span>
              <span className="text-neutral-300">06:00 AM - 12:00 AM</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white">
              PLAY LIKE A PRO ON <span className="text-emerald-400">FIFA-GRADE</span> TURF.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-neutral-300 font-medium max-w-2xl leading-relaxed">
              Experience Bengaluru’s top-rated 12,000 sq.ft. multi-sport turf arena. High-power 800 Lux floodlights, pro cricket pitch, and 50mm artificial grass for uncompromised performance.
            </p>

            {/* Sport Quick Selector Chips */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Choose Arena:
              </span>
              <button
                onClick={() => setSportType('cricket')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  sportType === 'cricket'
                    ? 'bg-emerald-500 text-neutral-950 shadow-md shadow-emerald-500/30 scale-105'
                    : 'bg-neutral-900/80 text-white border border-neutral-700 hover:border-neutral-500'
                }`}
              >
                <span>🏏</span>
                <span>Box Cricket</span>
              </button>
              <button
                onClick={() => setSportType('football')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  sportType === 'football'
                    ? 'bg-emerald-500 text-neutral-950 shadow-md shadow-emerald-500/30 scale-105'
                    : 'bg-neutral-900/80 text-white border border-neutral-700 hover:border-neutral-500'
                }`}
              >
                <span>⚽</span>
                <span>Football 5v5/7v7</span>
              </button>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/book"
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-heading font-black text-base px-8 py-4 rounded-2xl shadow-xl shadow-emerald-500/30 transition-all transform hover:-translate-y-1 active:translate-y-0"
              >
                <span>Book Your Slot Now</span>
                <ArrowRight className="w-5 h-5 stroke-[3]" />
              </Link>

              <a
                href="#amenities"
                className="flex items-center gap-2 bg-neutral-900/80 hover:bg-neutral-800 text-white font-bold text-sm px-6 py-4 rounded-2xl border border-neutral-700 transition-colors"
              >
                <span>Explore Amenities</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-800/80 text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-neutral-300">100% Instant Confirmation</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400 flex-shrink-0" />
                <span className="text-neutral-300">4.9/5 (340+ Reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-neutral-300">800 Lux Night Floodlights</span>
              </div>
            </div>
          </div>

          {/* Right Hero Quick Slot Peek Card */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900/90 border border-neutral-700/80 rounded-3xl p-6 shadow-2xl backdrop-blur-xl space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 block">
                    Fast Track Booking
                  </span>
                  <h3 className="font-heading font-black text-xl text-white">
                    Today’s Popular Slots
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/20 px-2.5 py-1 rounded-lg">
                    ₹1,200/hr
                  </span>
                </div>
              </div>

              {/* Sample Quick Slots */}
              <div className="space-y-2.5">
                {[
                  { time: '07:00 - 08:00 AM', status: 'Booked', tag: 'Morning Warmup', available: false },
                  { time: '06:00 - 07:00 PM', status: 'Available', tag: 'Prime Floodlight 🔥', available: true, price: '₹1,620' },
                  { time: '08:00 - 09:00 PM', status: 'Available', tag: 'Night League 🔥', available: true, price: '₹1,620' },
                  { time: '09:00 - 10:00 PM', status: 'Booked', tag: 'Corporate Match', available: false },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                      s.available
                        ? 'bg-neutral-950 border-emerald-500/60 text-white'
                        : 'bg-neutral-950/40 border-neutral-800 text-neutral-500 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="font-mono font-bold text-sm">{s.time}</div>
                      <div className="text-[10px] text-neutral-400">{s.tag}</div>
                    </div>
                    {s.available ? (
                      <Link
                        to="/book"
                        className="text-xs font-black bg-emerald-500 hover:bg-emerald-400 text-neutral-950 px-3 py-1.5 rounded-xl shadow transition-colors flex items-center gap-1"
                      >
                        <span>Select</span>
                        <span>{s.price}</span>
                      </Link>
                    ) : (
                      <span className="text-[11px] font-semibold bg-neutral-800 text-neutral-400 px-2 py-1 rounded-lg">
                        Reserved
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <Link
                to="/book"
                className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 text-white text-center font-bold text-xs rounded-xl transition-colors block border border-neutral-700"
              >
                View Full 24-Hour Interactive Grid →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
