'use client';

import Link from 'next/link';
import { Search, ShoppingBag, Download, Upload, DollarSign, Globe, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import PageBackHeader from '@/components/layout/PageBackHeader';
import AnimatedHeroBackdrop from '@/components/ui/AnimatedHeroBackdrop';
import HeroGraphicBackground from '@/components/ui/HeroGraphicBackground';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

export default function HowItWorksPage() {
  const { t, formatNumber } = useLanguage();
  return (
    <div className="container-page section-space scroll-mt-28">
      <PageBackHeader title="How It Works" />
      {/* Hero Section with Animated Backdrop */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-50 via-white to-slate-50/50 dark:from-[#081E37] dark:via-[#0B2545] dark:to-[#081E37] border-b border-gray-100 dark:border-white/5 transition-colors py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 mb-16">
        <AnimatedHeroBackdrop variant="tech" className="absolute inset-0 -z-10" />
        <HeroGraphicBackground className="absolute inset-0 -z-10" />
        <HeroOrbitalGrid className="absolute inset-0 -z-10" />
        <div className="relative max-w-3xl mx-auto text-center">
          {/* Animated Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-teal-500/12 text-teal-700 dark:text-teal-300 border border-teal-500/25 shadow-sm mb-4 animate-in fade-in zoom-in-95 duration-300">
            <Sparkles size={14} className="shrink-0" />
            <span>Platform Guide • 3 Simple Steps</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-4">
            How <span className="text-[#D9A62E]">KS Hub</span> Works
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-800 dark:text-white">KS Hub</strong> is an international digital knowledge marketplace project created by <strong className="text-slate-800 dark:text-white">Karya Saarthi</strong>. We connect researchers, developers, students, and businesses in a transparent, verified global ecosystem.
          </p>

          {/* Interactive Visual Step-Flow Preview Bar */}
          <div className="mt-8 hidden md:flex items-center justify-center gap-2">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm">
              <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center">1</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Discover</span>
            </div>
            <span className="text-slate-300 dark:text-slate-600">→</span>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">2</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Verify Sample</span>
            </div>
            <span className="text-slate-300 dark:text-slate-600">→</span>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm">
              <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-bold flex items-center justify-center">3</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Instant Access</span>
            </div>
          </div>
        </div>
      </div>

      {/* For Buyers Section */}
      <div className="mb-20">
        <div className="border-b border-gray-200 dark:border-white/10 pb-4 mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#0B2545] dark:text-white">For Knowledge Seekers &amp; Buyers</h2>
            <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">Acquiring research, source code, and design templates in 3 simple steps</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-elevated p-6 h-full flex flex-col animate-fade-in-up">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white mb-6 shadow-sm"
              style={{ background: '#0D9488' }}
            >
              <Search size={22} className="text-white stroke-white" />
            </div>
            <span className="text-xs font-bold text-[#0E9E83] dark:text-teal-400 uppercase tracking-wider">Step {formatNumber(1)}</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-2">Search &amp; Filter</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Use our prominent search bar or explore curated categories to discover university theses, production Next.js repositories, or financial models.
            </p>
          </div>

          <div className="card-elevated p-6 h-full flex flex-col animate-fade-in-up">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white mb-6 shadow-sm"
              style={{ background: '#0D9488' }}
            >
              <ShoppingBag size={22} className="text-white stroke-white" />
            </div>
            <span className="text-xs font-bold text-[#0E9E83] dark:text-teal-400 uppercase tracking-wider">Step {formatNumber(2)}</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-2">Review &amp; Purchase</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Examine detailed specifications, creator credentials, and community reviews. Complete secure one-click checkout via UPI, Cards, NetBanking, or Wallet.
            </p>
          </div>

          <div className="card-elevated p-6 h-full flex flex-col animate-fade-in-up">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white mb-6 shadow-sm"
              style={{ background: '#0D9488' }}
            >
              <Download size={22} className="text-white stroke-white" />
            </div>
            <span className="text-xs font-bold text-[#0E9E83] dark:text-teal-400 uppercase tracking-wider">Step {formatNumber(3)}</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-2">Instant Download</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Access clean zip archives, PDFs, and Figma assets immediately with permanent download links available on your dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* For Creators Section */}
      <div className="mb-20">
        <div className="border-b border-gray-200 dark:border-white/10 pb-4 mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#0B2545] dark:text-white">For Creators &amp; Authors</h2>
            <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">Turn your hard-earned research, software, and designs into passive income</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-elevated p-6 h-full flex flex-col animate-fade-in-up">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white mb-6 shadow-sm"
              style={{ background: '#0E9E83' }}
            >
              <Upload size={22} />
            </div>
            <span className="text-xs font-bold text-[#D9A62E] dark:text-amber-400 uppercase tracking-wider">Phase {formatNumber(1)}</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-2">Publish Project</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Upload your completed codebases, academic research, or business models with documentation and tags using our Creator Studio.
            </p>
          </div>

          <div className="card-elevated p-6 h-full flex flex-col animate-fade-in-up">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white mb-6 shadow-sm"
              style={{ background: '#0E9E83' }}
            >
              <Globe size={22} />
            </div>
            <span className="text-xs font-bold text-[#D9A62E] dark:text-amber-400 uppercase tracking-wider">Phase {formatNumber(2)}</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-2">Global Distribution</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Your resource is indexed globally across KS Hub and made available in multi-currency (INR, USD, EUR) to buyers worldwide.
            </p>
          </div>

          <div className="card-elevated p-6 h-full flex flex-col animate-fade-in-up">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white mb-6 shadow-sm"
              style={{ background: '#0E9E83' }}
            >
              <DollarSign size={22} />
            </div>
            <span className="text-xs font-bold text-[#D9A62E] dark:text-amber-400 uppercase tracking-wider">Phase {formatNumber(3)}</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-2">Keep {formatNumber(90)}% Revenue</h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
              Receive automatic wallet credits with transparent 90/10 revenue share and direct bank transfer withdrawals.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="rounded-3xl p-8 sm:p-12 text-center text-[#0F172A] dark:text-slate-100 shadow-sm bg-[#F1F5F9] dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Ready to Join the Global Knowledge Exchange?</h2>
        <p className="text-sm text-[#475569] dark:text-slate-300 max-w-xl mx-auto mb-8">
          Whether you want to explore groundbreaking thesis work or monetize your software projects, Karya Saarthi is your platform.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/explore"
            className="px-8 py-3.5 rounded-full font-bold text-white text-sm"
            style={{ background: '#0E9E83' }}
          >
            Start Exploring
          </Link>
          <Link
            href="/become-a-seller"
            className="px-8 py-3.5 rounded-full font-bold text-sm bg-white dark:bg-slate-800/80 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-white/20 border border-[#CBD5E1] text-[#0F172A] hover:bg-slate-50 transition-colors"
          >
            Become a Seller
          </Link>
        </div>
      </div>
    </div>
  );
}
