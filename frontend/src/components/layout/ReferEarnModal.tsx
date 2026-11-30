'use client';

import React, { useState } from 'react';
import { X, Gift, Copy, Check, Users, ShieldCheck, Share2 } from 'lucide-react';
import { useCountry } from '@/context/CountryContext';

export default function ReferEarnModal() {
  const { isReferModalOpen, setIsReferModalOpen } = useCountry();
  const [copied, setCopied] = useState(false);

  if (!isReferModalOpen) return null;

  const referralCode = 'KSHUB500';
  const referralLink = 'https://kshub.in?ref=KSHUB500';

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white dark:bg-[#081E37] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-5 border-b border-gray-100 flex items-center justify-between" style={{ background: '#0D9488' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-black flex items-center justify-center shadow-md font-bold">
              <Gift size={22} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Refer &amp; Earn Program</h3>
              <p className="text-[11px] text-amber-300 font-semibold">Earn Upto ₹500 Per Referral</p>
            </div>
          </div>
          <button
            onClick={() => setIsReferModalOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/20 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 block mb-1">
              Your Referral Code:
            </span>
            <div className="text-2xl font-black font-mono tracking-widest text-[#0B2545] dark:text-white">
              {referralCode}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
              <div className="w-6 h-6 rounded-full bg-[#0E9E83] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                1
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                <strong className="text-gray-900 dark:text-white">Share your link</strong> with students, researchers, or developers.
              </p>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
              <div className="w-6 h-6 rounded-full bg-[#0E9E83] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                2
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                They get an immediate <strong className="text-gray-900 dark:text-white">flat 20% discount</strong> on their first purchase or custom project.
              </p>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
              <div className="w-6 h-6 rounded-full bg-[#D9A62E] text-black flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                3
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                You receive <strong className="text-gray-900 dark:text-white">₹500 instant wallet credit</strong> deposited into your KS Hub balance!
              </p>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className="w-full py-3 rounded-full font-bold text-white text-xs shadow-md flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
            style={{ background: copied ? '#0E9E83' : '#0B2545' }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Referral Link Copied to Clipboard!' : 'Copy Referral Link'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
