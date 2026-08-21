import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

const TurfContext = createContext(null);

export const TurfProvider = ({ children }) => {
  const [turf, setTurf] = useState(null);
  const [sportType, setSportType] = useState('cricket'); // 'cricket' | 'football'
  const [notifications, setNotifications] = useState([]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoadingTurf, setIsLoadingTurf] = useState(true);

  const showToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchTurfDetails = useCallback(async () => {
    try {
      const res = await api.get('/turf');
      if (res.data?.turf) {
        setTurf(res.data.turf);
      }
    } catch (err) {
      console.error('Failed to fetch turf details:', err);
    } finally {
      setIsLoadingTurf(false);
    }
  }, []);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await api.get('/notifications');
      if (res.data?.notifications) {
        setNotifications(res.data.notifications);
      }
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    }
  }, []);

  useEffect(() => {
    fetchTurfDetails();
    fetchNotifications();
  }, [fetchTurfDetails, fetchNotifications]);

  const markNotificationRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      await api.post('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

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
        refreshNotifications: fetchNotifications,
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

export const useTurf = () => useContext(TurfContext);
