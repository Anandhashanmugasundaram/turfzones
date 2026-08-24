// import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
// import api from '../utils/api';
// import { useTurf } from './TurfContext';

// const BookingContext = createContext(null);

// const getTodayDateStr = (offsetDays = 0) => {
//   const d = new Date();
//   d.setDate(d.getDate() + offsetDays);
//   return d.toISOString().split('T')[0];
// };

// export const BookingProvider = ({ children }) => {
//   const { sportType, showToast } = useTurf();
//   const [selectedDate, setSelectedDate] = useState(() => getTodayDateStr(0));
//   const [selectedSlots, setSelectedSlots] = useState([]); // [{ slotId, startTime, endTime, price, isPeak }]
//   const [slotsData, setSlotsData] = useState({ slots: [], availableCount: 0, bookedCount: 0, totalSlots: 0 });
//   const [isLoadingSlots, setIsLoadingSlots] = useState(true);

//   // Modals state
//   const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
//   const [confirmedBooking, setConfirmedBooking] = useState(null);
//   const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
//   const [waitlistSlot, setWaitlistSlot] = useState(null);
//   const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

//   const fetchSlots = useCallback(async () => {
//     setIsLoadingSlots(true);
//     try {
//       const res = await api.get(`/bookings/available-slots?date=${selectedDate}&sportType=${sportType}`);
//       setSlotsData(res.data);
//     } catch (err) {
//       console.error('Failed to load slots:', err);
//       showToast('Could not load slots for this date', 'error');
//     } finally {
//       setIsLoadingSlots(false);
//     }
//   }, [selectedDate, sportType, showToast]);

//   useEffect(() => {
//     fetchSlots();
//     // Clear slots when date or sport changes
//     setSelectedSlots([]);
//   }, [selectedDate, sportType, fetchSlots]);

//   const toggleSlot = (slot) => {
//     if (!slot.isAvailable) return;

//     setSelectedSlots((prev) => {
//       const exists = prev.find((s) => s.slotId === slot.slotId);
//       if (exists) {
//         return prev.filter((s) => s.slotId !== slot.slotId);
//       } else {
//         // Add and sort by startTime
//         const updated = [...prev, slot].sort((a, b) => a.startTime.localeCompare(b.startTime));
//         return updated;
//       }
//     });
//   };

//   const clearSlots = () => {
//     setSelectedSlots([]);
//   };

//   // Pricing calculations
//   const subtotal = selectedSlots.reduce((acc, slot) => acc + (slot.price || 1200), 0);
//   const totalHours = selectedSlots.length;

//   const openCheckout = () => {
//     if (selectedSlots.length === 0) {
//       showToast('Please select at least one available slot to continue', 'error');
//       return;
//     }
//     setIsCheckoutOpen(true);
//   };

//   const closeCheckout = () => setIsCheckoutOpen(false);

//   const handleBookingConfirmed = (bookingData) => {
//     setIsCheckoutOpen(false);
//     setConfirmedBooking(bookingData);
//     setIsConfirmationOpen(true);
//     setSelectedSlots([]);
//     fetchSlots(); // Refresh slot grid instantly
//   };

//   const closeConfirmation = () => {
//     setIsConfirmationOpen(false);
//     setConfirmedBooking(null);
//   };

//   const openWaitlist = (slot) => {
//     setWaitlistSlot(slot);
//     setIsWaitlistOpen(true);
//   };

//   const closeWaitlist = () => {
//     setIsWaitlistOpen(false);
//     setWaitlistSlot(null);
//   };

//   return (
//     <BookingContext.Provider
//       value={{
//         selectedDate,
//         setSelectedDate,
//         selectedSlots,
//         toggleSlot,
//         clearSlots,
//         slotsData,
//         isLoadingSlots,
//         fetchSlots,
//         subtotal,
//         totalHours,
//         isCheckoutOpen,
//         openCheckout,
//         closeCheckout,
//         confirmedBooking,
//         isConfirmationOpen,
//         handleBookingConfirmed,
//         closeConfirmation,
//         waitlistSlot,
//         isWaitlistOpen,
//         openWaitlist,
//         closeWaitlist,
//       }}
//     >
//       {children}
//     </BookingContext.Provider>
//   );
// };

// export const useBooking = () => useContext(BookingContext);


import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

import { useTurf } from './TurfContext';

const BookingContext = createContext(null);

const BOOKINGS_KEY = 'turfzone_bookings';

const getTodayDateStr = (offsetDays = 0) => {
  const d = new Date();

  d.setDate(
    d.getDate() + offsetDays
  );

  return d.toISOString().split('T')[0];
};

