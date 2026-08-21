import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTurf } from '../context/TurfContext';
import api from '../utils/api';
import { generateGoogleCalendarUrl, downloadIcsFile, generateWhatsAppShareLink } from '../utils/calendar';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Share2,
  Download,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowRight,
  Sparkles,
  Search,
  Shield,
  Phone
} from 'lucide-react';

export const MyBookingsPage = () => {
  const { user, openAuthModal } = useAuth();
  const { turf, showToast } = useTurf();

  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming' | 'past' | 'cancelled'
  const [cancelModalBooking, setCancelModalBooking] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);

  // Search by code fallback for guest users
  const [searchCode, setSearchCode] = useState('');
  const [searchedBooking, setSearchedBooking] = useState(null);
  const [searchError, setSearchError] = useState('');

  const fetchMyBookings = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    try {
      const res = await api.get('/bookings/my-bookings');
      if (res.data?.bookings) {
        setBookings(res.data.bookings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBookings();
  }, [user]);

  const handleCancelBooking = async () => {
    if (!cancelModalBooking) return;
    setIsCancelling(true);
    try {
      await api.patch(`/bookings/${cancelModalBooking.id}/cancel`);
      showToast('Booking cancelled successfully. Slot is released.', 'success');
      setCancelModalBooking(null);
      fetchMyBookings();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to cancel booking', 'error');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleSearchByCode = async (e) => {
    e.preventDefault();
    if (!searchCode.trim()) return;
    setSearchError('');
    try {
      const res = await api.get(`/bookings/${searchCode.trim()}`);
      if (res.data?.booking) {
        setSearchedBooking(res.data.booking);
      }
    } catch (err) {
      setSearchedBooking(null);
      setSearchError('No booking found with this Reference Code');
    }
  };

  const now = new Date();
  const upcomingBookings = bookings.filter(
    (b) => b.status === 'booked' && new Date(`${b.date}T${b.startTime}:00`) >= now
  );
  const pastBookings = bookings.filter(
    (b) => b.status === 'booked' && new Date(`${b.date}T${b.startTime}:00`) < now
  );
  const cancelledBookings = bookings.filter((b) => b.status === 'cancelled');

  const displayedList =
    activeTab === 'upcoming'
      ? upcomingBookings
      : activeTab === 'past'
      ? pastBookings
      : cancelledBookings;

  return (
    <div className="py-10 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider mb-2 border border-emerald-500/30 inline-block">
              Player Dashboard
            </span>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
              MY TURF RESERVATIONS
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              View upcoming matches, share invites with teammates, or manage slot cancellations.
            </p>
          </div>

          {!user ? (
            <button
              onClick={() => openAuthModal('login')}
              className="bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs px-6 py-3 rounded-xl shadow transition-colors"
            >
              Sign In to Sync Bookings
            </button>
          ) : (
            <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                {user.name?.charAt(0) || 'P'}
              </div>
              <div>
                <div className="text-sm font-bold text-white">{user.name}</div>
                <div className="text-xs text-neutral-400">{user.email}</div>
              </div>
            </div>
          )}
        </div>

        {/* Guest Search Lookup if not signed in or looking up guest booking */}
        {!user && (
          <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-sm space-y-4">
            <h3 className="font-heading font-extrabold text-base text-neutral-900 flex items-center gap-2">
              <Search className="w-4 h-4 text-emerald-600" />
              <span>Lookup Guest Booking by Reference ID</span>
            </h3>
            <form onSubmit={handleSearchByCode} className="flex gap-2 max-w-md">
              <input
                type="text"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value.toUpperCase())}
                placeholder="e.g. TZ-98214"
                className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 font-mono font-bold uppercase focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl hover:bg-neutral-800"
              >
                Lookup
              </button>
            </form>

            {searchError && (
              <p className="text-xs text-rose-600 font-semibold">{searchError}</p>
            )}

            {searchedBooking && (
              <div className="mt-4 p-5 bg-neutral-50 rounded-2xl border border-neutral-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-heading font-black text-emerald-700 text-lg">
                    {searchedBooking.confirmationCode}
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded">
                    {searchedBooking.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-neutral-700">
                  <strong>Date:</strong> {searchedBooking.date} | <strong>Slot:</strong> {searchedBooking.slotId} | <strong>Sport:</strong> {searchedBooking.sportType}
                </p>
                <div className="flex gap-2 mt-4">
                  <a
                    href={generateWhatsAppShareLink(searchedBooking, turf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg"
                  >
                    Share WhatsApp
                  </a>
                  <button
                    onClick={() => downloadIcsFile(searchedBooking, turf)}
                    className="px-3 py-1.5 bg-neutral-900 text-white text-xs font-bold rounded-lg"
                  >
                    Download Calendar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Navigation for User */}
        {user && (
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              Upcoming Matches ({upcomingBookings.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'past'
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              Past Games ({pastBookings.length})
            </button>
            <button
              onClick={() => setActiveTab('cancelled')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'cancelled'
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              Cancelled ({cancelledBookings.length})
            </button>
          </div>
        )}

        {/* Bookings List */}
        {user && (
          <div>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-44 bg-neutral-100 rounded-3xl animate-pulse"></div>
                ))}
              </div>
            ) : displayedList.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-neutral-200 p-8 space-y-3">
                <Calendar className="w-12 h-12 text-neutral-300 mx-auto" />
                <h3 className="font-heading font-bold text-lg text-neutral-800">
                  No {activeTab} match bookings found
                </h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  Ready to hit the pitch? Reserve your cricket or football slot today.
                </p>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-6 py-3 rounded-xl shadow"
                >
                  <span>Book a Match Slot</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {displayedList.map((b) => {
                  const googleCalUrl = generateGoogleCalendarUrl(b, turf);
                  const waShareUrl = generateWhatsAppShareLink(b, turf);
                  const isUpcoming = b.status === 'booked' && new Date(`${b.date}T${b.startTime}:00`) >= now;

                  return (
                    <div
                      key={b.id}
                      className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between gap-6"
                    >
                      {/* Left booking info */}
                      <div className="space-y-3 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-black text-sm text-neutral-900 bg-neutral-100 px-2.5 py-1 rounded-lg border border-neutral-200">
                            {b.confirmationCode}
                          </span>
                          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                            {b.sportType === 'cricket' ? '🏏 Cricket' : '⚽ Football'}
                          </span>
                          <span
                            className={`text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                              b.status === 'booked'
                                ? 'bg-emerald-500 text-white'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {b.status === 'booked' ? 'Confirmed' : 'Cancelled'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-neutral-600">
                          <div>
                            <span className="text-neutral-400 block mb-0.5">Match Date</span>
                            <span className="font-bold text-neutral-900 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                              {b.date}
                            </span>
                          </div>
                          <div>
                            <span className="text-neutral-400 block mb-0.5">Time Slot</span>
                            <span className="font-bold text-neutral-900 flex items-center gap-1 font-mono">
                              <Clock className="w-3.5 h-3.5 text-emerald-600" />
                              {b.slotId}
                            </span>
                          </div>
                          <div>
                            <span className="text-neutral-400 block mb-0.5">Amount</span>
                            <span className="font-black text-emerald-600 font-mono text-sm">
                              ₹{b.finalAmount || b.price}
                            </span>
                          </div>
                        </div>

                        {b.notes && (
                          <div className="text-xs text-neutral-500 bg-neutral-50 p-2 rounded-xl border border-neutral-100">
                            <strong>Notes:</strong> {b.notes}
                          </div>
                        )}
                      </div>

                      {/* Right Action buttons */}
                      <div className="flex flex-col justify-between gap-2 border-t md:border-t-0 md:border-l border-neutral-100 pt-4 md:pt-0 md:pl-6">
                        {isUpcoming && (
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={waShareUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 text-center py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 transition-colors flex items-center justify-center gap-1"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                              <span>Share</span>
                            </a>
                            <a
                              href={googleCalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 text-center py-2 px-3 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                            >
                              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Calendar</span>
                            </a>
                          </div>
                        )}

                        {isUpcoming && (
                          <button
                            onClick={() => setCancelModalBooking(b)}
                            className="text-xs font-bold text-rose-600 hover:text-rose-700 py-1.5 text-center transition-colors"
                          >
                            Cancel Slot Reservation
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Cancel Confirmation Modal */}
        {cancelModalBooking && (
          <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-neutral-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="text-center space-y-1">
                <h3 className="font-heading font-black text-lg text-neutral-900">
                  Cancel Booking {cancelModalBooking.confirmationCode}?
                </h3>
                <p className="text-xs text-neutral-500">
                  This will instantly release your slot for <strong>{cancelModalBooking.date} ({cancelModalBooking.slotId})</strong>. 100% refund will be credited back.
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCancelModalBooking(null)}
                  className="flex-1 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs rounded-xl"
                >
                  Keep Slot
                </button>
                <button
                  type="button"
                  disabled={isCancelling}
                  onClick={handleCancelBooking}
                  className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl"
                >
                  {isCancelling ? 'Releasing...' : 'Confirm Cancellation'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
