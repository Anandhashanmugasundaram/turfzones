import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TurfProvider } from './context/TurfContext';
import { BookingProvider } from './context/BookingContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { CheckoutModal } from './components/CheckoutModal';
import { BookingConfirmationModal } from './components/BookingConfirmationModal';
import { WaitlistModal } from './components/WaitlistModal';
import { AuthModal } from './components/AuthModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { LiveChatWidget } from './components/LiveChatWidget';

import { HomePage } from './pages/HomePage';
import { BookingPage } from './pages/BookingPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Scroll to top upon navigation
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.substring(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <Router>
      <AuthProvider>
        <TurfProvider>
          <BookingProvider>
            <div className="flex flex-col min-h-screen bg-[#FAFAFA] text-neutral-900 font-sans selection:bg-emerald-500 selection:text-white">
              <ScrollToTop />
              <Navbar />

              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/book" element={<BookingPage />} />
                  <Route path="/my-bookings" element={<MyBookingsPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>

              <Footer />

              {/* Global Overlays & Modals */}
              <CheckoutModal />
              <BookingConfirmationModal />
              <WaitlistModal />
              <AuthModal />
              <NotificationsDrawer />
              <LiveChatWidget />
              <Toast />
            </div>
          </BookingProvider>
        </TurfProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
