import React from 'react';
import { useBooking } from '../context/BookingContext';
import { useTurf } from '../context/TurfContext';
import { generateGoogleCalendarUrl, downloadIcsFile, generateWhatsAppShareLink } from '../utils/calendar';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  Calendar,
  Clock,
  MapPin,
  Download,
  Share2,
  QrCode,
  ArrowRight,
  X,
  Phone,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export const BookingConfirmationModal = () => {
  const { isConfirmationOpen, closeConfirmation, confirmedBooking } = useBooking();
  const { turf } = useTurf();

  if (!isConfirmationOpen || !confirmedBooking) return null;

  const googleCalUrl = generateGoogleCalendarUrl(confirmedBooking, turf);
  const waShareUrl = generateWhatsAppShareLink(confirmedBooking, turf);

  const formattedDate = new Date(confirmedBooking.date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden my-6">
        {/* Top Success Banner */}
        <div className="bg-neutral-900 text-white p-6 text-center relative border-b border-neutral-800">
          <button
            onClick={closeConfirmation}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-xl hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/20">
            <CheckCircle className="w-9 h-9 text-emerald-400 stroke-[2.5]" />
          </div>

          <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider border border-emerald-500/40 inline-flex items-center gap-1 mb-2">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            Verified & Confirmed
          </span>

          <h2 className="font-heading font-black text-2xl text-white tracking-tight">
            Match Slot Reserved!
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Booking ID:{' '}
            <span className="font-mono font-bold text-emerald-400 text-sm">
              {confirmedBooking.confirmationCode}
            </span>
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Match Ticket Card */}
          <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-200/80 pb-3">
              <div>
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Ground & Sport
                </span>
                <span className="font-heading font-black text-base text-neutral-900 flex items-center gap-1.5 mt-0.5">
                  <span>{confirmedBooking.sportType === 'cricket' ? '🏏 Cricket Arena' : '⚽ Football Arena'}</span>
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Amount Paid
                </span>
                <span className="font-mono font-black text-base text-emerald-600">
                  ₹{confirmedBooking.finalAmount || confirmedBooking.price}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-neutral-500 block mb-0.5 font-medium">Date:</span>
                <span className="font-bold text-neutral-900 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                  {formattedDate}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block mb-0.5 font-medium">Slot Time:</span>
                <span className="font-bold text-neutral-900 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {confirmedBooking.slotId}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block mb-0.5 font-medium">Captain / Player:</span>
                <span className="font-bold text-neutral-900">{confirmedBooking.customerName}</span>
              </div>
              <div>
                <span className="text-neutral-500 block mb-0.5 font-medium">WhatsApp Phone:</span>
                <span className="font-bold text-neutral-900">{confirmedBooking.customerPhone}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-200/80 flex items-center gap-2 text-xs text-neutral-600">
              <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{turf?.location || 'TURFZONE Arena, Outer Ring Road'}</span>
            </div>
          </div>

          {/* Quick Action Grid */}
          <div className="space-y-2">
            <h4 className="font-heading font-extrabold text-xs text-neutral-900 uppercase tracking-wider">
              Match Day Tools & Sharing
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* WhatsApp Share */}
              <a
                href={waShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Match on WhatsApp</span>
              </a>

              {/* Google Calendar Link */}
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
              >
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Add to Google Calendar</span>
              </a>
            </div>

            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => downloadIcsFile(confirmedBooking, turf)}
                className="text-xs font-bold text-neutral-600 hover:text-emerald-700 flex items-center gap-1.5 transition-colors py-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .ICS Calendar File (Apple/Outlook)</span>
              </button>
            </div>
          </div>

          {/* Guidelines */}
          <div className="p-3.5 bg-neutral-100 rounded-xl text-xs text-neutral-600 space-y-1">
            <div className="font-bold text-neutral-800 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Ground Arrival Guidelines
            </div>
            <p>• Show this Booking ID ({confirmedBooking.confirmationCode}) at reception.</p>
            <p>• Flat sneakers or rubber turf studs only. Metal studs strictly prohibited.</p>
          </div>

          {/* Navigation link to My Bookings */}
          <div className="flex gap-2">
            <Link
              to="/my-bookings"
              onClick={closeConfirmation}
              className="flex-1 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-center font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View in My Bookings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={closeConfirmation}
              className="py-3 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
