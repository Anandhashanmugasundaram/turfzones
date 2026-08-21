import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUp, ShieldCheck, Heart } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-white pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-800">
          {/* Brand & Summary */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-neutral-950 font-black text-xl">
                TZ
              </div>
              <span className="font-heading font-black text-2xl tracking-tight text-white">
                TURF<span className="text-emerald-500">ZONE</span>
              </span>
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              TURFZONE Arena is Bengaluru’s premier 12,000 sq.ft. multi-sport turf facility dedicated to Cricket and Football. Featuring FIFA-certified 50mm artificial grass, 800 Lux high-mast floodlights, and instant online slot reservation.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available 365 Days a Year (6 AM - 12 AM)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-sm uppercase tracking-wider text-white">
              Explore Arena
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <Link to="/book" className="hover:text-emerald-400 transition-colors">
                  Book Turf Slots
                </Link>
              </li>
              <li>
                <Link to="/#amenities" className="hover:text-emerald-400 transition-colors">
                  World-Class Amenities
                </Link>
              </li>
              <li>
                <Link to="/#gallery" className="hover:text-emerald-400 transition-colors">
                  Day & Night Gallery
                </Link>
              </li>
              <li>
                <Link to="/#reviews" className="hover:text-emerald-400 transition-colors">
                  Player Reviews (4.9★)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  Our Turf Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Sports Specs */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-sm uppercase tracking-wider text-white">
              Sports Specs
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li className="flex items-center gap-1.5">
                <span>🏏</span>
                <span>Box Cricket (120ft × 70ft)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>⚽</span>
                <span>5v5 / 7v7 Football (FIFA 50mm)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>💡</span>
                <span>800 Lux Floodlights</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>🤖</span>
                <span>Pro Bowling Machine (140 km/h)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>🚿</span>
                <span>AC Changing Rooms & Showers</span>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-sm uppercase tracking-wider text-white">
              Ground Location
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>Plot 42, Arena Sports Complex, Outer Ring Road, Bengaluru, KA 560103</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <a href="mailto:play@turfzone.com" className="hover:text-white transition-colors">
                  play@turfzone.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>06:00 AM - 12:00 AM Daily</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <span>© 2026 TURFZONE Arena. All rights reserved.</span>
            <span>•</span>
            <span className="text-emerald-500 font-semibold">Single-Turf Booking Platform</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-neutral-400 hover:text-white bg-neutral-900 hover:bg-neutral-800 px-3.5 py-2 rounded-xl transition-colors border border-neutral-800"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
