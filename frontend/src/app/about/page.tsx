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
  TrendingUp,
  Headphones,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t, formatNumber } = useLanguage();

  return (
    <div className="container-page section-space">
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
      <div className="relative rounded-3xl overflow-hidden bg-[#F1F5F9] p-8 sm:p-14 text-[#0F172A] shadow-sm mb-20 border border-[#E2E8F0]">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-teal-500 bg-white shadow-md">
              <Image
                src="/images/ks-hub-logo.jpg"
                alt="KS Hub Logo"
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0F172A]">Our Mission &amp; Purpose</h2>
              <p className="text-xs text-teal-700 font-semibold">Democratizing Knowledge • Protecting Creator Rights</p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#475569] leading-relaxed pt-2">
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
          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-white/5 flex items-center justify-center text-[#0E9E83] mb-5">
              <ShieldCheck size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Quality &amp; Plagiarism Audit</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Every project undergoes verification before going live to guarantee valid code, academic originality, and safe file delivery.
            </p>
          </div>

          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-white/5 flex items-center justify-center text-[#D9A62E] mb-5">
              <Award size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{formatNumber(90)}% Creator Revenue</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              We reward original creators with one of the industry&apos;s most generous payouts, retaining only 10% for platform facilitation.
            </p>
          </div>

          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-white/5 flex items-center justify-center text-[#0B2545] dark:text-cyan-400 mb-5">
              <Lock size={26} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Escrow Protected Checkout</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Funds are held safely in escrow custody until buyers download, test, and verify their purchased digital deliverables.
            </p>
          </div>

          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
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

      {/* 4. Platform Stats — Light Bento Grid */}
      <div className="mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mb-4">
              <Globe size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">{formatNumber(195)}</p>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Countries Supported</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <TrendingUp size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-emerald-600">{formatNumber(90)}%</p>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Creator Payout</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <ShieldCheck size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-amber-500">{formatNumber(100)}%</p>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Escrow Protected</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
              <Headphones size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">{formatNumber(24)}/7</p>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Engineer Support</span>
          </div>
        </div>
      </div>

      {/* 5. Bottom Call to Action — Luminous Light Glass Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 border border-emerald-200/70 p-10 md:p-14 text-center shadow-lg shadow-emerald-900/5">
        {/* Architectural dot grid overlay */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        {/* Ambient radial glow blobs */}
        <div className="pointer-events-none absolute -top-16 -left-10 w-64 h-64 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-teal-200/30 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold px-3.5 py-1 rounded-full shadow-xs mb-5">
            ✨ GLOBAL RESEARCH &amp; CODE ECOSYSTEM
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Join Karya Saarthi&apos;s Knowledge Movement
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg mb-8">
            Whether you want to explore cutting-edge thesis code or monetize your completed software projects, KS Hub is your platform.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/explore"
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold px-7 py-3.5 rounded-full shadow-md shadow-emerald-600/20 hover:-translate-y-0.5 transition-all inline-flex items-center gap-1.5"
            >
              Explore Marketplace <ArrowRight size={16} />
            </Link>
            <Link
              href="/how-it-works"
              className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 font-semibold px-7 py-3.5 rounded-full shadow-xs hover:border-emerald-300 transition-all"
            >
              How It Works
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
