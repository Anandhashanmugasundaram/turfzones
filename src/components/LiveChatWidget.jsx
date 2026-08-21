import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Phone, HelpCircle } from 'lucide-react';

export const LiveChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hey champion! 👋 Welcome to TURFZONE Arena. Looking to book a slot or host a tournament?',
    },
  ]);
  const [inputVal, setInputVal] = useState('');

  const quickQuestions = [
    'Are football studs allowed?',
    'What are peak hour timings?',
    'Do you provide cricket bowling machine?',
    'How do I cancel my booking?',
  ];

  const handleSend = (text) => {
    const query = text || inputVal;
    if (!query.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');

    setTimeout(() => {
      let reply = "Our ground manager is available at +91 98765 43210 for immediate phone assistance! You can also book slots live 24/7 on the 'Book Turf' tab.";
      const q = query.toLowerCase();
      if (q.includes('stud') || q.includes('shoe')) {
        reply = 'Only rubber-molded studs or flat turf sneakers are allowed. Metal spikes are strictly prohibited to preserve the FIFA 50mm artificial grass.';
      } else if (q.includes('peak') || q.includes('time')) {
        reply = 'Peak hours are 6:00 PM to 11:00 PM every evening with high-lux 800 Lux floodlights active (₹1,620/hr). Regular morning/afternoon slots are ₹1,200/hr.';
      } else if (q.includes('bowling') || q.includes('cricket')) {
        reply = 'Yes! We have an automated RoboArm cricket bowling machine capable of speeds up to 140 km/h with swing & spin adjustments.';
      } else if (q.includes('cancel')) {
        reply = 'You can cancel any booking up to 4 hours before the match time from your "My Bookings" page for a 100% refund!';
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: reply },
      ]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden flex flex-col h-[450px] animate-scale-up">
          {/* Header */}
          <div className="bg-neutral-900 text-white p-4 flex items-center justify-between border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-neutral-950 font-black text-xs">
                TZ
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-sm text-white">TurfZone Ground Desk</h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Live Support Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-neutral-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-neutral-50/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-none shadow-sm'
                      : 'bg-white text-neutral-800 border border-neutral-200 rounded-bl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick chips */}
          <div className="p-2 bg-white border-t border-neutral-100 flex gap-1.5 overflow-x-auto text-[10px]">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-2.5 py-1 bg-neutral-100 hover:bg-emerald-50 hover:text-emerald-800 text-neutral-600 rounded-full font-semibold transition-colors border border-neutral-200"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-neutral-200 flex gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask anything about the turf..."
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white p-3.5 rounded-full shadow-2xl border border-neutral-700 group transition-all transform hover:scale-105"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-500 absolute -top-0.5 -right-0.5"></span>
          </div>
          <span className="text-xs font-bold pr-1 hidden sm:inline">Ground Help Desk</span>
        </button>
      )}
    </div>
  );
};
