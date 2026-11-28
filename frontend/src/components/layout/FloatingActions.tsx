'use client';

import React, { useState, useEffect } from 'react';
import { ChevronUp, MessageSquare, X, Send, Phone, Mail, CheckCircle2, Sparkles } from 'lucide-react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgText, setMsgText] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setMsgText('');
      setIsChatOpen(false);
    }, 2500);
  };

  return (
    <>
      {/* ============================================================ */}
      {/* 1. Floating WhatsApp Button (Bottom Left)                     */}
      {/* ============================================================ */}
      <aside aria-label="Support and Quick Contact" className="contents">
        <a
          href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20need%20assistance%20with%20a%20project"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 left-6 z-40 w-13 h-13 rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 group focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
          style={{ background: '#25D366' }}
          title="Chat on WhatsApp (+91 85950 25753)"
          aria-label="Chat on WhatsApp"
        >
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>

        {/* ============================================================ */}
        {/* 2. Floating Right Stack: Scroll-to-Top & Support Message     */}
        {/* ============================================================ */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
              showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
            style={{ background: '#0B2545' }}
            title="Back to Top"
            aria-label="Scroll to top of page"
          >
            <ChevronUp size={22} className="stroke-[2.5]" />
          </button>

          {/* Floating Message / Chat Support Button */}
          <button
            onClick={() => setIsChatOpen(prev => !prev)}
            className="w-13 h-13 rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#0E9E83]/30"
            style={{ background: '#0B2545' }}
            title="Chat & Support"
            aria-label="Open support chat"
          >
            {isChatOpen ? <X size={22} /> : <MessageSquare size={22} className="fill-white" />}
          </button>
        </div>
      </aside>

      {/* ============================================================ */}
      {/* 3. Interactive Support Chat Drawer Popup                      */}
      {/* ============================================================ */}
      {isChatOpen && (
        <div className="fixed bottom-22 right-6 z-50 w-84 sm:w-92 bg-white dark:bg-[#07172C] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="p-4 pb-3 flex items-center justify-between text-white" style={{ background: '#0B2545' }}>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0E9E83] flex items-center justify-center font-bold text-white shadow-sm">
                <MessageSquare size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>Karya Saarthi Help</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </h3>
                <p className="text-[11px] text-teal-300">Fast assistance &amp; custom quotes</p>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Quick Action Channels */}
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20need%20assistance%20with%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-transform hover:-translate-y-0.5"
                style={{ background: '#25D366' }}
              >
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+918595025753"
                className="p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-800 dark:text-gray-200 hover:border-[#0E9E83] transition-colors"
              >
                <Phone size={13} className="text-[#0E9E83]" />
                <span>Call Us</span>
              </a>
            </div>

            {/* Quick Message Form */}
            {sentSuccess ? (
              <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-center space-y-1 text-[#0E9E83]">
                <CheckCircle2 size={24} className="mx-auto" />
                <p className="text-xs font-bold">Message Delivered!</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Our support engineers will reply shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-2 pt-1">
                <input
                  type="text"
                  placeholder="Your Name (optional)"
                  value={msgName}
                  onChange={e => setMsgName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white outline-none focus:border-[#0E9E83]"
                />
                <input
                  type="email"
                  placeholder="Your Email or Phone"
                  value={msgEmail}
                  onChange={e => setMsgEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white outline-none focus:border-[#0E9E83]"
                  required
                />
                <textarea
                  placeholder="How can we help with your project?"
                  rows={2}
                  value={msgText}
                  onChange={e => setMsgText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white outline-none focus:border-[#0E9E83] resize-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full font-bold text-xs text-white shadow-md flex items-center justify-center gap-1.5 transition-transform hover:-translate-y-0.5"
                  style={{ background: '#0E9E83' }}
                >
                  <Send size={13} />
                  <span>Send Message</span>
                </button>
              </form>
            )}

            <div className="pt-2 text-center text-[10px] text-gray-400 border-t border-gray-100 dark:border-white/10">
              Direct email: <a href="mailto:support@karyasaarthi.com" className="text-[#0E9E83] font-semibold hover:underline">support@karyasaarthi.com</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
