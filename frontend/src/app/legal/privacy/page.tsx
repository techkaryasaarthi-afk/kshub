'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Lock,
  Eye,
  Server,
  CreditCard,
  UserCheck,
  Cookie,
  Mail,
  ArrowLeft,
  Sparkles,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

export default function PrivacyPage() {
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
            <span>Karya Saarthi • Official Privacy Documentation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#0B2545] dark:text-white tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Effective Date: January 1, 2026 &bull; Last Revised: November 2026 &bull; Document ID: KARYA-PRIV-2026-v2
          </p>

          {/* Quick Legal Switcher Tabs */}
          <div className="inline-flex items-center p-1 rounded-xl bg-gray-100 dark:bg-[#081E37] border border-gray-200 dark:border-white/10 text-xs font-semibold">
            <span className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#0B1D36] text-[#0B2545] dark:text-[#00E5FF] shadow-xs">
              Privacy Policy
            </span>
            <Link
              href="/legal/terms"
              className="px-3.5 py-1.5 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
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
              <ShieldCheck size={20} />
            </div>
            <div className="space-y-1 text-xs sm:text-sm">
              <h3 className="font-bold text-[#0B2545] dark:text-white">Our Privacy Commitment</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Karya Saarthi (&quot;KS Hub&quot;) is committed to protecting your intellectual property, research privacy, and transaction security. We strictly adhere to global data security standards and never sell or monetize your private user data.
              </p>
            </div>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                01
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <Eye size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Information We Collect
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              We collect information necessary to provide seamless digital marketplace services:
            </p>
            <ul className="pl-11 space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#0E9E83] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                <span><strong>Account &amp; Profile Data:</strong> Name, verified email address, phone number, and hashed authentication credentials.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#0E9E83] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                <span><strong>Creator Deliverables:</strong> Uploaded thesis archives, source code files, sample previews, and licensing terms.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#0E9E83] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                <span><strong>Transaction &amp; Order Records:</strong> Order IDs, invoice metadata, purchased assets, and wallet payout logs.</span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                02
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <Server size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                How We Use Your Data
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              Your data is exclusively utilized to empower your marketplace experience:
            </p>
            <div className="pl-11 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                <strong className="text-gray-900 dark:text-white block mb-1">Instant File Delivery</strong>
                Generating secure, permanent, anti-tamper download links in your customer dashboard immediately upon purchase.
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                <strong className="text-gray-900 dark:text-white block mb-1">90% Creator Payouts</strong>
                Routing earned funds directly into creator wallets and issuing automated GST-compliant tax invoices.
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                <strong className="text-gray-900 dark:text-white block mb-1">Escrow Protection</strong>
                Safeguarding buyer payments during order fulfillment and verifying anti-plagiarism integrity scans.
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                <strong className="text-gray-900 dark:text-white block mb-1">Security &amp; Fraud Prevention</strong>
                Monitoring abnormal access patterns to block unauthorized scraping or unauthorized account takeovers.
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                03
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <CreditCard size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Payment Security &amp; Banking Encryption
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              All payment transactions across KS Hub are processed via Level 1 PCI-DSS certified payment gateways (Razorpay and Stripe). Karya Saarthi never stores raw debit card numbers, credit card CVVs, or internet banking passwords on our application servers. All communications utilize TLS 1.3 encryption.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                04
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <Cookie size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Cookie &amp; Local Session Storage Policy
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              We employ strictly functional browser cookies and localStorage keys to remember your authentication session, shopping cart items, theme preferences (light/dark mode), and selected country/currency (from our 195 supported jurisdictions). We do not deploy intrusive third-party behavioral advertising trackers.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3 border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 text-[#0B2545] dark:text-[#00E5FF] flex items-center justify-center font-bold text-xs shrink-0">
                05
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <UserCheck size={18} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                Your Data Rights &amp; Deletion
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 pl-11">
              You retain total sovereignty over your digital information. You may request an export of your personal data archive or execute an account deletion request at any time by contacting our designated privacy officer at{' '}
              <a href="mailto:support@karyasaarthi.com" className="font-semibold text-[#0E9E83] dark:text-[#00E5FF] underline underline-offset-2">
                support@karyasaarthi.com
              </a>.
            </p>
          </section>

          {/* Direct Assistance Contact Card */}
          <div className="border-t border-gray-100 dark:border-white/10 pt-8">
            <div className="p-6 rounded-2xl bg-[#F1F5F9] text-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm border border-[#E2E8F0]">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-bold text-sm sm:text-base">Have Privacy Inquiries or Data Requests?</h4>
                <p className="text-xs text-[#475569]">Our dedicated Data Protection team responds to all formal requests within 24 hours.</p>
              </div>
              <a
                href="mailto:support@karyasaarthi.com"
                className="px-5 py-2.5 rounded-full text-xs font-bold text-black bg-[#FFB800] hover:bg-[#FFA500] transition-colors shadow-sm shrink-0 flex items-center gap-2"
              >
                <Mail size={13} />
                <span>Contact Privacy Desk</span>
              </a>
            </div>
          </div>

        </div>

        </div>
      </div>
    </div>
  );
}
