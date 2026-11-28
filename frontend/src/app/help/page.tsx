'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  HelpCircle,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
  LifeBuoy,
  MessageCircle,
} from 'lucide-react';

export default function HelpPage() {
  const faqs = [
    {
      q: 'How do I download purchased source files?',
      a: 'Immediately upon checkout completion, permanent download links are generated in your dashboard under "My Purchases". You can download the zip archives or PDFs anytime.',
    },
    {
      q: 'What payment methods does Karya Saarthi support?',
      a: 'We support all major payment providers including UPI (GPay, PhonePe, Paytm), Credit & Debit cards (Visa, Mastercard, RuPay), NetBanking, Razorpay, and Stripe for international currencies.',
    },
    {
      q: 'Are projects verified for plagiarism and functionality?',
      a: 'Yes. All submissions undergo automated plagiarism checks, code security analysis, and deliverable archive integrity scans before being listed as PUBLISHED.',
    },
    {
      q: 'How do creator payouts work?',
      a: 'Creators receive 90% of the listed price on every completed sale. Funds credit directly into your KS Hub Wallet and can be withdrawn directly to your bank account via UPI or NEFT.',
    },
    {
      q: 'Can I request a refund if a project is defective?',
      a: 'Yes. In accordance with our Refund & Dispute Policy, if a downloaded file is corrupted or significantly deviates from the stated specifications, our support team will process a full refund within 48 hours.',
    },
  ];

  return (
    <div className="min-h-screen py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-[#081E37] hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10 transition-colors shadow-xs"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>

        {/* Centered Designer Header with KS Hub Logo */}
        <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-12">
          {/* Centered Small Logo */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-4 ring-[#0E9E83]/30 dark:ring-[#00E5FF]/40 shadow-2xl mb-4 bg-white p-1">
            <Image
              src="/images/ks-hub-logo.jpg"
              alt="KS Hub Official Logo"
              fill
              className="object-cover rounded-xl"
              priority
            />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#0E9E83]/10 dark:bg-[#00E5FF]/10 text-[#0E9E83] dark:text-[#00E5FF] border border-[#0E9E83]/25 dark:border-[#00E5FF]/30 mb-3 shadow-xs">
            <LifeBuoy size={13} className="shrink-0" />
            <span>24/7 Knowledge &amp; Escrow Support</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#0B2545] dark:text-white tracking-tight mb-3">
            Help Center &amp; Support
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 font-medium max-w-lg leading-relaxed">
            Find immediate answers regarding instant downloads, licenses, payouts, and marketplace dispute guarantees.
          </p>
        </div>

        {/* FAQ Container Card */}
        <div id="how-to-purchase" className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-200/80 dark:border-white/10 p-6 sm:p-10 lg:p-12 shadow-xl mb-10">
          <div className="flex items-center gap-2.5 pb-6 mb-6 border-b border-gray-100 dark:border-white/10">
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-[#042435] text-[#0E9E83] dark:text-[#00E5FF] flex items-center justify-center font-bold">
              <HelpCircle size={18} />
            </div>
            <h2 className="text-xl font-bold text-[#0B2545] dark:text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                id={i === 1 ? 'payments' : undefined}
                className="border-b border-gray-100 dark:border-white/10 pb-6 last:border-0 last:pb-0"
              >
                <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-2 flex items-start gap-2.5">
                  <span className="text-[#0E9E83] dark:text-[#00E5FF] font-black shrink-0">Q.</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Support CTA Banner */}
        <div id="contact" className="bg-gradient-to-r from-[#0B2545] to-[#081E37] dark:from-[#061528] dark:to-[#0B2545] rounded-3xl p-8 sm:p-10 text-white shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl font-black">Still need personalized assistance?</h3>
            <p className="text-xs sm:text-sm text-white/70 max-w-md">
              Our support engineers and research specialists are available Monday to Saturday to resolve any questions.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="mailto:support@karyasaarthi.com"
              className="px-6 py-3 rounded-full text-xs font-bold text-white bg-[#0E9E83] hover:bg-[#0E9E83]/90 flex items-center gap-2 shadow-md transition-all hover:scale-105"
            >
              <Mail size={14} />
              support@karyasaarthi.com
            </a>

            <a
              href="https://wa.me/918595025753"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full text-xs font-bold text-white bg-[#25D366] hover:bg-[#25D366]/90 flex items-center gap-2 shadow-md transition-all hover:scale-105"
            >
              <MessageCircle size={14} />
              WhatsApp Us
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