// Generate frontend slots
const generateSlots = (
  sportType,
  selectedDate
) => {
  const times = [
    {
      startTime: '06:00',
      endTime: '07:00',
      price: 800,
    },
    {
      startTime: '07:00',
      endTime: '08:00',
      price: 800,
    },
    {
      startTime: '08:00',
      endTime: '09:00',
      price: 1000,
    },
    {
      startTime: '09:00',
      endTime: '10:00',
      price: 1000,
    },
    {
      startTime: '10:00',
      endTime: '11:00',
      price: 1200,
    },
    {
      startTime: '11:00',
      endTime: '12:00',
      price: 1200,
    },
    {
      startTime: '16:00',
      endTime: '17:00',
      price: 1200,
    },
    {
      startTime: '17:00',
      endTime: '18:00',
      price: 1400,
    },
    {
      startTime: '18:00',
      endTime: '19:00',
      price: 1600,
    },
    {
      startTime: '19:00',
      endTime: '20:00',
      price: 1600,
    },
    {
      startTime: '20:00',
      endTime: '21:00',
      price: 1400,
    },
    {
      startTime: '21:00',
      endTime: '22:00',
      price: 1200,
    },
  ];

  const bookings =
    JSON.parse(
      localStorage.getItem(BOOKINGS_KEY)
    ) || [];

  return times.map((slot, index) => {
    const slotId = `${slot.startTime}-${slot.endTime}`;

    const alreadyBooked = bookings.some(
      (booking) =>
        booking.date === selectedDate &&
        booking.slotId === slotId &&
        booking.sportType === sportType &&
        booking.status === 'booked'
    );

    return {
      slotId,
      startTime: slot.startTime,
      endTime: slot.endTime,
      price: slot.price,
      isPeak:
        slot.price >= 1400,
      isAvailable: !alreadyBooked,
      sportType,
    };
  });
};

export const BookingProvider = ({
  children,
}) => {
  const {
    sportType,
    showToast,
  } = useTurf();

  const [selectedDate, setSelectedDate] =
    useState(() =>
      getTodayDateStr(0)
    );

  const [selectedSlots, setSelectedSlots] =
    useState([]);

  const [slotsData, setSlotsData] =
    useState({
      slots: [],
      availableCount: 0,
      bookedCount: 0,
      totalSlots: 0,
    });

  const [isLoadingSlots, setIsLoadingSlots] =
    useState(true);

  // Modals
  const [isCheckoutOpen, setIsCheckoutOpen] =
    useState(false);

  const [confirmedBooking, setConfirmedBooking] =
    useState(null);

  const [
    isConfirmationOpen,
    setIsConfirmationOpen,
  ] = useState(false);

  const [waitlistSlot, setWaitlistSlot] =
    useState(null);

  const [isWaitlistOpen, setIsWaitlistOpen] =
    useState(false);

  // Load slots
  const fetchSlots = useCallback(() => {
    setIsLoadingSlots(true);

    try {
      const slots = generateSlots(
        sportType,
        selectedDate
      );

      const availableCount =
        slots.filter(
          (slot) => slot.isAvailable
        ).length;

      const bookedCount =
        slots.filter(
          (slot) => !slot.isAvailable
        ).length;

      setSlotsData({
        slots,
        availableCount,
        bookedCount,
        totalSlots: slots.length,
      });
    } catch (error) {
      console.error(
        'Failed to generate slots:',
        error
      );

      showToast(
        'Could not load slots',
        'error'
      );
    } finally {
      setIsLoadingSlots(false);
    }
  }, [
    selectedDate,
    sportType,
    showToast,
  ]);

  useEffect(() => {
    fetchSlots();

    setSelectedSlots([]);
  }, [
    selectedDate,
    sportType,
    fetchSlots,
  ]);

  // Select / unselect slot
  const toggleSlot = (slot) => {
    if (!slot.isAvailable) {
      showToast(
        'This slot is already booked',
        'error'
      );

      return;
    }

    setSelectedSlots((prev) => {
      const exists = prev.find(
        (s) =>
          s.slotId === slot.slotId
      );

      if (exists) {
        return prev.filter(
          (s) =>
            s.slotId !== slot.slotId
        );
      }

      const updated = [
        ...prev,
        slot,
      ].sort((a, b) =>
        a.startTime.localeCompare(
          b.startTime
        )
      );

      return updated;
    });
  };

  const clearSlots = () => {
    setSelectedSlots([]);
  };

  // Pricing
  const subtotal =
    selectedSlots.reduce(
      (acc, slot) =>
        acc + (slot.price || 1200),
      0
    );

  const totalHours =
    selectedSlots.length;

  // Open checkout
  const openCheckout = () => {
    if (selectedSlots.length === 0) {
      showToast(
        'Please select at least one available slot to continue',
        'error'
      );

      return;
    }

    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  // Booking confirmed
  const handleBookingConfirmed = (
    bookingData
  ) => {
    try {
      const existingBookings =
        JSON.parse(
          localStorage.getItem(
            BOOKINGS_KEY
          )
        ) || [];

      const newBooking = {
        ...bookingData,

        id:
          bookingData.id ||
          `booking-${Date.now()}`,

        date:
          bookingData.date ||
          selectedDate,

        sportType:
          bookingData.sportType ||
          sportType,

        slotId:
          bookingData.slotId ||
          selectedSlots
            .map(
              (slot) =>
                slot.slotId
            )
            .join(', '),

        status:
          bookingData.status ||
          'booked',

        createdAt:
          new Date().toISOString(),
      };

      const updatedBookings = [
        ...existingBookings,
        newBooking,
      ];

      localStorage.setItem(
        BOOKINGS_KEY,
        JSON.stringify(
          updatedBookings
        )
      );

      setIsCheckoutOpen(false);

      setConfirmedBooking(
        newBooking
      );

      setIsConfirmationOpen(true);

      setSelectedSlots([]);

      // Refresh slots
      fetchSlots();
    } catch (error) {
      console.error(
        'Failed to save booking:',
        error
      );

      showToast(
        'Failed to save booking',
        'error'
      );
    }
  };

  const closeConfirmation = () => {
    setIsConfirmationOpen(false);
    setConfirmedBooking(null);
  };

  // Waitlist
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

export const useBooking = () =>
  useContext(BookingContext);