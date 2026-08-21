import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { useTurf } from '../context/TurfContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  Calendar,
  Clock,
  Tag,
  Shield,
  CreditCard,
  Smartphone,
  Banknote,
  Repeat,
  Sparkles,
  AlertCircle,
  Plus,
  Check,
  ChevronRight
} from 'lucide-react';

export const CheckoutModal = () => {
  const { isCheckoutOpen, closeCheckout, selectedSlots, selectedDate, subtotal, handleBookingConfirmed } = useBooking();
  const { sportType, showToast } = useTurf();
  const { user } = useAuth();

  // Form states
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [notes, setNotes] = useState('');

  // Add-ons
  const [selectedAddons, setSelectedAddons] = useState([]);

  // Recurring
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringWeeks, setRecurringWeeks] = useState(4);

  // Coupon
  const [couponCode, setCouponCode] = useState('');
  const [couponData, setCouponData] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR Instant');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (!isCheckoutOpen) return null;

  const addonsList = sportType === 'cricket'
    ? [
        { id: 'ad-crick-ball', name: 'Kookaburra Synthetic Match Ball (2 pcs)', price: 250 },
        { id: 'ad-crick-bats', name: 'English Willow Kashmir Pro Bats (2 Bats)', price: 200 },
        { id: 'ad-energy', name: 'Gatorade Hydration Pack (4 chilled bottles)', price: 200 },
      ]
    : [
        { id: 'ad-foot-ball', name: 'FIFA Quality Pro Size 5 Match Ball', price: 150 },
        { id: 'ad-bibs', name: 'Fluorescent Match Bibs Set (14 Bibs)', price: 100 },
        { id: 'ad-energy', name: 'Gatorade Hydration Pack (4 chilled bottles)', price: 200 },
      ];

  const toggleAddon = (addon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons((prev) => prev.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons((prev) => [...prev, addon]);
    }
  };

  const addonsTotal = selectedAddons.reduce((acc, curr) => acc + curr.price, 0);

  // Base multiplier for weeks
  const weeksMultiplier = isRecurring ? recurringWeeks : 1;
  const rawSubtotal = (subtotal + addonsTotal) * weeksMultiplier;

  // Validate coupon
  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setIsValidatingCoupon(true);
    setCouponError('');
    try {
      const res = await api.post('/coupons/validate', {
        code: couponCode.trim(),
        subtotal: rawSubtotal,
      });
      setCouponData(res.data);
      showToast(`Coupon ${res.data.code} applied! Saved ₹${res.data.discountAmount}`, 'success');
    } catch (err) {
      setCouponData(null);
      setCouponError(err.response?.data?.error || 'Invalid or expired coupon');
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  const discountAmount = couponData?.discountAmount || (isRecurring ? Math.round(rawSubtotal * 0.1) : 0);
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!customerName.trim() || !customerPhone.trim()) {
      setSubmitError('Please enter your full name and phone number');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        date: selectedDate,
        slots: selectedSlots,
        sportType,
        customerName,
        customerPhone,
        customerEmail,
        couponCode: couponData?.code || (couponCode ? couponCode.trim() : null),
        isRecurring,
        recurringWeeks: isRecurring ? recurringWeeks : 1,
        notes: [
          notes,
          selectedAddons.length ? `Add-ons: ${selectedAddons.map((a) => a.name).join(', ')}` : '',
        ]
          .filter(Boolean)
          .join(' | '),
        paymentMethod,
      };

      const res = await api.post('/bookings', payload);

      // Trigger Confetti!
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#10b981', '#059669', '#34d399', '#f59e0b'],
        });
      } catch (err) {
        // Safe fallback
      }

      showToast('Match slot booked successfully!', 'success');
      handleBookingConfirmed(res.data.booking);
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Booking failed. Please try again.';
      setSubmitError(errorMsg);
      showToast(errorMsg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-neutral-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-neutral-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-black text-xl tracking-tight">
                Confirm Slot Reservation
              </span>
              <span className="bg-emerald-500 text-neutral-950 text-xs font-extrabold uppercase px-2 py-0.5 rounded">
                {sportType}
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              TURFZONE Arena • 12,000 sq.ft. Multi-Sport Ground
            </p>
          </div>
          <button
            onClick={closeCheckout}
            className="text-neutral-400 hover:text-white p-2 rounded-xl hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSubmitBooking} className="p-5 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
          {submitError && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Slots & Date Recap Card */}
          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-neutral-900">
              <span className="flex items-center gap-1.5 text-emerald-800">
                <Calendar className="w-4 h-4 text-emerald-600" />
                {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="bg-emerald-600 text-white px-2 py-0.5 rounded-full text-[11px]">
                {selectedSlots.length} {selectedSlots.length === 1 ? 'Slot' : 'Slots'} ({selectedSlots.length} Hours)
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedSlots.map((s) => (
                <span
                  key={s.slotId}
                  className="bg-white border border-emerald-300 text-emerald-950 font-mono text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1"
                >
                  <Clock className="w-3 h-3 text-emerald-600" />
                  {s.startTime} - {s.endTime} {s.isPeak && '🔥'}
                </span>
              ))}
            </div>
          </div>

          {/* Player Information Form */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm text-neutral-900 uppercase tracking-wider">
              Player & Team Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Full Name / Captain Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  WhatsApp Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Email (for receipt & calendar invite)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Match Notes / Special Request
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Need extra match balls, referee whistle"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Sport Equipment Add-ons */}
          <div className="space-y-2">
            <h3 className="font-heading font-extrabold text-sm text-neutral-900 uppercase tracking-wider flex items-center justify-between">
              <span>Match Day Add-ons (Optional)</span>
              <span className="text-[11px] font-medium text-neutral-500">Delivered to ground</span>
            </h3>

            <div className="space-y-1.5">
              {addonsList.map((addon) => {
                const isSelected = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 text-neutral-900 shadow-sm'
                        : 'bg-white border-neutral-200 text-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border ${
                          isSelected
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-neutral-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-xs font-bold">{addon.name}</span>
                    </div>
                    <span className="text-xs font-black text-neutral-900">
                      +₹{addon.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recurring Booking Option */}
          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Repeat className="w-4 h-4 text-emerald-600 mt-0.5" />
                <div>
                  <h4 className="font-heading font-extrabold text-xs text-neutral-900">
                    Recurring Weekly Slot (Save 10%)
                  </h4>
                  <p className="text-[11px] text-neutral-500">
                    Lock this exact day & time every week for your squad
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                id="recurringCheck"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
              />
            </div>

            {isRecurring && (
              <div className="pt-2 border-t border-neutral-200/80 flex items-center justify-between text-xs">
                <span className="text-neutral-600 font-medium">Select Duration:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setRecurringWeeks(4)}
                    className={`px-3 py-1 rounded-lg font-bold ${
                      recurringWeeks === 4
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-neutral-300 text-neutral-700'
                    }`}
                  >
                    4 Weeks
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecurringWeeks(8)}
                    className={`px-3 py-1 rounded-lg font-bold ${
                      recurringWeeks === 8
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-neutral-300 text-neutral-700'
                    }`}
                  >
                    8 Weeks
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Coupon Code Section */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-neutral-700">
              Have a Promo Code / Gift Card?
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value.toUpperCase());
                    setCouponError('');
                  }}
                  placeholder="e.g. WELCOME20 or TURF100"
                  className="w-full pl-9 pr-3 py-2 text-sm uppercase rounded-xl border border-neutral-300 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyCoupon}
                disabled={isValidatingCoupon || !couponCode.trim()}
                className="bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
              >
                {isValidatingCoupon ? 'Checking...' : 'Apply'}
              </button>
            </div>

            {couponError && (
              <p className="text-[11px] text-rose-600 font-semibold">{couponError}</p>
            )}
            {couponData && (
              <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {couponData.description} (-₹{couponData.discountAmount})
              </p>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <h3 className="font-heading font-extrabold text-sm text-neutral-900 uppercase tracking-wider">
              Select Payment Method
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { name: 'UPI / QR Instant', icon: Smartphone, desc: 'GPay, PhonePe, Paytm' },
                { name: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Master, RuPay' },
                { name: 'Pay at Ground', icon: Banknote, desc: 'Cash / Card on arrival' },
              ].map((method) => {
                const isSelected = paymentMethod === method.name;
                const IconComponent = method.icon;
                return (
                  <button
                    key={method.name}
                    type="button"
                    onClick={() => setPaymentMethod(method.name)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-neutral-900 border-emerald-500 text-white shadow-sm'
                        : 'bg-white border-neutral-200 text-neutral-800 hover:border-neutral-300'
                    }`}
                  >
                    <IconComponent
                      className={`w-4 h-4 mb-1.5 ${isSelected ? 'text-emerald-400' : 'text-neutral-500'}`}
                    />
                    <div className="text-xs font-bold">{method.name}</div>
                    <div className={`text-[10px] ${isSelected ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {method.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Breakdown Footer */}
          <div className="pt-4 border-t border-neutral-200 space-y-2 text-xs">
            <div className="flex justify-between text-neutral-600">
              <span>Turf Slots Subtotal ({selectedSlots.length} hrs{isRecurring ? ` × ${recurringWeeks} wks` : ''}):</span>
              <span className="font-bold font-mono">₹{subtotal * weeksMultiplier}</span>
            </div>
            {addonsTotal > 0 && (
              <div className="flex justify-between text-neutral-600">
                <span>Equipment Add-ons:</span>
                <span className="font-bold font-mono">₹{addonsTotal * weeksMultiplier}</span>
              </div>
            )}
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Discount / Promo:</span>
                <span className="font-mono">-₹{discountAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-extrabold text-neutral-950 pt-2 border-t border-neutral-200">
              <span>Total Payable Amount:</span>
              <span className="font-mono text-emerald-600 text-xl font-black">₹{finalTotal}</span>
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-heading font-black text-base rounded-2xl shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 transform active:scale-98"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Securing Slot...</span>
              </div>
            ) : (
              <>
                <span>Confirm & Reserve Slot (₹{finalTotal})</span>
                <ChevronRight className="w-5 h-5 stroke-[3]" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
