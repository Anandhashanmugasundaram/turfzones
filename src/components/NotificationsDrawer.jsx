import React from 'react';
import { useTurf } from '../context/TurfContext';
import { Link } from 'react-router-dom';
import { X, Bell, CheckCheck, Calendar, Sparkles, ExternalLink } from 'lucide-react';

export const NotificationsDrawer = () => {
  const { notifications, isNotifOpen, setIsNotifOpen, markNotificationRead, markAllNotificationsRead } = useTurf();

  if (!isNotifOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-neutral-950/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slide-left">
        {/* Header */}
        <div className="p-5 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-base">Notifications</h3>
              <p className="text-[11px] text-neutral-400">Match alerts, slot reminders & offers</p>
            </div>
          </div>
          <button
            onClick={() => setIsNotifOpen(false)}
            className="text-neutral-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action bar */}
        <div className="px-5 py-2.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between text-xs">
          <span className="text-neutral-500 font-semibold">{notifications.length} Alerts</span>
          <button
            onClick={markAllNotificationsRead}
            className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all read
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-16 text-neutral-400">
              <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="font-bold text-sm text-neutral-600">No notifications yet</p>
              <p className="text-xs text-neutral-400 mt-1">
                Your match confirmations and offers will appear here.
              </p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markNotificationRead(notif.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  notif.isRead
                    ? 'bg-white border-neutral-200/80 text-neutral-600'
                    : 'bg-emerald-50/50 border-emerald-300 text-neutral-900 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-heading font-bold text-xs text-neutral-900 flex items-center gap-1.5">
                    {!notif.isRead && <span className="w-2 h-2 rounded-full bg-emerald-500"></span>}
                    {notif.title}
                  </span>
                  <span className="text-[10px] text-neutral-400">
                    {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed mb-2">{notif.message}</p>
                {notif.link && (
                  <Link
                    to={notif.link}
                    onClick={() => setIsNotifOpen(false)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <span>View Details</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-50 border-t border-neutral-200">
          <button
            onClick={() => setIsNotifOpen(false)}
            className="w-full py-2.5 bg-neutral-900 text-white text-xs font-bold rounded-xl"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
