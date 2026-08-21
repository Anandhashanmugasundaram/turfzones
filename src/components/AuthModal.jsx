import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTurf } from '../context/TurfContext';
import { X, Shield, User, Sparkles, Lock, Mail, Phone, ArrowRight } from 'lucide-react';

export const AuthModal = () => {
  const { authModalOpen, authModalMode, closeAuthModal, login, register, quickSwitch } = useAuth();
  const { showToast } = useTurf();

  const [mode, setMode] = useState(authModalMode || 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    if (mode === 'login') {
      const res = await login(email, password);
      if (res.success) {
        showToast(`Welcome back, ${res.user.name}!`, 'success');
      } else {
        setError(res.error);
      }
    } else {
      const res = await register({ name, email, phone, password });
      if (res.success) {
        showToast(`Account created! Welcome to TURFZONE, ${res.user.name}`, 'success');
      } else {
        setError(res.error);
      }
    }
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Header */}
        <div className="bg-neutral-900 text-white p-6 relative border-b border-neutral-800">
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-xl hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-neutral-950 font-black text-lg mb-3">
            TZ
          </div>

          <h2 className="font-heading font-black text-xl text-white">
            {mode === 'login' ? 'Sign in to TURFZONE' : 'Create Player Account'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Access your bookings, repeat matches, and loyalty discounts
          </p>
        </div>

        {/* Demo Fast Logins */}
        <div className="bg-neutral-50 px-6 py-3 border-b border-neutral-200">
          <div className="text-[10px] font-extrabold uppercase text-neutral-500 tracking-wider mb-2">
            1-Click Demo Personas (No typing required)
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => quickSwitch('admin')}
              className="flex items-center justify-center gap-1.5 py-1.5 px-2.5 bg-neutral-900 hover:bg-neutral-800 text-amber-300 rounded-lg text-xs font-bold border border-amber-400/30 transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin Demo</span>
            </button>
            <button
              type="button"
              onClick={() => quickSwitch('user')}
              className="flex items-center justify-center gap-1.5 py-1.5 px-2.5 bg-white hover:bg-neutral-100 text-neutral-900 rounded-lg text-xs font-bold border border-neutral-300 shadow-sm transition-colors"
            >
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span>Player Demo</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Sharma"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@example.com"
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1">Password *</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </>
            )}
          </button>

          <div className="pt-2 text-center text-xs text-neutral-600">
            {mode === 'login' ? (
              <span>
                Don't have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-emerald-600 font-bold hover:underline"
                >
                  Register here
                </button>
              </span>
            ) : (
              <span>
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-emerald-600 font-bold hover:underline"
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
