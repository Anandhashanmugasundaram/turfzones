import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      num: '01',
      title: 'Pick Sport & Date',
      desc: 'Select Cricket (22-yard pitch) or Football (FIFA 50mm grass) and choose any date within our 14-day booking window.',
      icon: '🏏⚽',
    },
    {
      num: '02',
      title: 'Select Hourly Slots',
      desc: 'Choose 1 or consecutive hours from our live 24-hour availability matrix. Peak pricing applies during 6 PM - 11 PM.',
      icon: '⏰',
    },
    {
      num: '03',
      title: 'Instant Confirmation & Play',
      desc: 'Get immediate WhatsApp confirmation with calendar invites, QR check-in pass, and location directions. Just walk in and play!',
      icon: '⚡',
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="bg-neutral-100 text-neutral-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
            Fast 3-Step Process
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 tracking-tight">
            HOW TURFZONE BOOKING WORKS
          </h2>
          <p className="text-neutral-500 text-sm">
            Zero wait time, automated slot reservations, and guaranteed pitch readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="bg-[#FAFAFA] rounded-3xl p-8 border border-neutral-200/80 hover:border-emerald-500 hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading font-black text-4xl text-emerald-600/30 group-hover:text-emerald-600 transition-colors">
                    {s.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-2xl shadow-xs">
                    {s.icon}
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-xl text-neutral-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{s.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                <span>100% Conflict-Free Slot Guarantee</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-md transition-colors"
          >
            <span>Jump to Live Slot Grid</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
