import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { useTurf } from '../context/TurfContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { X, Bell, CheckCircle2, Clock, Calendar } from 'lucide-react';

export const WaitlistModal = () => {
  const { isWaitlistOpen, closeWaitlist, waitlistSlot, selectedDate } = useBooking();
  const { sportType, showToast } = useTurf();
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  if (!isWaitlistOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    try {
      await api.post('/waitlist', {
        date: selectedDate,
        slotId: waitlistSlot?.slotId || 'All-Day',
        sportType,
        name,
        phone,
        email,
      });
      setIsDone(true);
      showToast('You are on the priority waitlist! We will text you if a slot opens.', 'success');
    } catch (err) {
      showToast('Failed to join waitlist. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden">
        <div className="bg-neutral-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-base">Priority Slot Waitlist</h3>
              <p className="text-[11px] text-neutral-400">Get notified immediately on cancellation</p>
            </div>
          </div>
          <button onClick={closeWaitlist} className="text-neutral-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isDone ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="font-heading font-bold text-lg text-neutral-900">Waitlist Registered!</h4>
            <p className="text-xs text-neutral-600">
              We have noted your request for <strong>{waitlistSlot?.startTime} - {waitlistSlot?.endTime}</strong> on <strong>{selectedDate}</strong>. If another squad cancels, we will immediately send an SMS to {phone}.
            </p>
            <button
              onClick={closeWaitlist}
              className="w-full py-2.5 bg-neutral-900 text-white text-xs font-bold rounded-xl"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-neutral-800 font-bold">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Date: {selectedDate}</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-600 font-mono">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Target Slot: {waitlistSlot?.slotId || 'Custom Slot'}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Sharma"
                className="w-full px-3 py-2 text-sm rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Mobile / WhatsApp *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 text-sm rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Address (Optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3 py-2 text-sm rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              {isSubmitting ? 'Adding to list...' : 'Join Waitlist for this Slot'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
