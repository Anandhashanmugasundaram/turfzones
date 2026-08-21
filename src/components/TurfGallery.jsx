import React, { useState } from 'react';
import { Sparkles, Sun, Moon, Maximize2 } from 'lucide-react';

export const TurfGallery = () => {
  const [filter, setFilter] = useState('all');

  const galleryItems = [
    {
      url: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=1200&q=80',
      title: 'Night Floodlight Football Match',
      type: 'night',
      sport: 'Football',
      caption: '800 Lux anti-glare high-mast LED lights providing daylight clarity at 10 PM.',
    },
    {
      url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
      title: 'Box Cricket Arena 22-Yard Pitch',
      type: 'day',
      sport: 'Cricket',
      caption: 'True bounce synthetic Astro turf pitch with bowling machine lane.',
    },
    {
      url: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80',
      title: 'High-Paced 5v5 Championship Final',
      type: 'night',
      sport: 'Football',
      caption: 'FIFA-grade 50mm grass with optimal ball grip and injury prevention.',
    },
    {
      url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
      title: 'Dugouts & Player Refreshment Area',
      type: 'day',
      sport: 'Facilities',
      caption: 'Covered seating for up to 14 substitutes, hydration stations & locker access.',
    },
  ];

  const filtered = filter === 'all' ? galleryItems : galleryItems.filter((g) => g.type === filter);

  return (
    <section id="gallery" className="py-20 bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider border border-emerald-500/30">
              Visual Arena Tour
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight mt-2">
              DAY & NIGHT MATCH EXPERIENCES
            </h2>
            <p className="text-neutral-400 text-sm mt-2 max-w-xl">
              Take a look inside the arena during daytime corporate sessions and high-voltage night floodlight matches.
            </p>
          </div>

          {/* Gallery Filters */}
          <div className="flex items-center gap-2 bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 self-start md:self-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === 'all'
                  ? 'bg-emerald-500 text-neutral-950 shadow-md font-black'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              All Photos
            </button>
            <button
              onClick={() => setFilter('day')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === 'day'
                  ? 'bg-emerald-500 text-neutral-950 shadow-md font-black'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Daylight
            </button>
            <button
              onClick={() => setFilter('night')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === 'night'
                  ? 'bg-emerald-500 text-neutral-950 shadow-md font-black'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Night Floodlit
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-xl h-80 sm:h-96"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"></div>

              {/* Badges on image */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="bg-neutral-900/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-neutral-700">
                  {item.sport}
                </span>
                <span className="bg-emerald-500 text-neutral-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                  {item.type === 'night' ? '800 Lux Floodlights' : 'Day Turf'}
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-neutral-950/80 backdrop-blur-md rounded-2xl border border-neutral-800/80">
                <h4 className="font-heading font-extrabold text-base text-white">{item.title}</h4>
                <p className="text-xs text-neutral-300 mt-1 leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
