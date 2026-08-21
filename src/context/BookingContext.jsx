import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { useTurf } from './TurfContext';

const BookingContext = createContext(null);

const getTodayDateStr = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const BookingProvider = ({ children }) => {
  const { sportType, showToast } = useTurf();
  const [selectedDate, setSelectedDate] = useState(() => getTodayDateStr(0));
  const [selectedSlots, setSelectedSlots] = useState([]); // [{ slotId, startTime, endTime, price, isPeak }]
  const [slotsData, setSlotsData] = useState({ slots: [], availableCount: 0, bookedCount: 0, totalSlots: 0 });
  const [isLoadingSlots, setIsLoadingSlots] = useState(true);

  // Modals state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [waitlistSlot, setWaitlistSlot] = useState(null);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  const fetchSlots = useCallback(async () => {
    setIsLoadingSlots(true);
    try {
      const res = await api.get(`/bookings/available-slots?date=${selectedDate}&sportType=${sportType}`);
      setSlotsData(res.data);
    } catch (err) {
      console.error('Failed to load slots:', err);
      showToast('Could not load slots for this date', 'error');
    } finally {
      setIsLoadingSlots(false);
    }
  }, [selectedDate, sportType, showToast]);

  useEffect(() => {
    fetchSlots();
    // Clear slots when date or sport changes
    setSelectedSlots([]);
  }, [selectedDate, sportType, fetchSlots]);

  const toggleSlot = (slot) => {
    if (!slot.isAvailable) return;

    setSelectedSlots((prev) => {
      const exists = prev.find((s) => s.slotId === slot.slotId);
      if (exists) {
        return prev.filter((s) => s.slotId !== slot.slotId);
      } else {
        // Add and sort by startTime
        const updated = [...prev, slot].sort((a, b) => a.startTime.localeCompare(b.startTime));
        return updated;
      }
    });
  };

  const clearSlots = () => {
    setSelectedSlots([]);
  };

  // Pricing calculations
  const subtotal = selectedSlots.reduce((acc, slot) => acc + (slot.price || 1200), 0);
  const totalHours = selectedSlots.length;

  const openCheckout = () => {
    if (selectedSlots.length === 0) {
      showToast('Please select at least one available slot to continue', 'error');
      return;
    }
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => setIsCheckoutOpen(false);

  const handleBookingConfirmed = (bookingData) => {
    setIsCheckoutOpen(false);
    setConfirmedBooking(bookingData);
    setIsConfirmationOpen(true);
    setSelectedSlots([]);
    fetchSlots(); // Refresh slot grid instantly
  };

  const closeConfirmation = () => {
    setIsConfirmationOpen(false);
    setConfirmedBooking(null);
  };

  const openWaitlist = (slot) => {
    setWaitlistSlot(slot);
    setIsWaitlistOpen(true);
  };

  const closeWaitlist = () => {
    setIsWaitlistOpen(false);
    setWaitlistSlot(null);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
        selectedSlots,
        toggleSlot,
        clearSlots,
        slotsData,
        isLoadingSlots,
        fetchSlots,
        subtotal,
        totalHours,
        isCheckoutOpen,
        openCheckout,
        closeCheckout,
        confirmedBooking,
        isConfirmationOpen,
        handleBookingConfirmed,
        closeConfirmation,
        waitlistSlot,
        isWaitlistOpen,
        openWaitlist,
        closeWaitlist,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
