'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Copy,
  Gift,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { fetchApi } from '@/lib/api';

type ReferralSummary = {
  referralCode: string;
  rewardAmount: number;
  discountAmount: number;
  creditValidityDays: number;
  stats: {
    referralCount: number;
    successfulReferrals: number;
    availableBalance: number;
    totalEarned: number;
    redeemed: number;
    expired: number;
    reserved: number;
  };
  referrals: Array<{
    id: string;
    name: string;
    status: string;
    createdAt: string;
    rewardedAt: string | null;
    credit: { amount: number; expiresAt: string } | null;
  }>;
  credits: Array<{
    id: string;
    amount: number;
    remainingAmount: number;
    redeemedAmount: number;
    reservedAmount: number;
    createdAt: string;
    expiresAt: string;
    isExpired: boolean;
    daysUntilExpiry: number;
    referredUserName: string;
  }>;
  referredBy: { code: string; status: string; discountUsed: boolean } | null;
};

const money = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

function expiryLabel(expiresAt: string, isExpired: boolean, daysUntilExpiry: number) {
  if (isExpired) return 'Expired';
  if (daysUntilExpiry <= 30) return `Expiring soon · ${Math.max(daysUntilExpiry, 0)} days`;
  return `Valid until ${new Date(expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`;
}

