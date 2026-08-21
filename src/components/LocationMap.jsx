import React from 'react';
import { MapPin, Navigation, Phone, Clock, SunMedium, ShieldAlert, Car } from 'lucide-react';

export const LocationMap = () => {
  return (
    <section className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Venue & Location Information */}
          <div className="lg:col-span-6 space-y-6">
            <span className="bg-neutral-100 text-neutral-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
              Strategic Tech Hub Location
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              EASY ACCESS & SECURE ON-SITE PARKING
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Located on the Outer Ring Road corridor with direct flyover connectivity. Ample dedicated space for 40+ cars and bikes with 24/7 security.
            </p>

            <div className="space-y-3">
              <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-extrabold text-sm text-neutral-900">Arena Address</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Plot 42, Arena Sports Complex, Outer Ring Road, Tech Corridor, Bengaluru, KA 560103
                  </p>
                </div>
              </div>

              <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-extrabold text-sm text-neutral-900">Operational Hours</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Open 7 Days a Week: 06:00 AM – 12:00 Midnight (365 Days)
                  </p>
                </div>
              </div>

              <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 flex items-start gap-3">
                <Car className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-extrabold text-sm text-neutral-900">Parking & Facility Access</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Free parking for players. Changing rooms, first aid kit, and hydration zone on site.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=Outer+Ring+Road+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow transition-colors"
              >
                <Navigation className="w-4 h-4 text-emerald-400" />
                <span>Get Google Maps Directions</span>
              </a>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-bold text-xs px-5 py-3.5 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Call Ground Reception</span>
              </a>
            </div>
          </div>

          {/* Right Visual Map Card & Live Turf Weather */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-neutral-200 shadow-xl bg-neutral-900 text-white h-[420px]">
              {/* Simulated Map Visual */}
              <div className="absolute inset-0 bg-neutral-900 flex flex-col justify-between p-6">
                {/* Visual grid representation */}
                <div className="absolute inset-0 bg-turf-pattern opacity-40"></div>

                {/* Top Weather & Pitch condition badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="bg-neutral-950/80 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-neutral-700 flex items-center gap-2.5">
                    <SunMedium className="w-4 h-4 text-amber-400" />
                    <div>
                      <div className="text-[11px] font-bold text-white">Live Pitch Conditions: Clear 24°C</div>
                      <div className="text-[9px] text-emerald-400 font-semibold">Dry synthetic grass • 100% playable</div>
                    </div>
                  </div>

                  <span className="bg-emerald-500 text-neutral-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">
                    Active Ground
                  </span>
                </div>

                {/* Center Map Pin Graphic */}
                <div className="relative z-10 text-center my-auto">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-3 animate-bounce">
                    <MapPin className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="font-heading font-black text-2xl text-white">TURFZONE ARENA</h3>
                  <p className="text-xs text-neutral-400 mt-1">Arena Sports Complex • Tech Corridor</p>
                </div>

                {/* Bottom interactive card */}
                <div className="relative z-10 bg-neutral-950/90 backdrop-blur-md p-4 rounded-2xl border border-neutral-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-bold">
                      Ground Landmark
                    </span>
                    <span className="text-xs font-bold text-white">
                      Opposite Tech Park Gate 4, Outer Ring Road
                    </span>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-emerald-400 hover:text-emerald-300 underline"
                  >
                    Open Live GPS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
