// import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
// import api from '../utils/api';

// const TurfContext = createContext(null);

// export const TurfProvider = ({ children }) => {
//   const [turf, setTurf] = useState(null);
//   const [sportType, setSportType] = useState('cricket'); // 'cricket' | 'football'
//   const [notifications, setNotifications] = useState([]);
//   const [isNotifOpen, setIsNotifOpen] = useState(false);
//   const [toasts, setToasts] = useState([]);
//   const [isLoadingTurf, setIsLoadingTurf] = useState(true);

//   const showToast = useCallback((message, type = 'success', duration = 4000) => {
//     const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
//     setToasts((prev) => [...prev, { id, message, type }]);
//     setTimeout(() => {
//       setToasts((prev) => prev.filter((t) => t.id !== id));
//     }, duration);
//   }, []);

//   const removeToast = (id) => {
//     setToasts((prev) => prev.filter((t) => t.id !== id));
//   };

//   const fetchTurfDetails = useCallback(async () => {
//     try {
//       const res = await api.get('/turf');
//       if (res.data?.turf) {
//         setTurf(res.data.turf);
//       }
//     } catch (err) {
//       console.error('Failed to fetch turf details:', err);
//     } finally {
//       setIsLoadingTurf(false);
//     }
//   }, []);

//   const fetchNotifications = useCallback(async () => {
//     try {
//       const res = await api.get('/notifications');
//       if (res.data?.notifications) {
//         setNotifications(res.data.notifications);
//       }
//     } catch (err) {
//       console.error('Failed to fetch notifications:', err);
//     }
//   }, []);

//   useEffect(() => {
//     fetchTurfDetails();
//     fetchNotifications();
//   }, [fetchTurfDetails, fetchNotifications]);

//   const markNotificationRead = async (id) => {
//     try {
//       await api.patch(`/notifications/${id}/read`);
//       setNotifications((prev) =>
//         prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const markAllNotificationsRead = async () => {
//     try {
//       await api.post('/notifications/read-all');
//       setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const unreadCount = notifications.filter((n) => !n.isRead).length;

//   return (
//     <TurfContext.Provider
//       value={{
//         turf,
//         sportType,
//         setSportType,
//         notifications,
//         unreadCount,
//         isNotifOpen,
//         setIsNotifOpen,
//         markNotificationRead,
//         markAllNotificationsRead,
//         refreshTurf: fetchTurfDetails,
//         refreshNotifications: fetchNotifications,
//         toasts,
//         showToast,
//         removeToast,
//         isLoadingTurf,
//       }}
//     >
//       {children}
//     </TurfContext.Provider>
//   );
// };

// export const useTurf = () => useContext(TurfContext);


import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

const TurfContext = createContext(null);

const TURF_KEY = 'turfzone_turf';
const NOTIFICATIONS_KEY = 'turfzone_notifications';

const defaultTurf = {
  id: 'turf-1',
  name: 'TurfZone Arena',
  location: 'Chennai',
  address: 'Chennai, Tamil Nadu',
  description:
    'Premium football and cricket turf for players and teams.',
  phone: '+91 9876543210',
  email: 'hello@turfzone.com',

  sports: ['cricket', 'football'],

  amenities: [
    'Parking',
    'Flood Lights',
    'Changing Room',
    'Drinking Water',
    'Washroom',
  ],

  price: 1200,

  images: [
    'https://images.unsplash.com/photo-1526232761682-d26e03ac148e',
  ],
};

const defaultNotifications = [
  {
    id: 'notification-1',
    title: 'Welcome to TurfZone',
    message:
      'Book your favourite turf slot and enjoy your game!',
    isRead: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'notification-2',
    title: 'New Slots Available',
    message:
      'Fresh turf slots are available for booking.',
    isRead: false,
    createdAt: new Date().toISOString(),
  },
];

export const TurfProvider = ({ children }) => {
  const [turf, setTurf] = useState(null);

  const [sportType, setSportType] =
    useState('cricket');

  const [notifications, setNotifications] =
    useState([]);

  const [isNotifOpen, setIsNotifOpen] =
    useState(false);

  const [toasts, setToasts] = useState([]);

  const [isLoadingTurf, setIsLoadingTurf] =
    useState(true);

  // Load turf and notifications
  useEffect(() => {
    try {
      const storedTurf =
        localStorage.getItem(TURF_KEY);

      const storedNotifications =
        localStorage.getItem(NOTIFICATIONS_KEY);

      if (storedTurf) {
        setTurf(JSON.parse(storedTurf));
      } else {
        localStorage.setItem(
          TURF_KEY,
          JSON.stringify(defaultTurf)
        );

        setTurf(defaultTurf);
      }

      if (storedNotifications) {
        setNotifications(
          JSON.parse(storedNotifications)
        );
      } else {
        localStorage.setItem(
          NOTIFICATIONS_KEY,
          JSON.stringify(defaultNotifications)
        );

        setNotifications(defaultNotifications);
      }
    } catch (error) {
      console.error(
        'Failed to load local turf data:',
        error
      );

      setTurf(defaultTurf);
      setNotifications(defaultNotifications);
    } finally {
      setIsLoadingTurf(false);
    }
  }, []);

  // Toast
  const showToast = useCallback(
    (
      message,
      type = 'success',
      duration = 4000
    ) => {
      const id = `toast-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 4)}`;

      setToasts((prev) => [
        ...prev,
        {
          id,
          message,
          type,
        },
      ]);

      setTimeout(() => {
        setToasts((prev) =>
          prev.filter((t) => t.id !== id)
        );
      }, duration);
    },
    []
  );

  const removeToast = (id) => {
    setToasts((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  // Refresh turf
  const fetchTurfDetails = useCallback(() => {
    const storedTurf =
      localStorage.getItem(TURF_KEY);

    if (storedTurf) {
      setTurf(JSON.parse(storedTurf));
    } else {
      setTurf(defaultTurf);
    }

    setIsLoadingTurf(false);
  }, []);

  // Refresh notifications
  const fetchNotifications = useCallback(() => {
    const storedNotifications =
      localStorage.getItem(NOTIFICATIONS_KEY);

    if (storedNotifications) {
      setNotifications(
        JSON.parse(storedNotifications)
      );
    } else {
      setNotifications(defaultNotifications);
    }
  }, []);

  // Mark one notification as read
  const markNotificationRead = (id) => {
    setNotifications((prev) => {
      const updated = prev.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              isRead: true,
            }
          : notification
      );

      localStorage.setItem(
        NOTIFICATIONS_KEY,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  // Mark all notifications as read
  const markAllNotificationsRead = () => {
    setNotifications((prev) => {
      const updated = prev.map(
        (notification) => ({
          ...notification,
          isRead: true,
        })
      );

      localStorage.setItem(
        NOTIFICATIONS_KEY,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  return (
    <TurfContext.Provider
      value={{
        turf,

        sportType,
        setSportType,

        notifications,
        unreadCount,

        isNotifOpen,
        setIsNotifOpen,

        markNotificationRead,
        markAllNotificationsRead,

        refreshTurf: fetchTurfDetails,
        refreshNotifications:
          fetchNotifications,

        toasts,
        showToast,
        removeToast,

        isLoadingTurf,
      }}
    >
      {children}
    </TurfContext.Provider>
  );
};

export const useTurf = () =>
  useContext(TurfContext);