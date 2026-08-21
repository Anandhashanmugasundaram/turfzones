import React from 'react';
import {
  Sparkles,
  Zap,
  Shield,
  Droplets,
  Wifi,
  Car,
  Coffee,
  Crosshair,
  Volume2,
  CheckCircle2
} from 'lucide-react';

export const AmenitiesSection = () => {
  const amenitiesList = [
    {
      icon: '🌿',
      title: 'FIFA 2-Star 50mm Grass',
      desc: 'High-density monofilament artificial turf with silica sand and rubber infill for natural ball roll and zero knee strain.',
    },
    {
      icon: '💡',
      title: '800 Lux LED Floodlights',
      desc: 'High-mast stadium lighting configured with anti-glare diffusers for clear night vision and high-definition video recording.',
    },
    {
      icon: '🤖',
      title: 'RoboArm Bowling Machine',
      desc: 'Automated cricket bowling machine with variable speed control (60 to 140 km/h) for batting drills and swing practice.',
    },
    {
      icon: '🥅',
      title: '40ft High Perimeter Nets',
      desc: 'Heavy-duty UV-treated sports netting on all 4 sides and top roof to prevent stray balls and ensure continuous play.',
    },
    {
      icon: '🚿',
      title: 'AC Showers & Changing Rooms',
      desc: 'Pristine locker facilities, hot-water rain showers, and hygienic washrooms cleaned after every match slot.',
    },
    {
      icon: '❄️',
      title: 'Dugouts & Ice Hydration',
      desc: 'Spacious 14-seater covered player dugouts equipped with ice water coolers, whiteboard tactics, and charging ports.',
    },
    {
      icon: '📹',
      title: '5G Wi-Fi & Stream Mounts',
      desc: 'Fixed panoramic camera mounts at midline and goal line with ultra-fast Wi-Fi for live YouTube/Instagram streaming.',
    },
    {
      icon: '🚗',
      title: '40+ Vehicle Free Parking',
      desc: 'Dedicated on-site secure parking for cars and two-wheelers with 24/7 CCTV surveillance and security guards.',
    },
  ];

  return (
    <section id="amenities" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
            Built for Elite Performance
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-neutral-900 tracking-tight">
            WORLD-CLASS TURF AMENITIES
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            Every square foot of TURFZONE is engineered to deliver a tournament-grade sporting experience for squads, corporates, and academies.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenitiesList.map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#FAFAFA] rounded-3xl border border-neutral-200/80 hover:border-emerald-500 hover:shadow-lg hover:bg-white transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 group-hover:border-emerald-400 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-heading font-extrabold text-lg text-neutral-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-200/60 flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Included in every booking</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
