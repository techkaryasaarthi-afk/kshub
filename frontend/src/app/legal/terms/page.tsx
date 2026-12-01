'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ShieldCheck,
  Scale,
  Sparkles,
  FileCheck2,
  DollarSign,
  AlertTriangle,
  RotateCcw,
  Mail,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

export default function TermsPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <HeroOrbitalGrid className="opacity-40" />
      <div className="relative z-10">
        <div className="mx-auto max-w-4xl space-y-10">
        
        {/* ============================================================ */}
        {/* Centered Designer Header with KS Hub Logo                    */}
        {/* ============================================================ */}
        <div className="text-center space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#00E5FF] transition-colors mb-2"
          >
            <ArrowLeft size={14} /> Back to KS Hub Home
          </Link>

          {/* Centered Small Logo of KS Hub */}
          <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-[#0E9E83]/30 dark:ring-[#00E5FF]/40 shadow-2xl mx-auto bg-white transition-transform hover:scale-105 duration-300">
            <Image
              src="/images/ks-hub-logo.jpg"
              alt="KS Hub Official Logo"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0E9E83]/10 dark:bg-[#00E5FF]/10 text-[#0E9E83] dark:text-[#00E5FF] border border-[#0E9E83]/20 dark:border-[#00E5FF]/30">
            <Sparkles size={12} className="shrink-0" />
            <span>Karya Saarthi • Marketplace Terms &amp; Conditions</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#0B2545] dark:text-white tracking-tight">
            Terms of Service
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Effective Date: January 1, 2026 &bull; Last Revised: November 2026 &bull; Document ID: KARYA-TERMS-2026-v2
          </p>

          {/* Quick Legal Switcher Tabs */}
          <div className="inline-flex items-center p-1 rounded-xl bg-gray-100 dark:bg-[#081E37] border border-gray-200 dark:border-white/10 text-xs font-semibold">
            <Link
              href="/legal/privacy"
              className="px-3.5 py-1.5 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#0B1D36] text-[#0B2545] dark:text-[#00E5FF] shadow-xs">
              Terms of Service
            </span>
            <Link
              href="/help"
              className="px-3.5 py-1.5 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Help &amp; FAQs
            </Link>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Main Document Body in Designer Card                          */}
        {/* ============================================================ */}
        <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-200/80 dark:border-white/10 p-6 sm:p-12 shadow-xl space-y-10 text-gray-700 dark:text-gray-300">
          
          {/* Executive Overview Highlight Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-teal-50/60 dark:bg-[#0B1D36]/60 border border-teal-200/60 dark:border-[#00E5FF]/20 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#0E9E83]/15 dark:bg-[#00E5FF]/20 text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center shrink-0 mt-0.5">
              <Scale size={20} />
            </div>
            <div className="space-y-1 text-xs sm:text-sm">
              <h3 className="font-bold text-[#0B2545] dark:text-white">Fair Marketplace Governance</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                KS Hub by Karya Saarthi guarantees fair treatment for both knowledge seekers and authors: 90% revenue distribution to creators, 100% escrow protection for buyers, and strict anti-plagiarism verification across every repository.
              </p>
            </div>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                01
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white">Acceptance of Platform Terms</h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              By accessing, browsing, purchasing, or registering as a creator on <strong>KS Hub</strong> (operated by <strong>Karyanex Private Limited</strong> under commercial brand <strong>Karya Saarthi</strong>), you confirm that you have read, comprehended, and agreed to be legally bound by these Terms of Service. If you disagree with any portion of these conditions, you must refrain from using the platform.
            </p>
          </section>

          {/* Section 2 */}
          <section id="ip" className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                02
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <FileCheck2 size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Deliverables &amp; Intellectual Property Licensing
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              Authors and creators retain core intellectual ownership of their original works, research papers, datasets, UI kits, and software repositories:
            </p>
            <ul className="pl-11 space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#0E9E83] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                <span><strong>Buyer License Grant:</strong> When a user purchases a project, the creator grants the buyer a perpetual, worldwide, non-exclusive license to inspect, study, execute, and modify the deliverable files.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#0E9E83] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                <span><strong>Resale Restrictions:</strong> Buyers may not directly repackage, redistribute, or resell purchased raw source files or academic theses as standalone competitive listings on third-party stores.</span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="fees" className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                03
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <DollarSign size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                90% Revenue Share &amp; Creator Wallet Payouts
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              Karya Saarthi provides an author-first <strong>90% revenue distribution</strong> model. Verified creators receive 90% of the sale value on each completed checkout. A nominal 10% platform facilitation fee supports continuous automated verification, anti-plagiarism scanning, cloud storage, and secure gateway operations. Payouts can be withdrawn directly to authorized bank accounts via UPI or NEFT.
            </p>
          </section>

          {/* Section 4 */}
          <section id="copyright" className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                04
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <AlertTriangle size={18} className="text-amber-500" />
                Anti-Plagiarism &amp; Academic Integrity Policy
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              Karya Saarthi maintains zero tolerance for unauthorized copying, leaked institutional exam papers, or proprietary commercial assets uploaded without authorization. All submissions undergo automated cross-checking. Infringing accounts will face permanent suspension and forfeiture of platform privileges.
            </p>
          </section>

          {/* Section 5 */}
          <section id="refunds" className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                05
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <RotateCcw size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Refund &amp; 48-Hour Dispute Guarantee
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              Because digital software and research archives are immediately accessible upon checkout, purchases are generally final. However, if a downloaded asset is corrupted, non-functional, or deviates substantially from its listed documentation, our disputes desk will issue a 100% full refund within 48 hours of reporting. Simply email{' '}
              <a href="mailto:support@karyasaarthi.com" className="font-semibold text-[#0E9E83] dark:text-[#00E5FF] underline underline-offset-2">
                support@karyasaarthi.com
              </a>{' '}
              with your Order ID.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                06
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <Building2 size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Governing Jurisdiction &amp; Corporate Entity
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of the platform shall fall under the exclusive jurisdiction of the competent courts in Delhi, India.
            </p>
          </section>

          {/* Direct Assistance Contact Card */}
          <div className="border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="p-6 rounded-2xl bg-[#F1F5F9] text-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm border border-[#E2E8F0]">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-bold text-sm sm:text-base">Need Legal Clarifications or Custom Licensing?</h4>
                <p className="text-xs text-[#475569]">Connect with our corporate solutions desk for academic partnerships or enterprise terms.</p>
              </div>
              <a
                href="mailto:support@karyasaarthi.com"
                className="px-5 py-2.5 rounded-full text-xs font-bold text-black bg-[#FFB800] hover:bg-[#FFA500] transition-colors shadow-sm shrink-0 flex items-center gap-2"
              >
                <Mail size={13} />
                <span>Contact Legal Desk</span>
              </a>
            </div>
          </div>

        </div>

        </div>
      </div>
    </div>
  );
}
