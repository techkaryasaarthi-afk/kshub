'use client';

import Link from 'next/link';
import { Gift, ShieldCheck, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCountry } from '@/context/CountryContext';

export default function ReferEarnModal() {
  const { isReferModalOpen, setIsReferModalOpen } = useCountry();
  const { isLoggedIn } = useAuth();

  if (!isReferModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-in fade-in duration-150"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsReferModalOpen(false);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="refer-modal-title"
        className="w-full max-w-md overflow-hidden rounded-3xl border border-teal-500/20 bg-white shadow-2xl dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-teal-600 to-emerald-600 p-6 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-amber-200">
              <Gift size={22} />
            </span>
            <div>
              <h2 id="refer-modal-title" className="text-base font-extrabold">Refer &amp; Earn</h2>
              <p className="mt-0.5 text-xs text-teal-50">A reward for sharing useful knowledge</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsReferModalOpen(false)}
            aria-label="Close referral details"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="rounded-2xl border border-teal-500/15 bg-teal-500/5 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" />
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Invite a new member to KS Hub. They receive ₹200 off their first eligible purchase, and you earn ₹500 in wallet credits after their first paid order is delivered and confirmed.
              </p>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Rewards are recorded in your referral wallet and expire after 365 days. Credits are applied oldest-first at checkout.
          </p>
          <Link
            href="/referral"
            onClick={() => setIsReferModalOpen(false)}
            className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-3 text-xs font-extrabold text-slate-950 shadow-sm transition hover:-translate-y-0.5"
          >
            {isLoggedIn ? 'Open my referral wallet' : 'Explore Refer & Earn'}
          </Link>
        </div>
      </section>
    </div>
  );
}
