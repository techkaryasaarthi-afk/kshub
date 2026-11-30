'use client';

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
  ArrowRight,
  FileCheck2,
} from 'lucide-react';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  const { selectedCountry, setIsCountryModalOpen, setIsReferModalOpen } = useCountry();
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-slate-50 dark:bg-[#0B2545] text-gray-700 dark:text-gray-300 border-t border-gray-200/80 dark:border-white/10 transition-colors duration-200 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
        
        {/* ============================================================ */}
        {/* 0. Top Lead Capture: Knowledge Newsletter Strip              */}
        {/* ============================================================ */}
        <div className="mb-12 p-6 sm:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#081E37] to-[#041628] dark:from-[#081E37] dark:via-[#061528] dark:to-[#081E37] text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl border border-gray-200/20 dark:border-[#00E5FF]/20 relative overflow-hidden">
          {/* Subtle Ambient Glow in Dark Mode */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#00E5FF]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-1.5 text-center lg:text-left relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#FFB800] bg-white/10 dark:bg-[#00E5FF]/10 dark:text-[#00E5FF] px-3 py-0.5 rounded-full mb-1 border border-white/10 dark:border-[#00E5FF]/30">
              <Zap size={12} className="fill-current" />
              <span>VIP Knowledge Briefing</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Subscribe to our Knowledge Newsletter
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 dark:text-gray-300/80 leading-relaxed">
              Receive curated academic research preprints, verified source code drops, and exclusive 20% discount offers directly in your inbox.
            </p>
          </div>

          <div className="w-full lg:max-w-md relative z-10">
            <NewsletterForm />
          </div>
        </div>

        {/* ============================================================ */}
        {/* 1. Main Directory: 4-Column Balanced Grid                    */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-12">
          
          {/* ---------------------------------------------------------- */}
          {/* Column 1: Brand Identity & Direct Contact (Span 4)         */}
          {/* ---------------------------------------------------------- */}
          <div className="sm:col-span-2 md:col-span-2 lg:col-span-4 space-y-5">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#0E9E83]/30 dark:ring-[#00E5FF]/40 bg-white shadow-md shrink-0 transition-transform group-hover:scale-105">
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
                  <span className="text-[#0B2545] dark:text-white font-black text-2xl tracking-tight">KS</span>
                  <span className="text-[#D9A62E] font-black text-2xl tracking-tight ml-1">Hub</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold tracking-wide">
                  A product by Karya Saarthi
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
              {t(
                'footer.description',
                'KS Hub is an international digital marketplace project created and maintained by Karya Saarthi. Discover, purchase, sell, and execute verified academic theses, software repositories, and research papers.'
              )}
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500 block">
                Direct Help &amp; Support
              </span>
              <div className="flex flex-col space-y-2 text-xs">
                <a
                  href="mailto:support@karyasaarthi.com"
                  className="inline-flex items-center gap-2.5 text-gray-700 dark:text-gray-300 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors group"
                  title="Email Official Support"
                >
                  <div className="w-6 h-6 rounded-full bg-[#0E9E83]/15 dark:bg-[#00E5FF]/15 text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Mail size={12} />
                  </div>
                  <span className="font-semibold">support@karyasaarthi.com</span>
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-2">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/karyasaarthi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl border border-gray-300/80 dark:border-white/15 bg-white dark:bg-white/5 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:border-[#0E9E83] dark:hover:border-[#00E5FF] hover:text-[#0E9E83] dark:hover:text-[#00E5FF] hover:scale-110 transition-all shadow-xs"
                  aria-label="LinkedIn"
                  title="Follow Karya Saarthi on LinkedIn"
                >
                  <span className="text-xs font-bold font-serif">in</span>
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://x.com/karyasaarthi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl border border-gray-300/80 dark:border-white/15 bg-white dark:bg-white/5 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:border-[#0E9E83] dark:hover:border-[#00E5FF] hover:text-[#0E9E83] dark:hover:text-[#00E5FF] hover:scale-110 transition-all shadow-xs"
                  aria-label="X (Twitter)"
                  title="Follow Karya Saarthi on X"
                >
                  <span className="text-xs font-bold">𝕏</span>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/karyasaarthi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl border border-gray-300/80 dark:border-white/15 bg-white dark:bg-white/5 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:border-[#E1306C] hover:text-[#E1306C] hover:scale-110 transition-all shadow-xs"
                  aria-label="Instagram"
                  title="Follow Karya Saarthi on Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Column 2: Marketplace Category Directory (Span 3)          */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] dark:bg-[#00E5FF]"></span>
              <h4 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
                Marketplace
              </h4>
            </div>
            
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/explore"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:translate-x-0.5 transition-transform">
                    Explore All Resources
                  </span>
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#0E9E83] dark:text-[#00E5FF]" />
                </Link>
              </li>

              <li>
                <Link
                  href="/categories"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    All Categories Overview
                  </span>
                  <span className="text-[10px] font-bold text-[#0E9E83] dark:text-[#00E5FF] bg-teal-50 dark:bg-teal-950/70 px-1.5 py-0.5 rounded-full border border-teal-200/60 dark:border-teal-800/60">
                    Directory
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/category/academic"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Academic Theses &amp; Dissertations
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/category/tech-coding"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Software &amp; Code Repositories
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/category/business"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Business Models &amp; Pitch Decks
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/category/design"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    UI/UX Kits &amp; Design Templates
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/trending"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Trending Digital Assets
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Column 3: Creators & Custom Solutions (Span 3)             */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A62E] dark:bg-[#FFB800]"></span>
              <h4 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
                Creators &amp; Resources
              </h4>
            </div>

            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/become-a-seller"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:translate-x-0.5 transition-transform">
                    Become a Creator / Seller
                  </span>
                  <span className="text-[10px] font-bold text-[#0E9E83] dark:text-[#00DF81] bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-800/60">
                    90% Payout
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/post-project"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Submit a Resource
                  </span>
                  <span className="text-[10px] font-extrabold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-1.5 py-0.5 rounded-full border border-amber-200/60 dark:border-amber-800/60 uppercase">
                    Fast Track
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    How KS Hub Works (Guide)
                  </span>
                </Link>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => setIsReferModalOpen(true)}
                  className="w-full text-left text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5 cursor-pointer"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Refer &amp; Earn Program
                  </span>
                  <span className="text-[10px] font-bold text-[#00E5FF] bg-cyan-50 dark:bg-[#042435] px-1.5 py-0.5 rounded-full border border-cyan-200 dark:border-[#00E5FF]/40">
                    Up to ₹500
                  </span>
                </button>
              </li>

              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Buyer &amp; Creator Escrow Protection
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/help"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Help Center &amp; FAQs
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Column 4: Company & Legal Governance (Span 2)              */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <h4 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
                Company &amp; Legal
              </h4>
            </div>

            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:translate-x-0.5 transition-transform">
                    About Karya Saarthi
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/legal/terms"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {t('footer.terms', 'Terms of Service')}
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/legal/privacy"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {t('footer.privacy', 'Privacy Policy')}
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/legal/terms#refunds"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Refund &amp; Dispute Policy
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/legal/terms#copyright"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Anti-Plagiarism &amp; IP Rules
                  </span>
                </Link>
              </li>

              <li>
                <Link
                  href="/help#contact"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors flex items-center justify-between group py-0.5"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Support &amp; Escalations
                  </span>
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* ============================================================ */}
        {/* 2. Platform Trust & Security Highlights Strip                */}
        {/* ============================================================ */}
        <div className="border-t border-gray-200/80 dark:border-white/10 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-[#042435] text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center shrink-0 border border-teal-200/40 dark:border-[#00E5FF]/20">
                <Lock size={13} />
              </div>
              <span className="leading-tight">100% Escrow Protected Payments</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-[#042435] text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center shrink-0 border border-teal-200/40 dark:border-[#00E5FF]/20">
                <Zap size={13} />
              </div>
              <span className="leading-tight">Instant Deliverable Downloads</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-[#042435] text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center shrink-0 border border-teal-200/40 dark:border-[#00E5FF]/20">
                <FileCheck2 size={13} />
              </div>
              <span className="leading-tight">Plagiarism &amp; Integrity Scanned</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-[#042435] text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center shrink-0 border border-teal-200/40 dark:border-[#00E5FF]/20">
                <ShieldCheck size={13} />
              </div>
              <span className="leading-tight">KYC Verified Subject Creators</span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. Corporate & Legal Registration Strip                      */}
        {/* ============================================================ */}
        <div className="border-t border-gray-200/80 dark:border-white/10 pt-6 pb-5 space-y-2.5 text-[11px] text-gray-500 dark:text-gray-400">
          <div className="flex flex-wrap items-center gap-y-1 gap-x-2 text-xs">
            <span className="font-bold text-gray-900 dark:text-white">Karyanex Private Limited</span>
            <span className="text-gray-300 dark:text-white/20">•</span>
            <span>Operating Brand: <strong className="text-gray-800 dark:text-gray-200 font-semibold">Karya Saarthi</strong> (KS Hub)</span>
            <span className="text-gray-300 dark:text-white/20">•</span>
            <span>CIN: <span className="font-mono text-gray-700 dark:text-gray-300 font-medium">U85500BR2026PTC085054</span></span>
            <span className="text-gray-300 dark:text-white/20">•</span>
            <span>GSTIN: <span className="font-mono text-gray-700 dark:text-gray-300 font-medium">10AAMCK8870B1ZN</span></span>
          </div>

          <p className="leading-relaxed text-gray-500 dark:text-gray-400">
            <strong className="text-gray-700 dark:text-gray-300">Corporate Registered Office:</strong> Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, Delhi 110084, India.
          </p>
        </div>

        {/* ============================================================ */}
        {/* 4. Bottom Row: Copyright & 195 Country/Currency Selector     */}
        {/* ============================================================ */}
        <div className="border-t border-gray-200/80 dark:border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-left">
            &copy; 2026 <strong className="font-semibold text-gray-700 dark:text-gray-300">Karyanex Private Limited</strong>. {t('footer.rights', 'All rights reserved.')}
          </p>

          <button
            type="button"
            onClick={() => setIsCountryModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300/80 dark:border-white/15 bg-white dark:bg-[#041E38]/90 hover:bg-gray-100 dark:hover:bg-[#06294a] text-xs font-semibold text-gray-800 dark:text-gray-200 transition-all shadow-xs cursor-pointer"
            aria-label="Select Country and Currency"
          >
            <Globe size={13} className="text-[#0E9E83] dark:text-[#00E5FF]" />
            <span>Globally Available Library ({selectedCountry.code} {selectedCountry.name})</span>
            <span className="text-[11px] font-bold text-[#D9A62E] dark:text-[#FFB800] bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200/50 dark:border-amber-800/50">
              195 Countries
            </span>
            <ChevronDown size={12} className="text-gray-400" />
          </button>
        </div>

      </div>
    </footer>
  );
}
