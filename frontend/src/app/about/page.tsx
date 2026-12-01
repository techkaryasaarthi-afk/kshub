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
  Lock as LockIcon,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import PageBackHeader from '@/components/layout/PageBackHeader';
import AnimatedHeroBackdrop from '@/components/ui/AnimatedHeroBackdrop';
import HeroGraphicBackground from '@/components/ui/HeroGraphicBackground';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

export default function AboutPage() {
  const { t, formatNumber } = useLanguage();

  return (
    <div className="container-page section-space">
      <PageBackHeader title="About Karya Saarthi" />
      {/* 1. Hero Header with Animated Backdrop */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-50 via-white to-slate-50/50 dark:from-[#081E37] dark:via-[#0B2545] dark:to-[#081E37] border-b border-gray-100 dark:border-white/5 transition-colors py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 mb-16">
        <AnimatedHeroBackdrop variant="default" className="absolute inset-0 -z-10" />
        <HeroGraphicBackground className="absolute inset-0 -z-10" />
        <HeroOrbitalGrid />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Animated Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-teal-500/12 text-teal-700 dark:text-teal-300 border border-teal-500/25 shadow-sm mb-4 animate-in fade-in zoom-in-95 duration-300">
            <Sparkles size={14} className="shrink-0" />
            <span>A product by Karya Saarthi • Empowering Your Next Big Step</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B2545] dark:text-white tracking-tight leading-[1.15] mb-6">
            About <span className="animate-gradient-x bg-gradient-to-r from-teal-600 via-emerald-500 to-amber-500 bg-clip-text text-transparent">Karya Saarthi</span> &{' '}
            <span className="text-[#D9A62E] dark:text-amber-400">KS Hub</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white font-semibold">KS Hub</strong> is an international digital knowledge marketplace developed and maintained by <strong className="text-slate-900 dark:text-white font-semibold">Karya Saarthi</strong>. We connect ambitious students, researchers, developers, and global creators into a transparent, verified, and high-trust ecosystem.
          </p>

          {/* Floating Glass Stat Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <Globe size={12} className="text-teal-600 dark:text-teal-400" />
              {formatNumber(195)}+ Countries
            </span>
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
              {formatNumber(100)}% KYC Verified
            </span>
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <LockIcon size={12} className="text-amber-600 dark:text-amber-400" />
              Escrow Protected
            </span>
          </div>
        </div>
      </div>

      {/* 2. Brand Visual Banner Card */}
      <div className="relative rounded-3xl overflow-hidden bg-[#F1F5F9] dark:bg-slate-900/85 dark:backdrop-blur-xl p-8 sm:p-14 text-[#0F172A] dark:text-white shadow-sm dark:shadow-2xl dark:shadow-black/30 mb-20 border border-[#E2E8F0] dark:border-slate-800/90 hover:border-teal-500/50 transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-teal-500 bg-white dark:bg-slate-800/80 shadow-md">
              <Image
                src="/images/ks-hub-logo.jpg"
                alt="KS Hub Logo"
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0F172A] dark:text-white">Our Mission &amp; Purpose</h2>
              <p className="text-xs text-teal-700 dark:text-teal-300 font-semibold">Democratizing Knowledge • Protecting Creator Rights</p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed pt-2">
            Millions of brilliant university theses, deep technical codebases, and innovative models sit idle on hard drives after graduation or project delivery. Karya Saarthi built KS Hub to give that intellectual work a second life — enabling creators to monetize their knowledge while empowering global buyers with peer-reviewed, production-ready digital assets.
          </p>
        </div>
        <div className="rounded-2xl border border-teal-200/70 dark:border-teal-500/20 bg-white/80 dark:bg-slate-950/45 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-5">
            <ShieldCheck size={18} className="text-teal-600 dark:text-teal-400" />
            A marketplace built on trust
          </div>
          <ul className="space-y-4">
            {[
              'Verified creators and quality-reviewed listings',
              'Escrow-backed checkout and protected delivery',
              'Clear creator earnings with a 90% revenue share',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>

      {/* 3. Core Pillars Grid */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span
            className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-block bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400"
          >
            Core Commitments
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
            Why the World Trusts KS Hub
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-slate-800/80 flex items-center justify-center text-[#0E9E83] dark:text-teal-400 mb-5">
              <ShieldCheck size={26} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Quality &amp; Plagiarism Audit</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every project undergoes verification before going live to guarantee valid code, academic originality, and safe file delivery.
            </p>
          </div>

          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-slate-800/80 flex items-center justify-center text-[#D9A62E] dark:text-amber-400 mb-5">
              <Award size={26} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{formatNumber(90)}% Creator Revenue</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We reward original creators with one of the industry&apos;s most generous payouts, retaining only 10% for platform facilitation.
            </p>
          </div>

          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800/80 flex items-center justify-center text-[#0B2545] dark:text-cyan-400 mb-5">
              <Lock size={26} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Escrow Protected Checkout</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Funds are held safely in escrow custody until buyers download, test, and verify their purchased digital deliverables.
            </p>
          </div>

          <div className="card-elevated p-7 h-full flex flex-col animate-fade-in-up">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-slate-800/80 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-5">
              <Globe size={26} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{formatNumber(195)} Countries Supported</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Global multi-currency checkout (INR, USD, EUR, GBP, AED, etc.) with real-time conversion and international localization.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Platform Stats — Light Bento Grid */}
      <div className="mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 hover:border-teal-500/50 transition-all duration-300 flex flex-col items-center text-center">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 to-emerald-400" aria-hidden="true" />
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 flex items-center justify-center mb-4">
              <Globe size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">{formatNumber(195)}+</p>
            <span className="text-xs text-slate-400 dark:text-slate-400 font-semibold uppercase tracking-wider mt-1">Countries Supported</span>
          </div>

          <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 hover:border-teal-500/50 transition-all duration-300 flex flex-col items-center text-center">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" aria-hidden="true" />
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <TrendingUp size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400">{formatNumber(90)}%</p>
            <span className="text-xs text-slate-400 dark:text-slate-400 font-semibold uppercase tracking-wider mt-1">Creator Payout</span>
          </div>

          <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 hover:border-teal-500/50 transition-all duration-300 flex flex-col items-center text-center">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 to-orange-400" aria-hidden="true" />
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <ShieldCheck size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-amber-500 dark:text-amber-400">{formatNumber(100)}%</p>
            <span className="text-xs text-slate-400 dark:text-slate-400 font-semibold uppercase tracking-wider mt-1">Escrow Protected</span>
          </div>

          <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 hover:border-teal-500/50 transition-all duration-300 flex flex-col items-center text-center">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-violet-400" aria-hidden="true" />
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4">
              <Headphones size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">{formatNumber(24)}/7</p>
            <span className="text-xs text-slate-400 dark:text-slate-400 font-semibold uppercase tracking-wider mt-1">Support</span>
          </div>
        </div>
      </div>

      {/* 5. Bottom Call to Action — Luminous Light Glass Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 dark:from-emerald-950/20 dark:via-slate-900/80 dark:to-teal-950/20 border border-emerald-200/70 dark:border-emerald-950/30 p-10 md:p-14 text-center shadow-lg shadow-emerald-900/5 dark:shadow-xl">
        {/* Architectural dot grid overlay */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        {/* Ambient radial glow blobs */}
        <div className="pointer-events-none absolute -top-16 -left-10 w-64 h-64 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-teal-200/30 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 bg-white border border-emerald-200 text-emerald-700 dark:bg-slate-800/80 dark:border-emerald-950/30 dark:text-emerald-400 text-xs font-semibold px-3.5 py-1 rounded-full shadow-xs mb-5">
            ✨ GLOBAL RESEARCH &amp; CODE ECOSYSTEM
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Join Karya Saarthi&apos;s Knowledge Movement
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-base md:text-lg mb-8">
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
              className="bg-white hover:bg-slate-50 text-slate-800 dark:bg-slate-800/80 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-white/20 border border-slate-200/90 font-semibold px-7 py-3.5 rounded-full shadow-xs hover:border-emerald-300 transition-all"
            >
              How It Works
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