export default function ReferralPage() {
  const { isLoggedIn, token } = useAuth();
  const [summary, setSummary] = useState<ReferralSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isLoggedIn || !token) {
      return;
    }

    let active = true;
    fetchApi<ReferralSummary>('/referrals/me')
      .then((result) => {
        if (!result.success || !result.data) {
          throw new Error(result.message || 'Could not load referral wallet');
        }
        if (active) setSummary(result.data);
      })
      .catch((requestError: Error) => {
        if (active) setError(requestError.message || 'Could not load referral wallet');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isLoggedIn, token]);

  const referralLink = useMemo(() => {
    if (!summary || typeof window === 'undefined') return '';
    return `${window.location.origin}/signup?ref=${encodeURIComponent(summary.referralCode)}`;
  }, [summary]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Clipboard access is unavailable. Copy the referral URL from the address field.');
    }
  };

  const shareText = summary
    ? `Join me on KS Hub, India's knowledge and code marketplace. Use my referral link to get ${money(summary.discountAmount)} off your first purchase: ${referralLink}`
    : '';

  return (
    <main className="relative isolate overflow-hidden">
      <HeroOrbitalGrid />
      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-4 py-12 sm:px-8 lg:px-12">
        <section className="relative overflow-hidden rounded-[2rem] border border-teal-500/20 bg-white/80 px-6 py-10 shadow-xl backdrop-blur-xl dark:bg-slate-900/80 sm:px-10 lg:px-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <Gift size={14} /> KS Hub Refer &amp; Earn
              </span>
              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Invite Friends &amp; Earn
                <span className="block bg-gradient-to-r from-teal-600 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
                  {money(summary?.rewardAmount ?? 500)} Cash Rewards
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Your friend gets an instant {money(summary?.discountAmount ?? 200)} discount on their first eligible purchase. After their first paid order is delivered and confirmed, you receive {money(summary?.rewardAmount ?? 500)} in KS Hub Wallet Credits. Credits are valid for 365 days, expire at midnight on the expiry date, and are automatically redeemed First-In, First-Out (FIFO) at checkout.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70"><ShieldCheck size={15} className="text-teal-600 dark:text-teal-400" /> Secure, recorded rewards</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70"><Wallet size={15} className="text-amber-600 dark:text-amber-400" /> FIFO credit redemption</span>
              </div>
            </div>
            <div className="rounded-3xl border border-teal-500/20 bg-gradient-to-br from-teal-500/10 via-white/80 to-amber-500/10 p-6 dark:from-teal-500/10 dark:via-slate-900/80 dark:to-amber-500/10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-700 dark:text-teal-300"><Gift size={21} /></div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Your referral code</p>
                  <p className="font-mono text-lg font-black tracking-wider text-slate-900 dark:text-white">{loading && isLoggedIn ? 'Loading…' : summary?.referralCode ?? 'Sign in to get a code'}</p>
                </div>
              </div>
              {isLoggedIn && summary && (
                <>
                  <div className="mt-4 flex gap-2">
                    <input readOnly value={referralLink} aria-label="Referral link" className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 text-xs text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300" />
                    <button type="button" onClick={copyLink} className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:-translate-y-0.5">
                      {copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-700 hover:border-teal-400/50 hover:text-teal-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-teal-300"><MessageCircle size={14} /> WhatsApp</a>
                    <a href={`mailto:?subject=${encodeURIComponent('Join me on KS Hub')}&body=${encodeURIComponent(shareText)}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-700 hover:border-teal-400/50 hover:text-teal-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-teal-300"><Mail size={14} /> Email</a>
                  </div>
                </>
              )}
              {!isLoggedIn && (
                <Link href="/login?redirect=/referral" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950">
                  Sign in to view your referral link <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles size={17} className="text-amber-500" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Three simple steps</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['01', 'Generate Your Code', 'Get a personal referral code and shareable link from your KS Hub account.'],
              ['02', 'Friend Books / Purchases', 'Your friend joins through your link and gets an instant discount on their first eligible order.'],
              ['03', 'Earn ₹500 Credits', 'Your wallet credit is issued after your friend’s first paid order is delivered and confirmed.'],
            ].map(([step, title, description]) => (
              <article key={step} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-xl hover:shadow-teal-500/10 dark:border-slate-800 dark:bg-slate-900/80">
                <span className="pointer-events-none absolute right-4 top-1 text-6xl font-black text-teal-500/[0.08]">{step}</span>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/25 bg-gradient-to-br from-teal-500/15 to-emerald-500/10 text-sm font-black text-teal-700 dark:text-teal-300">{step}</div>
                <h3 className="relative text-base font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="relative mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {error && <p role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
        {loading && isLoggedIn && <div className="mt-10 h-48 animate-pulse rounded-3xl border border-slate-200 bg-white/60 dark:border-slate-800 dark:bg-slate-900/50" />}

        {isLoggedIn && summary && !loading && (
          <>
            <section className="mt-10">
              <div className="mb-5 flex items-center gap-2">
                <Wallet size={17} className="text-teal-600 dark:text-teal-400" />
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Referral wallet</h2>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Live totals from your credit ledger</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ['Available balance', summary.stats.availableBalance, 'text-teal-700 dark:text-teal-300'],
                  ['Total earned', summary.stats.totalEarned, 'text-slate-900 dark:text-white'],
                  ['Redeemed', summary.stats.redeemed, 'text-emerald-700 dark:text-emerald-300'],
                  ['Expired', summary.stats.expired, 'text-amber-700 dark:text-amber-300'],
                ].map(([label, amount, color]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                    <p className={`mt-2 text-2xl font-black tracking-tight ${color}`}>{money(Number(amount))}</p>
                  </div>
                ))}
              </div>
              {summary.stats.reserved > 0 && <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{money(summary.stats.reserved)} is temporarily reserved for pending checkout.</p>}
            </section>

            <section className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white"><Users size={16} className="text-teal-600 dark:text-teal-400" /> Referral activity <span className="ml-auto text-xs font-semibold text-slate-500">{summary.stats.referralCount} invited</span></h3>
                {summary.referrals.length ? (
                  <div className="space-y-3">
                    {summary.referrals.map((referral) => (
                      <div key={referral.id} className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 first:border-0 first:pt-0 dark:border-slate-800">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{referral.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">Joined {new Date(referral.createdAt).toLocaleDateString('en-IN')}</p>
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${referral.status === 'REWARDED' ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'}`}>
                          {referral.status === 'REWARDED' ? 'Rewarded' : 'In progress'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-sm text-slate-500 dark:text-slate-400">Your referral activity will appear here after someone joins with your link.</p>}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white"><Gift size={16} className="text-amber-500" /> FIFO credits ledger</h3>
                {summary.credits.length ? (
                  <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                    {summary.credits.map((credit) => {
                      const expiringSoon = !credit.isExpired && credit.daysUntilExpiry <= 30;
                      return (
                        <div key={credit.id} className="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-bold text-slate-900 dark:text-white">{money(credit.amount)}</span>
                            <span className={`text-[10px] font-semibold ${credit.isExpired ? 'text-rose-600 dark:text-rose-300' : expiringSoon ? 'text-amber-700 dark:text-amber-300' : 'text-teal-700 dark:text-teal-300'}`}>
                              {expiryLabel(credit.expiresAt, credit.isExpired, credit.daysUntilExpiry)}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                            From {credit.referredUserName} · {money(credit.remainingAmount)} remaining
                            {credit.redeemedAmount > 0 ? ` · ${money(credit.redeemedAmount)} redeemed` : ''}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : <p className="text-sm text-slate-500 dark:text-slate-400">Earned referral credits will appear here with their exact expiry dates.</p>}
              </div>
            </section>
          </>
        )}

        <section className="mt-10 rounded-2xl border border-teal-500/20 bg-gradient-to-r from-teal-500/10 via-white/80 to-amber-500/10 p-6 dark:via-slate-900/70">
          <h2 className="font-bold text-slate-900 dark:text-white">Program rules</h2>
          <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:grid-cols-2">
            <li>• The referred friend must create a new account using your personal link.</li>
            <li>• The {money(summary?.discountAmount ?? 200)} discount applies once to their first eligible purchase.</li>
            <li>• Your {money(summary?.rewardAmount ?? 500)} reward is issued after that paid order is delivered and confirmed.</li>
            <li>• Credits are valid for 365 days, expire at midnight on the expiry date, and checkout redeems the oldest eligible credit first (FIFO).</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
