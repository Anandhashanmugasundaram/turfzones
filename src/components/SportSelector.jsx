import React from 'react';
import { useTurf } from '../context/TurfContext';
import { Sparkles, Shield, Flame, Activity } from 'lucide-react';

export const SportSelector = () => {
  const { sportType, setSportType } = useTurf();

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <div className="bg-neutral-900 p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-neutral-800 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {/* Cricket Card */}
          <button
            type="button"
            onClick={() => setSportType('cricket')}
            className={`relative text-left p-4 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-300 ${
              sportType === 'cricket'
                ? 'bg-neutral-800/90 border-2 border-emerald-500 shadow-lg text-white'
                : 'bg-neutral-950/40 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800/40'
            }`}
          >
            {sportType === 'cricket' && (
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-emerald-500 text-neutral-950 font-black text-[10px] uppercase px-2 py-0.5 rounded-full tracking-wider">
                <Sparkles className="w-3 h-3" />
                Active Sport
              </div>
            )}
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl sm:text-4xl">🏏</span>
              <div>
                <h3 className="font-heading font-extrabold text-xl text-white">Box Cricket Arena</h3>
                <p className="text-xs text-neutral-400">120ft × 70ft Box • 22-Yard Pro Pitch</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-neutral-800/80 text-[11px]">
              <span className="bg-neutral-900 text-emerald-300 px-2 py-0.5 rounded border border-neutral-800">
                RoboArm Bowling Machine
              </span>
              <span className="bg-neutral-900 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800">
                40ft High Netting
              </span>
              <span className="bg-neutral-900 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800">
                Match Stumps & Balls Free
              </span>
            </div>
          </button>

          {/* Football Card */}
          <button
            type="button"
            onClick={() => setSportType('football')}
            className={`relative text-left p-4 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-300 ${
              sportType === 'football'
                ? 'bg-neutral-800/90 border-2 border-emerald-500 shadow-lg text-white'
                : 'bg-neutral-950/40 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800/40'
            }`}
          >
            {sportType === 'football' && (
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-emerald-500 text-neutral-950 font-black text-[10px] uppercase px-2 py-0.5 rounded-full tracking-wider">
                <Sparkles className="w-3 h-3" />
                Active Sport
              </div>
            )}
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl sm:text-4xl">⚽</span>
              <div>
                <h3 className="font-heading font-extrabold text-xl text-white">FIFA 5v5 / 7v7 Football</h3>
                <p className="text-xs text-neutral-400">50mm Monofilament Synthetic Turf</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-neutral-800/80 text-[11px]">
              <span className="bg-neutral-900 text-emerald-300 px-2 py-0.5 rounded border border-neutral-800">
                800 Lux Floodlights
              </span>
              <span className="bg-neutral-900 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800">
                Bibs & Match Balls Free
              </span>
              <span className="bg-neutral-900 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800">
                Padded Perimeter Walls
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
