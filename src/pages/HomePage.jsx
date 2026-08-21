import React from 'react';
import { Hero } from '../components/Hero';
import { SportSelector } from '../components/SportSelector';
import { DateSelector } from '../components/DateSelector';
import { SlotGrid } from '../components/SlotGrid';
import { StickyBookingBar } from '../components/StickyBookingBar';
import { AmenitiesSection } from '../components/AmenitiesSection';
import { TurfGallery } from '../components/TurfGallery';
import { HowItWorks } from '../components/HowItWorks';
import { AnimatedStats } from '../components/AnimatedStats';
import { ReviewsSection } from '../components/ReviewsSection';
import { LocationMap } from '../components/LocationMap';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';

export const HomePage = () => {
  return (
    <div className="space-y-0">
      {/* 1. High Energy Hero */}
      <Hero />

      {/* 2. Quick Live Slot Booking Anchor Section */}
      <section className="py-16 bg-[#FAFAFA] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Live Online Availability
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              RESERVE YOUR TURF SLOT
            </h2>
            <p className="text-neutral-500 text-sm">
              Real-time slot reservation for Cricket & Football. No double bookings, ever.
            </p>
          </div>

          {/* Sport & Date Selectors */}
          <SportSelector />
          <DateSelector />

          {/* Core Slot Grid */}
          <SlotGrid />
        </div>
      </section>

      {/* 3. Full-Bleed Animated Stats */}
      <AnimatedStats />

      {/* 4. Amenities Section */}
      <AmenitiesSection />

      {/* 5. How It Works */}
      <HowItWorks />

      {/* 6. Day & Night Visual Gallery */}
      <TurfGallery />

      {/* 7. Player Reviews */}
      <ReviewsSection />

      {/* 8. Location & Directions */}
      <LocationMap />

      {/* Sticky Bottom Bar when slots are chosen */}
      <StickyBookingBar />
    </div>
  );
};
