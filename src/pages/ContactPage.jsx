import React, { useState } from 'react';
import { useTurf } from '../context/TurfContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactPage = () => {
  const { showToast } = useTurf();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('tournament');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    showToast('Inquiry sent to ground manager! We will contact you shortly.', 'success');
  };

  return (
    <div className="py-12 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="bg-neutral-100 text-neutral-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
            Ground Support & Inquiries
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-neutral-900 tracking-tight">
            GET IN TOUCH WITH TURFZONE
          </h1>
          <p className="text-neutral-500 text-sm">
            Have questions about hosting tournaments, corporate box leagues, or regular academy practice? We’re here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-7 rounded-3xl border border-neutral-200 shadow-sm space-y-6">
              <h3 className="font-heading font-extrabold text-xl text-neutral-900">
                Ground Contact Information
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-neutral-900">Arena Address</strong>
                    <span className="text-neutral-600">
                      Plot 42, Arena Sports Complex, Outer Ring Road, Bengaluru, KA 560103
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-neutral-900">Ground Manager Hotline</strong>
                    <a href="tel:+919876543210" className="text-emerald-700 font-bold hover:underline">
                      +91 98765 43210 (24/7 Available)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-neutral-900">Email Desk</strong>
                    <a href="mailto:play@turfzone.com" className="text-neutral-600 hover:text-neutral-900">
                      play@turfzone.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-neutral-900">Ground Hours</strong>
                    <span className="text-neutral-600">
                      06:00 AM – 12:00 Midnight (Open All 365 Days)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Fast Connect */}
            <div className="bg-neutral-900 text-white p-7 rounded-3xl border border-neutral-800 shadow-sm space-y-3">
              <h4 className="font-heading font-bold text-base text-white">
                Instant WhatsApp Booking Help
              </h4>
              <p className="text-xs text-neutral-400">
                Need to book a slot for today urgently or check live rain status? Send a quick WhatsApp to our front desk.
              </p>
              <a
                href="https://wa.me/919876543210?text=Hi%20TURFZONE,%20I%20would%20like%20to%20inquire%20about%20turf%20slots."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 98765 43210)</span>
              </a>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm">
              <h3 className="font-heading font-black text-2xl text-neutral-900 mb-6">
                Send Ground Message or Tournament Request
              </h3>

              {isSent ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading font-black text-xl text-neutral-900">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-neutral-600 max-w-md mx-auto">
                    Thank you, {name}. Our ground operations lead will call or message you within 30 minutes.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-6 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-neutral-700 block mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aditya Verma"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-neutral-700 block mb-1">Mobile / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 block mb-1">Inquiry Purpose</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 font-medium"
                    >
                      <option value="tournament">Corporate Tournament / Weekend League</option>
                      <option value="coaching">Sports Academy / Regular Weekly Coaching</option>
                      <option value="birthday">Birthday Match / Private Gathering</option>
                      <option value="general">General Ground Questions</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 block mb-1">Message Details</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please specify expected dates, estimated hours, squad size..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500 font-medium"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
