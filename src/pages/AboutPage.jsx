import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Sparkles, MapPin, Phone, ArrowRight, Zap } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="py-12 bg-[#FAFAFA] min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Banner */}
        <div className="bg-neutral-900 text-white rounded-3xl p-8 sm:p-12 border border-neutral-800 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider border border-emerald-500/30">
              The Turf Story
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight">
              BUILT BY ATHLETES, FOR ATHLETES.
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              TURFZONE was conceived with a single, uncompromising vision: to provide amateur cricketers and footballers with the exact same tournament-standard playing conditions enjoyed by professional sports clubs.
            </p>
          </div>
        </div>

        {/* Turf Specifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-xl">
              50mm
            </div>
            <h3 className="font-heading font-extrabold text-xl text-neutral-900">
              FIFA-Grade Grass
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Our 50mm dual-tone monofilament grass is layered with rounded silica sand and cryogenic SBR rubber infill to maximize traction while eliminating knee and ankle stress during rapid sprints and slides.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-xl">
              800L
            </div>
            <h3 className="font-heading font-extrabold text-xl text-neutral-900">
              Anti-Glare Floodlights
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Eight high-mast LED towers deliver over 800 Lux of daylight-equivalent illumination with uniform spread across all 4 corners, ensuring you never lose sight of a fast seam delivery or high lofted cross.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-xl">
              22YD
            </div>
            <h3 className="font-heading font-extrabold text-xl text-neutral-900">
              Pro Cricket Astro Pitch
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Engineered with a dense shock pad foundation to provide authentic seam bounce and true turn for spinners. Equipped with a motorized bowling machine lane capable of 140 km/h deliveries.
            </p>
          </div>
        </div>

        {/* Maintenance & Hygiene Standard */}
        <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <span className="bg-neutral-100 text-neutral-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
              Daily Care Protocol
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-neutral-900">
              Rigorous Daily Maintenance
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Between matches, our groundskeepers groom the turf with mechanical decompaction brushes, rake the rubber infill to maintain level bounce, and sanitize dugouts and change rooms every single day.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <Link
                to="/book"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition-colors flex items-center gap-2"
              >
                <span>Reserve a Slot</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="w-full md:w-80 h-64 rounded-2xl overflow-hidden shadow-lg border border-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80"
              alt="Turf Maintenance"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
