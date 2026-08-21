import React from 'react';
import { Trophy, Star, Zap, Users, Flame } from 'lucide-react';

export const AnimatedStats = () => {
  const stats = [
    {
      num: '15,000+',
      label: 'Matches Hosted',
      desc: 'Cricket & Football fixtures played to date',
      icon: Trophy,
    },
    {
      num: '4.9 ★',
      label: 'Player Rating',
      desc: 'Based on 340+ verified squad reviews',
      icon: Star,
    },
    {
      num: '800 LUX',
      label: 'Floodlight Power',
      desc: 'Zero-glare stadium lighting for night matches',
      icon: Zap,
    },
    {
      num: '100%',
      label: 'Automated Booking',
      desc: 'Live real-time backend conflict enforcement',
      icon: Flame,
    },
  ];

  return (
    <section className="py-16 bg-neutral-950 text-white border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-neutral-900/60 border border-neutral-800/80 flex flex-col justify-between"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
                    {item.num}
                  </div>
                  <div className="font-heading font-extrabold text-sm text-emerald-400 mt-1">
                    {item.label}
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1 leading-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
