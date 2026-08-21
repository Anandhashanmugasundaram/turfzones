import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTurf } from '../context/TurfContext';
import {
  Calendar,
  User,
  Shield,
  Bell,
  Menu,
  X,
  Sparkles,
  LogOut,
  MapPin,
  Clock,
  Flame,
  ChevronDown
} from 'lucide-react';

export const Navbar = () => {
  const { user, isAdmin, logout, openAuthModal, quickSwitch } = useAuth();
  const { sportType, setSportType, unreadCount, setIsNotifOpen, turf } = useTurf();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoDropdownOpen, setDemoDropdownOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Book Turf', path: '/book' },
    { name: 'Amenities', path: '/#amenities' },
    { name: 'Gallery', path: '/#gallery' },
    { name: 'Reviews', path: '/#reviews' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
      {/* Top micro bar for venue status */}
      <div className="bg-neutral-900 text-neutral-300 text-xs py-1.5 px-4 hidden sm:flex justify-between items-center border-b border-neutral-800">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            OPEN TODAY: 06:00 AM - 12:00 AM
          </span>
          <span className="text-neutral-500">|</span>
          <span className="flex items-center gap-1 text-neutral-400">
            <MapPin className="w-3.5 h-3.5 text-emerald-500" />
            Outer Ring Road, Bengaluru
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
              className="flex items-center gap-1 text-xs bg-neutral-800 hover:bg-neutral-700 text-emerald-300 px-2.5 py-0.5 rounded-full border border-neutral-700 font-medium transition-colors"
            >
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>Quick Role Switcher</span>
              <ChevronDown className="w-3 h-3 ml-0.5" />
            </button>

            {demoDropdownOpen && (
              <div className="absolute right-0 mt-1 w-56 bg-neutral-900 border border-neutral-700 rounded-xl shadow-2xl p-2 z-50 text-xs">
                <div className="text-neutral-400 font-semibold px-2 py-1 uppercase text-[10px] tracking-wider">
                  Test Personas (Instant Login)
                </div>
                <button
                  onClick={() => {
                    quickSwitch('admin');
                    setDemoDropdownOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-2 hover:bg-neutral-800 rounded-lg flex items-center justify-between text-white font-medium"
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-amber-400" />
                    Admin / Manager
                  </span>
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded">
                    Full Access
                  </span>
                </button>
                <button
                  onClick={() => {
                    quickSwitch('user');
                    setDemoDropdownOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-2 hover:bg-neutral-800 rounded-lg flex items-center justify-between text-white font-medium"
                >
                  <span className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-emerald-400" />
                    Player (Rahul)
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-1.5 py-0.5 rounded">
                    Customer
                  </span>
                </button>
              </div>
            )}
          </div>
          <span className="text-neutral-400">
            Call: <span className="text-white font-semibold">+91 98765 43210</span>
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-neutral-900 flex items-center justify-center border-2 border-emerald-500 shadow-md group-hover:scale-105 transition-transform duration-200">
              <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center text-neutral-950 font-black text-lg">
                TZ
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-black text-2xl tracking-tight text-neutral-900">
                  TURF<span className="text-emerald-600">ZONE</span>
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Arena
                </span>
              </div>
              <p className="text-[11px] font-medium text-neutral-500 tracking-wide uppercase">
                Cricket & Football Turf
              </p>
            </div>
          </Link>

          {/* Sport Selector Pill in Header */}
          <div className="hidden lg:flex items-center bg-neutral-100 p-1 rounded-full border border-neutral-200">
            <button
              onClick={() => setSportType('cricket')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                sportType === 'cricket'
                  ? 'bg-neutral-900 text-emerald-400 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <span>🏏</span>
              <span>Cricket</span>
            </button>
            <button
              onClick={() => setSportType('football')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                sportType === 'football'
                  ? 'bg-neutral-900 text-emerald-400 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <span>⚽</span>
              <span>Football</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-neutral-700">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors hover:text-emerald-600 ${
                  location.pathname === link.path ? 'text-emerald-600 font-bold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Items (Admin, My Bookings, Auth, Book Now) */}
          <div className="hidden md:flex items-center gap-3">
            {/* Notification Bell */}
            <button
              onClick={() => setIsNotifOpen(true)}
              className="relative p-2.5 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-emerald-500 text-neutral-950 font-bold text-[10px] rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Admin Badge & Link if Admin */}
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-amber-300 hover:bg-neutral-800 px-3 py-2 rounded-xl border border-amber-400/40 transition-colors shadow-sm"
              >
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Admin Panel</span>
              </Link>
            )}

            {/* User Profile or Login */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/my-bookings"
                  className="flex items-center gap-1.5 text-xs font-bold bg-neutral-100 hover:bg-neutral-200 text-neutral-900 px-3.5 py-2 rounded-xl transition-colors border border-neutral-200"
                >
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>My Bookings</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2 text-neutral-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="text-xs font-bold text-neutral-800 hover:text-emerald-600 px-3 py-2 transition-colors"
              >
                Sign In
              </button>
            )}

            {/* Main Book CTA */}
            <Link
              to="/book"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Book Slot</span>
              <span className="text-emerald-200 text-xs font-normal">₹1,200/hr</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsNotifOpen(true)}
              className="relative p-2 text-neutral-700 hover:bg-neutral-100 rounded-lg"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-800 hover:bg-neutral-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 pt-3 pb-6 space-y-4 shadow-xl">
          {/* Sport toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-neutral-100 rounded-xl">
            <button
              onClick={() => {
                setSportType('cricket');
                setMobileMenuOpen(false);
              }}
              className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-2 ${
                sportType === 'cricket' ? 'bg-neutral-900 text-emerald-400 shadow-sm' : 'text-neutral-600'
              }`}
            >
              <span>🏏</span> Cricket Arena
            </button>
            <button
              onClick={() => {
                setSportType('football');
                setMobileMenuOpen(false);
              }}
              className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-2 ${
                sportType === 'football' ? 'bg-neutral-900 text-emerald-400 shadow-sm' : 'text-neutral-600'
              }`}
            >
              <span>⚽</span> Football Arena
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-neutral-800 font-semibold hover:bg-neutral-100 rounded-lg"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-100 space-y-2">
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-neutral-900 text-amber-300 font-bold text-xs rounded-xl"
              >
                <Shield className="w-4 h-4 text-amber-400" />
                Admin Dashboard
              </Link>
            )}

            {user ? (
              <>
                <Link
                  to="/my-bookings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-neutral-100 text-neutral-900 font-bold text-xs rounded-xl"
                >
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  My Bookings ({user.name})
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 text-rose-600 text-xs font-bold text-center"
                >
                  Log Out
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  openAuthModal('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-neutral-100 text-neutral-900 font-bold text-xs rounded-xl"
              >
                Sign In / Register
              </button>
            )}

            <Link
              to="/book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl shadow-md"
            >
              Book Turf Slot (₹1,200/hr)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
