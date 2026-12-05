'use client';

// KS Hub Production Sync: Unified Orbital Grid, Footer & Legal Pages Backdrop

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  Globe,
  ChevronDown,
  ShieldCheck,
  Zap,
  Lock,
  FileCheck2,
  Copy,
  Check,
  Activity,
} from 'lucide-react';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import NewsletterForm from './NewsletterForm';
import { fetchApi } from '@/lib/api';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

const linkClass =
  "relative inline-flex w-full items-center justify-between gap-2 py-0.5 pr-5 text-sm text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-teal-600 hover:drop-shadow-[0_0_8px_rgba(20,184,166,0.25)] dark:text-slate-400 dark:hover:text-teal-300 before:absolute before:-bottom-0.5 before:left-0 before:h-px before:w-0 before:bg-gradient-to-r before:from-teal-400 before:via-emerald-400 before:to-amber-400 before:transition-all before:duration-300 hover:before:w-full after:absolute after:right-0 after:translate-x-[-4px] after:opacity-0 after:content-['→'] after:transition-all after:duration-200 hover:after:translate-x-0 hover:after:opacity-100";
const pillBase = 'text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded-full whitespace-nowrap';

export default function Footer() {
  const { selectedCountry, setIsCountryModalOpen } = useCountry();
  const { t } = useLanguage();
  const [copied, setCopied] = React.useState(false);
  const [apiHealth, setApiHealth] = React.useState<'checking' | 'operational' | 'unavailable'>('checking');

  React.useEffect(() => {
    let active = true;
    fetchApi('/health').then((response) => {
      if (active) setApiHealth(response.success ? 'operational' : 'unavailable');
    }).catch(() => {
      if (active) setApiHealth('unavailable');
    });
    return () => { active = false; };
  }, []);

  const trackFooterNav = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('ks_nav_source', 'footer');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('support@karyasaarthi.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  return (
    <footer className="relative isolate w-full overflow-hidden border-t border-slate-200 bg-white/95 text-slate-700 dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-300">
      <HeroOrbitalGrid className="opacity-30" />
      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-4 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-12">

        {/* ============================================================ */}
        {/* 0. Newsletter Banner Card                                    */}
        {/* ============================================================ */}
        <div className="newsletter-shimmer relative overflow-hidden mb-10 bg-gradient-to-r from-teal-50/90 via-emerald-50/60 to-teal-50/90 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-teal-950/40 border border-teal-200/70 dark:border-slate-700/60 rounded-2xl p-8 shadow-xl">
          {/* Ambient glows */}
          <div className="pointer-events-none absolute -top-16 -left-10 w-64 h-64 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl" />
          <span className="pointer-events-none absolute left-[18%] top-8 h-1.5 w-1.5 rounded-full bg-teal-400/70 animate-float-gentle" />
          <span className="pointer-events-none absolute right-[22%] bottom-7 h-2 w-2 rounded-full bg-amber-400/70 animate-float-gentle" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center lg:text-left max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30 px-3 py-0.5 rounded-full mb-1">
                <Zap size={12} className="fill-current" />
                <span>VIP Knowledge Briefing</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Subscribe to our Knowledge Newsletter
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Receive curated academic research preprints, verified source code drops, and exclusive 20% discount offers directly in your inbox.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              <NewsletterForm />
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                No spam. Unsubscribe anytime • Join 10,000+ researchers &amp; devs
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/75 px-5 py-4 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200" aria-live="polite">
            <span className={`h-2.5 w-2.5 rounded-full ${apiHealth === 'operational' ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.75)]' : apiHealth === 'checking' ? 'bg-amber-500 animate-pulse' : 'bg-slate-400'}`} />
            <span className={apiHealth === 'operational' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}>
              {apiHealth === 'operational' ? 'All Systems Operational' : apiHealth === 'checking' ? 'Checking system status…' : 'Service status check unavailable'}
            </span>
            <Activity size={15} className={apiHealth === 'operational' ? 'text-emerald-500' : apiHealth === 'checking' ? 'text-amber-500' : 'text-slate-400'} />
            {apiHealth === 'operational' && <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:inline">Live API health check passed</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {['195+ Countries', 'Escrow Protected', '90% Creator Payout'].map((trust) => (
              <span key={trust} className="rounded-full border border-teal-500/15 bg-white px-3 py-1.5 text-[10px] font-bold text-teal-800 dark:border-teal-500/20 dark:bg-slate-800 dark:text-teal-200">{trust}</span>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 1. Main 4-Column Navigation Grid                            */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-12">

          {/* Brand Column (Span 4) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" onClick={trackFooterNav} className="inline-flex items-center gap-2.5 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-teal-500/40 bg-white shadow-md shrink-0 transition-transform group-hover:scale-105">
                <Image
                  src="/images/ks-hub-logo.jpg"
                  alt="KS Hub Official Logo"
                  fill
                  className="object-cover"
                  sizes="44px"
                  priority
                />
              </div>
              <div className="flex flex-col leading-tight">
                <div className="flex items-baseline">
                  <span className="text-slate-900 dark:text-white font-black text-2xl tracking-tight">KS</span>
                  <span className="text-amber-500 dark:text-amber-400 font-black text-2xl tracking-tight ml-1">Hub</span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold tracking-wide">
                  A product by Karya Saarthi
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {t(
                'footer.description',
                'KS Hub is an international digital marketplace project created and maintained by Karya Saarthi. Discover, purchase, sell, and execute verified academic theses, software repositories, and research papers.'
              )}
            </p>

            {/* Support pill */}
            <div className="flex items-center gap-2 max-w-max rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 pl-3.5 pr-1.5 py-1.5 hover:border-teal-400/50 transition-colors group">
              <Mail size={14} className="text-teal-600 dark:text-teal-400 shrink-0" />
              <a
                href="mailto:support@karyasaarthi.com"
                className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors"
              >
                support@karyasaarthi.com
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy support email"
                className="w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-teal-600 dark:hover:text-teal-300 hover:bg-teal-500/10 transition-colors"
              >
                {copied ? <Check size={13} className="text-teal-600 dark:text-teal-400" /> : <Copy size={13} />}
              </button>
            </div>

            {/* Social buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/company/karyasaarthi/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-teal-400/50 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-300 hover:-translate-y-0.5 transition-all"
                aria-label="LinkedIn"
                title="Follow Karya Saarthi on LinkedIn"
              >
                <span className="text-xs font-bold font-serif">in</span>
              </a>
              <a
                href="https://x.com/karyasaarthi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-teal-400/50 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-300 hover:-translate-y-0.5 transition-all"
                aria-label="X (Twitter)"
                title="Follow Karya Saarthi on X"
              >
                <span className="text-xs font-bold">𝕏</span>
              </a>
              <a
                href="https://instagram.com/karyasaarthi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-teal-400/50 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-300 hover:-translate-y-0.5 transition-all"
                aria-label="Instagram"
                title="Follow Karya Saarthi on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Marketplace (Span 3) */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Marketplace</h4>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/explore" onClick={trackFooterNav} className={linkClass}>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Explore All Resources</span>
                </Link>
              </li>
              <li>
                <Link href="/categories" onClick={trackFooterNav} className={linkClass}>
                  <span>All Categories Overview</span>
                  <span className={`${pillBase} text-teal-700 bg-teal-100/70 dark:bg-teal-500/15 dark:text-teal-300`}>Directory</span>
                </Link>
              </li>
              <li>
                <Link href="/category/academic" onClick={trackFooterNav} className={linkClass}>
                  <span>Academic Theses &amp; Dissertations</span>
                </Link>
              </li>
              <li>
                <Link href="/category/tech-coding" onClick={trackFooterNav} className={linkClass}>
                  <span>Software &amp; Code Repositories</span>
                </Link>
              </li>
              <li>
                <Link href="/category/business" onClick={trackFooterNav} className={linkClass}>
                  <span>Business Models &amp; Pitch Decks</span>
                </Link>
              </li>
              <li>
                <Link href="/category/design" onClick={trackFooterNav} className={linkClass}>
                  <span>UI/UX Kits &amp; Design Templates</span>
                </Link>
              </li>
              <li>
                <Link href="/trending" onClick={trackFooterNav} className={linkClass}>
                  <span>Trending Digital Assets</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Creators & Resources (Span 3) */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Creators &amp; Resources</h4>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/become-a-seller" onClick={trackFooterNav} className={linkClass}>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Become a Creator / Seller</span>
                  <span className={`${pillBase} text-emerald-700 bg-emerald-100/70 dark:bg-emerald-500/15 dark:text-emerald-300`}>90% Payout</span>
                </Link>
              </li>
              <li>
                <Link href="/post-project" onClick={trackFooterNav} className={linkClass}>
                  <span>Submit a Resource</span>
                  <span className={`${pillBase} text-amber-700 bg-amber-100/70 dark:bg-amber-500/15 dark:text-amber-300 uppercase`}>Fast Track</span>
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" onClick={trackFooterNav} className={linkClass}>
                  <span>How KS Hub Works (Guide)</span>
                </Link>
              </li>
              <li>
                <Link href="/referral" onClick={trackFooterNav} className={linkClass}>
                  <span>Refer &amp; Earn Program</span>
                  <span className={`${pillBase} text-cyan-700 bg-cyan-100/70 dark:bg-cyan-500/15 dark:text-cyan-300`}>₹500 Credits</span>
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" onClick={trackFooterNav} className={linkClass}>
                  <span>Buyer &amp; Creator Escrow Protection</span>
                </Link>
              </li>
              <li>
                <Link href="/help" onClick={trackFooterNav} className={linkClass}>
                  <span>Help Center &amp; FAQs</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal (Span 2) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Company &amp; Legal</h4>
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" onClick={trackFooterNav} className={linkClass}>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">About Karya Saarthi</span>
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" onClick={trackFooterNav} className={linkClass}>
                  <span>{t('footer.terms', 'Terms of Service')}</span>
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" onClick={trackFooterNav} className={linkClass}>
                  <span>{t('footer.privacy', 'Privacy Policy')}</span>
                </Link>
              </li>
              <li>
                <Link href="/legal/terms#refunds" onClick={trackFooterNav} className={linkClass}>
                  <span>Refund &amp; Dispute Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/legal/terms#copyright" onClick={trackFooterNav} className={linkClass}>
                  <span>Anti-Plagiarism &amp; IP Rules</span>
                </Link>
              </li>
              <li>
                <Link href="/help#contact" onClick={trackFooterNav} className={linkClass}>
                  <span>Support &amp; Escalations</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. Trust & Security Strip                                   */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: '100% Escrow Protected Payments', icon: Lock },
            { label: 'Instant Deliverable Downloads', icon: Zap },
            { label: 'Plagiarism & Integrity Scanned', icon: FileCheck2 },
            { label: 'KYC Verified Subject Creators', icon: ShieldCheck },
          ].map(({ label, icon: Icon }) => (
            <div key={label} className="group rounded-2xl bg-gradient-to-r from-teal-500/25 via-emerald-400/20 to-amber-400/25 p-px transition-all duration-300 hover:-translate-y-1 hover:from-teal-400 hover:via-emerald-400 hover:to-amber-400 hover:shadow-lg hover:shadow-teal-500/10">
              <div className="flex h-full items-center gap-3 rounded-[15px] bg-white/90 p-4 text-xs font-semibold text-slate-600 backdrop-blur-xl dark:bg-slate-900/90 dark:text-slate-300">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-100/70 text-teal-700 shadow-sm shadow-teal-500/10 transition-all duration-300 group-hover:shadow-teal-500/25 dark:bg-teal-500/10 dark:text-teal-400">
                  <Icon size={15} />
                </span>
                <span className="leading-tight">{label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ============================================================ */}
        {/* 3. Corporate Legal Strip                                    */}
        {/* ============================================================ */}
        <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-2">
          <div className="flex flex-wrap items-center gap-y-1 gap-x-2">
            <span className="font-bold text-slate-900 dark:text-slate-200">Karyanex Private Limited</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span>Operating Brand: <strong className="text-slate-800 dark:text-slate-300 font-semibold">Karya Saarthi</strong> (KS Hub)</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span>CIN: <span className="font-mono text-slate-700 dark:text-slate-300 font-medium">U85500BR2026PTC085054</span></span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span>GSTIN: <span className="font-mono text-slate-700 dark:text-slate-300 font-medium">10AAMCK8870B1ZN</span></span>
          </div>
          <p>
            <strong className="text-slate-700 dark:text-slate-300">Corporate Registered Office:</strong> Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, Delhi 110084, India.
          </p>
        </div>

        {/* ============================================================ */}
        {/* 4. Bottom Row: Copyright & Country Selector                 */}
        {/* ============================================================ */}
        <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 sm:pr-72">
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
            &copy; 2026 <strong className="font-semibold text-slate-700 dark:text-slate-300">Karyanex Private Limited</strong>. {t('footer.rights', 'All rights reserved.')}
          </p>

          <button
            type="button"
            onClick={() => setIsCountryModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all cursor-pointer"
            aria-label="Select Country and Currency"
          >
            <Globe size={13} className="text-teal-600 dark:text-teal-400" />
            <span>Globally Available Library ({selectedCountry.code} {selectedCountry.name})</span>
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-400/10 px-2 py-0.5 rounded-full">
              195 Countries
            </span>
            <ChevronDown size={12} className="text-slate-400 dark:text-slate-500" />
          </button>
        </div>

      </div>
    </footer>
  );
}