'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Award,
  Globe,
  Zap,
  BookOpen,
  Users,
  Lock,
  ArrowRight,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t, formatNumber } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* 1. Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-[#0E9E83]/10 text-[#0E9E83] dark:text-[#00E5FF] border border-[#0E9E83]/20 shadow-xs mb-4">
          <Sparkles size={14} className="shrink-0" />
          <span>A product by Karya Saarthi • Empowering Your Next Big Step</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B2545] dark:text-white tracking-tight leading-[1.15] mb-6">
          About <span style={{ color: '#0E9E83' }}>Karya Saarthi</span> &amp;{' '}
          <span style={{ color: '#D9A62E' }}>KS Hub</span>
        </h1>

        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          <strong className="text-gray-900 dark:text-white font-semibold">KS Hub</strong> is an international digital knowledge marketplace developed and maintained by <strong className="text-gray-900 dark:text-white font-semibold">Karya Saarthi</strong>. We connect ambitious students, researchers, developers, and global creators into a transparent, verified, and high-trust ecosystem.
        </p>
      </div>

      {/* 2. Brand Visual Banner Card */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0B2545] via-[#081E37] to-[#0A2F5D] p-8 sm:p-14 text-white shadow-2xl mb-20 border border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#0E9E83] bg-white shadow-md">
              <Image
                src="/images/ks-hub-logo.jpg"
                alt="KS Hub Logo"
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">Our Mission &amp; Purpose</h2>
              <p className="text-xs text-teal-300 font-semibold">Democratizing Knowledge • Protecting Creator Rights</p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-white/85 leading-relaxed pt-2">
            Millions of brilliant university theses, deep technical codebases, and innovative models sit idle on hard drives after graduation or project delivery. Karya Saarthi built KS Hub to give that intellectual work a second life — enabling creators to monetize their knowledge while empowering global buyers with peer-reviewed, production-ready digital assets.
          </p>
        </div>
      </div>

      {/* 3. Core Pillars Grid */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span
            className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-block"
            style={{ background: 'rgba(14,158,131,0.1)', color: '#0E9E83' }}
          >
            Core Commitments
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
            Why the World Trusts KS Hub
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-7 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-white/5 flex items-center justify-center text-[#0E9E83] mb-5">
              <ShieldCheck size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Quality &amp; Plagiarism Audit</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Every project undergoes verification before going live to guarantee valid code, academic originality, and safe file delivery.
            </p>
          </div>

          <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-7 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-white/5 flex items-center justify-center text-[#D9A62E] mb-5">
              <Award size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{formatNumber(90)}% Creator Revenue</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              We reward original creators with one of the industry&apos;s most generous payouts, retaining only 10% for platform facilitation.
            </p>
          </div>

          <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-7 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-white/5 flex items-center justify-center text-[#0B2545] dark:text-cyan-400 mb-5">
              <Lock size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Escrow Protected Checkout</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Funds are held safely in escrow custody until buyers download, test, and verify their purchased digital deliverables.
            </p>
          </div>

          <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-7 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-white/5 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-5">
              <Globe size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{formatNumber(195)} Countries Supported</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Global multi-currency checkout (INR, USD, EUR, GBP, AED, etc.) with real-time conversion and international localization.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Platform Stats Banner */}
      <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 sm:p-12 shadow-sm mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-white/10">
          <div className="pt-4 md:pt-0">
            <p className="text-3xl sm:text-4xl font-black text-[#0B2545] dark:text-white">{formatNumber(195)}</p>
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1 block">Countries Supported</span>
          </div>
          <div className="pt-4 md:pt-0">
            <p className="text-3xl sm:text-4xl font-black text-[#0E9E83]">{formatNumber(90)}%</p>
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1 block">Creator Payout</span>
          </div>
          <div className="pt-4 md:pt-0">
            <p className="text-3xl sm:text-4xl font-black text-[#D9A62E]">{formatNumber(100)}%</p>
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1 block">Escrow Protected</span>
          </div>
          <div className="pt-4 md:pt-0">
            <p className="text-3xl sm:text-4xl font-black text-[#0B2545] dark:text-white">{formatNumber(24)}/7</p>
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1 block">Engineer Support</span>
          </div>
        </div>
      </div>

      {/* 5. Bottom Call to Action */}
      <div className="rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl bg-[#0B2545] dark:bg-[#081E37] dark:border dark:border-white/15">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Join Karya Saarthi&apos;s Knowledge Movement</h2>
        <p className="text-sm text-white/70 max-w-xl mx-auto mb-8">
          Whether you want to explore cutting-edge thesis code or monetize your completed software projects, KS Hub is your platform.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/explore"
            className="px-8 py-3.5 rounded-full font-bold text-white text-sm shadow hover:opacity-95 transition-transform hover:-translate-y-0.5"
            style={{ background: '#0E9E83' }}
          >
            Explore Marketplace
          </Link>
          <Link
            href="/how-it-works"
            className="px-8 py-3.5 rounded-full font-bold text-white text-sm border border-white/20 hover:bg-white/10 transition-colors"
          >
            How It Works
          </Link>
        </div>
      </div>
    </div>
  );
}
