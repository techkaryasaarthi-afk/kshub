'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronUp,
  X,
  Send,
  Mic,
  Globe,
  BookOpen,
  FileText,
  BadgeCheck,
  Upload,
} from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

const GREETING =
  "Hey! 👋 I'm Saarthi 2.0, your AI assistant. I can help you find research papers, codebases, theses, pricing, licensing, and more. Type or tap the mic to speak. What can I help you with today?";

const QUICK_ACTIONS = [
  {
    icon: BookOpen,
    title: 'Browse Library',
    desc: 'Explore research papers, theses & codebases...',
    prompt: 'Browse the KS Hub library',
  },
  {
    icon: FileText,
    title: 'Request Resource',
    desc: 'Submit a custom thesis or template request...',
    prompt: 'I want to request a resource',
  },
  {
    icon: BadgeCheck,
    title: 'Pricing & Licenses',
    desc: 'Review FREE vs. commercial license models...',
    prompt: 'How do pricing and licensing work?',
  },
  {
    icon: Upload,
    title: 'Creator Publishing',
    desc: 'Publish resources & earn 90% payout...',
    prompt: 'How do I publish and earn 90% payout?',
  },
];

const PROMPT_CHIPS = ['What is KS Hub?', 'Free research papers', 'How licensing works'];

function getBotReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('what is ks hub') || q.includes('what is kshub')) {
    return 'KS Hub is a digital resource library by Karya Saarthi — a global marketplace for research papers, academic theses, open-source codebases, templates, and business plans, with KYC-verified creators and escrow-protected downloads.';
  }
  if (q.includes('free')) {
    return 'You can browse the Free tier in the library — filter by the FREE license tag on any resource card. Try the "Free research papers" collection in Research Papers and Academic categories.';
  }
  if (q.includes('licens') || q.includes('pricing') || q.includes('price')) {
    return 'KS Hub resources use two license models: FREE (community/personal use) and commercial licenses shown as a price range (e.g. ₹2,499 – ₹3,749). Every paid download is escrow-protected and includes a verified license tag.';
  }
  if (q.includes('request') || q.includes('custom') || q.includes('thesis')) {
    return 'Tap "Request Resource" to submit a custom thesis, template, or codebase request. Our Saarthi Express team confirms scope and delivery within hours.';
  }
  if (q.includes('publish') || q.includes('payout') || q.includes('earn') || q.includes('creator')) {
    return 'Creators can publish resources from the Creator Studio and earn a 90% revenue share per verified sale, with KYC verification and escrow payouts.';
  }
  if (q.includes('browse') || q.includes('library') || q.includes('paper') || q.includes('codebase')) {
    return 'Open Browse Library to explore Research Papers, Tech & Coding, Business, Academic, and Design categories — each with verified authors, file badges (PDF/ZIP), and download counts.';
  }
  return "Thanks! I'm the KS Hub Library AI. I can help with browsing the library, free resources, pricing & licenses, requesting a resource, or creator publishing. Which would you like to explore?";
}

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'bot', text: GREETING }]);
  const [input, setInput] = useState('');
  const [lang, setLang] = useState('195 Countries (English)');
  const [listening, setListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 200);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, isChatOpen]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: getBotReply(trimmed) }]);
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const toggleMic = () => {
    const SR =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      inputRef.current?.focus();
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const rec = new SR();
    rec.lang = lang.includes('English') ? 'en-US' : 'en-US';
    rec.interimResults = false;
    rec.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => (prev ? prev + ' ' + transcript : transcript));
      inputRef.current?.focus();
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
  };

  return (
    <>
      {/* ============================================================ */}
      {/* 1. Floating Right Stack: Scroll-to-Top & AI Assistant Toggle  */}
      {/* ============================================================ */}
      <aside aria-label="Support and Quick Contact" className="contents">
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-1.5">
          <button
            onClick={scrollToTop}
            className={`w-12 h-12 rounded-full flex items-center justify-center bg-white border border-[#E2E8F0] text-[#0F172A] dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
              showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
            title="Back to Top"
            aria-label="Scroll to top of page"
          >
            <ChevronUp size={22} className="stroke-[2.5]" />
          </button>

          {/* Top status pill */}
          <div className="bg-white/90 dark:bg-slate-900 text-slate-700 dark:text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full shadow-sm border border-slate-200/80 dark:border-slate-700 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
            <span>Saarthi 2.0 • AI Project Advisor</span>
          </div>

          {/* Main launcher */}
          <button
            onClick={() => setIsChatOpen(prev => !prev)}
            className="group flex items-center gap-3 rounded-2xl bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-teal-500/40 dark:border-teal-500/40 px-3.5 py-2.5 text-left shadow-xl transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
            title="Saarthi 2.0 AI Project Advisor"
            aria-label={isChatOpen ? 'Close AI assistant' : 'Open AI assistant'}
          >
            <span className="relative h-10 w-10 rounded-full bg-gradient-to-br from-teal-500 via-emerald-600 to-slate-900 p-0.5 flex items-center justify-center shrink-0 ring-2 ring-teal-400/50">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" strokeOpacity="0.5" />
                <path d="M12 3v1M12 20v1M3 12h1M20 12h1" strokeOpacity="0.7" />
                <path d="M15.5 8.2c-1.2-1-2.6-1.4-3.9-1-2 .6-2.4 2.6-.7 3.4 1.3.6 3 .6 3.9 1.7 1 1.2.2 3.1-1.7 3.4-1.4.2-2.8-.2-3.9-1" />
              </svg>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[8px] font-extrabold px-1 rounded-full leading-tight">
                2.0
              </span>
            </span>

            <span className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1">
                Ask Saarthi 2.0 <span aria-hidden="true">✨</span>
              </span>
              <span className="text-[11px] font-medium text-teal-700 dark:text-teal-300 leading-tight">AI Project Advisor</span>
            </span>
          </button>
        </div>
      </aside>

      {/* ============================================================ */}
      {/* 3. Saarthi 2.0 AI Assistant Widget                            */}
      {/* ============================================================ */}
      {isChatOpen && (
        <div className="fixed bottom-28 right-5 z-50 w-[calc(100vw-3rem)] max-w-sm sm:w-96 bg-white dark:bg-[#07172C] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200 flex flex-col max-h-[80vh]">
          {/* Header */}
          <div className="p-4 pb-3 flex items-center justify-between text-white shrink-0" style={{ background: '#0D9488' }}>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative h-10 w-10 rounded-full bg-gradient-to-br from-teal-400 via-emerald-500 to-teal-600 p-0.5 flex items-center justify-center shrink-0 ring-2 ring-white/20">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" strokeOpacity="0.5" />
                  <path d="M12 3v1M12 20v1M3 12h1M20 12h1" strokeOpacity="0.7" />
                  <path d="M15.5 8.2c-1.2-1-2.6-1.4-3.9-1-2 .6-2.4 2.6-.7 3.4 1.3 .6 3 .6 3.9 1.7 1 1.2 .2 3.1-1.7 3.4-1.4 .2-2.8-.2-3.9-1" />
                </svg>
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[8px] font-extrabold px-1 rounded-full leading-tight">
                  2.0
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white truncate">Saarthi 2.0</h3>
                  <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#0E9E83] text-white shrink-0">
                    Library AI
                  </span>
                </div>
                <p className="text-[11px] text-teal-300 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block"></span>
                  Online • Voice Enabled
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setIsChatOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Close assistant"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Body */}
          <div ref={bodyRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Greeting + messages */}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed rounded-2xl shadow-sm ${
                    m.role === 'user'
                      ? 'bg-[#0E9E83] text-white rounded-br-md'
                      : 'bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-gray-200 rounded-bl-md border border-gray-100 dark:border-white/10'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick Explorations (2x2) — only show on initial greeting */}
            {messages.length === 1 && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {QUICK_ACTIONS.map(a => (
                  <button
                    key={a.title}
                    onClick={() => sendMessage(a.prompt)}
                    className="p-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-[#0E9E83] dark:hover:border-[#00E5FF] hover:shadow-sm transition-all text-left group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#0E9E83]/10 text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                      <a.icon size={16} />
                    </div>
                    <p className="text-[11px] font-bold text-gray-900 dark:text-white leading-tight">{a.title}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2 leading-snug">{a.desc}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Suggested prompt chips */}
          <div className="px-4 pb-2 shrink-0">
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {PROMPT_CHIPS.map(chip => (
                <button
                  key={chip}
                  onClick={() => sendMessage(chip)}
                  className="whitespace-nowrap text-[11px] font-semibold text-[#0B2545] dark:text-[#00E5FF] bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-3 py-1.5 rounded-full hover:border-[#0E9E83] dark:hover:border-[#00E5FF] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Voice / Language / Input Bar */}
          <div className="p-3 pt-2 border-t border-gray-100 dark:border-white/10 shrink-0 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                <Mic size={11} className="text-[#0E9E83]" /> Voice Dictation:
              </span>
              <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400">
                <Globe size={11} className="text-[#0E9E83]" />
                <select
                  value={lang}
                  onChange={e => setLang(e.target.value)}
                  className="bg-transparent outline-none cursor-pointer font-semibold text-gray-600 dark:text-gray-300 max-w-[160px]"
                  aria-label="Language and region"
                >
                  <option>195 Countries (English)</option>
                  <option>195 Countries (हिन्दी)</option>
                  <option>195 Countries (Español)</option>
                  <option>195 Countries (Français)</option>
                  <option>195 Countries (Deutsch)</option>
                  <option>195 Countries (العربية)</option>
                </select>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-1.5 px-3 py-2 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 focus-within:border-[#0E9E83] transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Type a message or tap mic..."
                  className="flex-1 min-w-0 bg-transparent outline-none text-xs text-gray-900 dark:text-white placeholder:text-gray-400"
                  aria-label="Message"
                />
                <button
                  type="button"
                  onClick={toggleMic}
                  className={`shrink-0 ${listening ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-[#0E9E83]'} transition-colors`}
                  aria-label="Voice dictation"
                >
                  <Mic size={16} />
                </button>
              </div>
              <button
                type="submit"
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md transition-transform hover:-translate-y-0.5"
                style={{ background: '#0E9E83' }}
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>

            <p className="text-[9px] text-center text-gray-400 leading-snug">
              Saarthi 2.0 retrieves context from verified KS Hub library documentation.
            </p>
          </div>
        </div>
      )}
    </>
  );
}