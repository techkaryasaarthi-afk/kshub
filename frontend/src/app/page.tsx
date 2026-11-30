'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Code2,
  Briefcase,
  Palette,
  FlaskConical,
  Download,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Zap,
  CheckCircle2,
  Layers,
  FileText,
  Terminal,
  Cpu,
  Globe,
  Lock,
} from 'lucide-react';
import { ApiService } from '../services/api.service';
import ProjectCard from '@/components/project/ProjectCard';
import { useLanguage } from '@/context/LanguageContext';
import AnimatedHeroBackdrop from '@/components/ui/AnimatedHeroBackdrop';
import HeroGraphicBackground from '@/components/ui/HeroGraphicBackground';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

const initialCategories = [
  { id: '1', name: 'Academic', slug: 'academic', description: 'Theses, college coursework, assignments, and curriculum resources', icon: 'BookOpen', count: 1 },
  { id: '2', name: 'Tech & Coding', slug: 'tech-coding', description: 'Production-ready software, scripts, APIs, web and mobile apps', icon: 'Code2', count: 1 },
  { id: '3', name: 'Business', slug: 'business', description: 'Market research, pitch decks, financial models, and strategic plans', icon: 'Briefcase', count: 1 },
  { id: '4', name: 'Design', slug: 'design', description: 'UI/UX kits, 3D assets, vector illustrations, and brand identity templates', icon: 'Palette', count: 1 },
  { id: '5', name: 'Research Papers', slug: 'research', description: 'Peer-reviewed style preprints, technical whitepapers, and scientific surveys', icon: 'FlaskConical', count: 1 },
];

const categoryIcons: Record<string, any> = {
  academic: BookOpen,
  'tech-coding': Code2,
  business: Briefcase,
  design: Palette,
  research: FlaskConical,
};

// Fallback curated trending items if backend has no items yet
const fallbackTrending = [
  {
    id: 'f1',
    title: 'Deep Learning for Lung Cancer CT Scan Detection Thesis',
    slug: 'deep-learning-lung-cancer-detection',
    shortDescription: 'Complete M.Tech thesis with full PyTorch source code, IEEE compliant format, and 98.4% validation accuracy model weights.',
    price: 1499,
    isFree: false,
    downloadsCount: 248,
    fileType: 'PDF + ZIP',
    fileSize: '45 MB',
    category: { name: 'Academic & Theses', slug: 'academic' },
    creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
  },
  {
    id: 'f2',
    title: 'Enterprise Next.js 16 Multi-Tenant SaaS Boilerplate',
    slug: 'enterprise-nextjs-saas-boilerplate',
    shortDescription: 'Production-ready full-stack boilerplate featuring Prisma ORM, Stripe/Razorpay billing, RBAC, and Tailwind v4 dashboard.',
    price: 2499,
    isFree: false,
    downloadsCount: 512,
    fileType: 'SOURCE CODE (ZIP)',
    fileSize: '28 MB',
    category: { name: 'Tech & Coding', slug: 'tech-coding' },
    creator: { id: 'c2', name: 'Aarav Patel', kycStatus: 'VERIFIED' },
  },
  {
    id: 'f3',
    title: 'FinTech Investment Banking Valuation & Financial Model',
    slug: 'fintech-financial-valuation-model',
    shortDescription: 'Dynamic 3-statement financial model with DCF, LBO valuation templates, and investor pitch deck for seed-stage startups.',
    price: 999,
    isFree: false,
    downloadsCount: 189,
    fileType: 'EXCEL + PPTX',
    fileSize: '18 MB',
    category: { name: 'Business', slug: 'business' },
    creator: { id: 'c3', name: 'Priya Singhania', kycStatus: 'VERIFIED' },
  },
  {
    id: 'f4',
    title: 'Fintech NeoBank Mobile App UI Kit & Design System',
    slug: 'fintech-neobank-ui-kit',
    shortDescription: '120+ mobile screens, auto-layout 5.0, dark & light mode tokens, and complete prototyping animations built for Figma.',
    price: 0,
    isFree: true,
    downloadsCount: 840,
    fileType: 'FIGMA FILE',
    fileSize: '62 MB',
    category: { name: 'Design', slug: 'design' },
    creator: { id: 'c4', name: 'Rohan Mehta', kycStatus: 'VERIFIED' },
  },
];

export default function HomePage() {
  const { t, formatNumber } = useLanguage();
  const [categories, setCategories] = useState<any[]>(initialCategories);
  const [trending, setTrending] = useState<any[]>(fallbackTrending);

  useEffect(() => {
    // Fetch live categories from backend
    ApiService.getCategories().then(data => {
      if (data && data.length > 0) {
        setCategories(data);
      }
    }).catch(() => {});

    // Fetch live trending projects from backend
    ApiService.getTrendingProjects().then(res => {
      if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
        setTrending(res.data);
      } else {
        setTrending(fallbackTrending);
      }
    }).catch(() => {
      setTrending(fallbackTrending);
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* ============================================================ */}
      {/* 1. Hero Section: 2-Column with 3D/Visual Graphic Showcase   */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <AnimatedHeroBackdrop variant="default" className="absolute inset-0 -z-10" />
        <HeroGraphicBackground className="absolute inset-0 -z-10" />
        <HeroOrbitalGrid className="absolute inset-0 -z-10" />
        <div className="relative max-w-[1640px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Brand Endorsement & Value Proposition (Span 7) */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Endorsement Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-[#0E9E83]/10 text-[#0E9E83] dark:text-[#00E5FF] border border-[#0E9E83]/20 dark:border-[#00E5FF]/30 shadow-xs">
              <Sparkles size={14} className="shrink-0" />
              <span>A product by Karya Saarthi • Empowering Your Next Big Step</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B2545] dark:text-white tracking-tight leading-[1.12]">
              {t('hero.title_part1', 'Discover, Build & Monetize')}{' '}
              <span className="animate-gradient-x bg-gradient-to-r from-teal-600 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
                {t('hero.title_highlight', 'Digital Knowledge')}
              </span>{' '}
              on <span className="text-[#D9A62E]">KS Hub</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {t(
                'hero.subtitle',
                'The premier knowledge marketplace created by Karya Saarthi for university thesis research, production-ready code repositories, peer-reviewed scientific papers, and professional design systems.'
              )}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/explore"
                className="px-7 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg transition-transform hover:-translate-y-0.5 flex items-center gap-2"
                style={{ background: '#0E9E83' }}
              >
                <span>{t('hero.cta_explore', 'Explore All Projects')}</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/become-a-seller"
                className="px-7 py-3.5 rounded-xl font-bold text-sm text-[#0B2545] dark:text-white border-2 border-[#0B2545] dark:border-white/20 hover:bg-gray-100/60 dark:hover:bg-white/10 transition-colors"
              >
                {t('hero.cta_sell', 'Become a Creator')}
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-5 text-xs text-gray-500 dark:text-gray-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-[#0E9E83] dark:text-[#00E5FF]" /> Plagiarism Checked
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-[#0E9E83] dark:text-[#00E5FF]" /> Instant Source Downloads
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-[#0E9E83] dark:text-[#00E5FF]" /> KYC Verified Creators
              </span>
            </div>

            {/* Floating Glass Stat Pills */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
                <Globe size={12} className="text-teal-600 dark:text-teal-400" />
                195+ Countries
              </span>
              <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
                <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
                100% KYC Verified
              </span>
              <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
                <Lock size={12} className="text-amber-600 dark:text-amber-400" />
                Escrow Protected
              </span>
            </div>
          </div>

          {/* Right Column: Premium Visual Graphic Showcase (Span 5) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Background Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#14F195]/20 via-[#00E5FF]/20 to-[#3B82F6]/20 rounded-3xl blur-2xl opacity-70 -z-10" />

              {/* Central Marketplace Product Visual Card */}
                <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-2xl overflow-hidden transition-transform hover:scale-[1.01] duration-300">
                
                  {/* Visual Header / Mockup Banner */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-900">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      poster="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&auto=format&fit=crop&q=80"
                      className="h-full w-full object-[78%_center] scale-[1.55] origin-right"
                    >
                      <source src="/videos/hero-preview.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    
                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-white/95 dark:bg-slate-800/90 text-slate-900 dark:text-white backdrop-blur-sm border border-slate-200/80 dark:border-slate-700 shadow-xs">
                        Academic Thesis &amp; Code
                      </span>
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-white/95 dark:bg-slate-800/90 text-slate-900 dark:text-white backdrop-blur-sm border border-slate-200/80 dark:border-slate-700 shadow-xs">
                        Sample Preview
                      </span>
                    </div>

                    {/* Sample Preview Watermark */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[10px] font-bold">
                      <span className="bg-[#0E9E83]/90 px-2 py-0.5 rounded backdrop-blur-sm">
                        PYTHON • PYTORCH • IEEE PDF
                      </span>
                      <span className="bg-white/95 dark:bg-slate-800/90 text-slate-800 px-2 py-0.5 rounded border border-slate-200/80 dark:border-slate-700 backdrop-blur-sm shadow-xs">
                        SAMPLE PREVIEW
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#0D9488] text-white flex items-center justify-center text-[10px] font-bold">
                        RS
                      </div>
                      <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                        Dr. Rajesh Sharma
                      </span>
                      <CheckCircle2 size={13} className="text-[#0E9E83]" />
                    </div>
                    <span className="text-[10px] font-extrabold text-[#0E9E83] bg-teal-50 dark:bg-teal-950/60 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
                      Verified Author
                    </span>
                  </div>

                  <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug">
                    Deep Learning for Lung Cancer CT Scan Detection Thesis
                  </h3>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-white/10">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">Instant Price</span>
                      <span className="text-xl font-black text-[#0B2545] dark:text-white">
                        ₹1,499
                      </span>
                    </div>

                    <Link
                      href="/project/deep-learning-lung-cancer-detection"
                      className="px-4 py-2 rounded-xl text-xs font-bold text-black bg-[#FFB800] hover:bg-[#FFA500] shadow transition-transform hover:scale-105 flex items-center gap-1.5"
                    >
                      <Zap size={13} className="fill-black" />
                      <span>Instant Access</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Pill 1: University Thesis */}
              <div className="absolute -top-3 -right-3 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white dark:bg-[#07172C] border border-gray-200 dark:border-white/15 shadow-xl text-xs font-bold text-gray-800 dark:text-white animate-bounce-subtle">
                <span className="text-amber-500 text-sm">🎓</span>
                <span>University Approved Theses</span>
              </div>

              {/* Floating Pill 2: Plagiarism Free Guarantee */}
              <div className="absolute -bottom-4 -left-3 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0D9488] text-white border border-white/20 shadow-2xl text-xs font-bold">
                <ShieldCheck size={16} className="text-[#00E5FF]" />
                <span>100% Plagiarism Free Guarantee</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. Categories Grid                                           */}
      {/* ============================================================ */}
      <section className="py-14 sm:py-16 px-4 max-w-[1640px] mx-auto w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
              {t('cat.title', 'Browse by Category')}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t('cat.subtitle', 'Explore specialized academic research, production software, and verified creative resources')}
            </p>
          </div>
<Link
              href="/categories"
              className="text-sm font-bold flex items-center gap-1 text-[#0E9E83] dark:text-teal-400 hover:underline"
            >
            <span>{t('cat.browse', 'View all categories')}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat: any) => {
            const Icon = categoryIcons[cat.slug] || BookOpen;
            return (
              <Link
                key={cat.id || cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-white dark:bg-slate-900/85 dark:backdrop-blur-xl rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 text-left h-full flex flex-col justify-between shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] dark:shadow-xl hover:border-teal-500/60 hover:shadow-xl hover:shadow-teal-500/15 hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors bg-teal-50/80 dark:bg-teal-500/15"
                >
                  <Icon size={20} className="text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-[#0E9E83] transition-colors text-sm">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
                <span className="inline-block mt-3 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {cat._count?.projects ?? cat.count ?? 12}+ resources
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. Trending Digital Resources (Professional Marketplace Grid) */}
      {/* ============================================================ */}
      <section className="py-14 sm:py-16 px-4 bg-slate-50/60 dark:bg-[#061528]/60 bg-grid-animated w-full border-t border-gray-100 dark:border-white/5 transition-colors">
          <div className="max-w-[1640px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0E9E83] bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 rounded-md mb-2 border border-teal-200 dark:border-teal-800">
                <Sparkles size={12} />
                <span>Curated Knowledge Assets</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
                {t('section.trending', 'Trending Digital Resources')}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Top rated theses, software repositories, and design kits on KS Hub this week
              </p>
            </div>
            
            <Link
              href="/trending"
              className="text-sm font-bold flex items-center gap-1 text-[#0E9E83] dark:text-teal-400 hover:underline shrink-0"
            >
              <span>See all trending</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Cards Grid with Professional Thumbnail Images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((project: any) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. Why KS Hub — Asymmetric Bento Grid                        */}
      {/* ============================================================ */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-[1640px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge-pill bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700 mb-3">
              <Sparkles size={12} /> The KS Hub Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Why creators &amp; buyers trust KS Hub
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large feature tile (spans 1 col on mobile, 1 on md but taller) */}
            <div className="relative overflow-hidden md:row-span-2 p-6 sm:p-7 rounded-2xl border border-teal-500/40 bg-gradient-to-br from-[#0B2545] via-[#0B2545] to-[#0E3B36] shadow-xl flex flex-col justify-between animate-fade-in-up">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-300 p-3.5 flex items-center justify-center mb-5 ring-1 ring-emerald-400/40">
                <ShieldCheck size={28} />
              </div>
              <div>
                <span className="inline-block bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 shadow-sm">
                  100% VERIFIED QUALITY
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  100% Plagiarism-Checked &amp; Peer-Verified
                </h3>
                <p className="text-slate-200 text-sm leading-relaxed mb-5">
                  Every thesis, research paper, and codebase undergoes strict originality screening and technical validation before listing — ensuring zero duplicate or broken files.
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-2 text-sm text-slate-100">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    Turnitin / Plagiarism Report Included
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-100">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    Compiled &amp; Tested Source Code
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-100">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    Instant Refund Guarantee
                  </li>
                </ul>
              </div>
            </div>

            <div className="card-elevated p-7 animate-fade-in-up">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-[#F59E0B] mb-5">
                <Zap size={26} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-2">Instant Source Downloads</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Get clean ZIP archives, PDFs, and Figma files the second checkout completes.
              </p>
            </div>

            <div className="card-elevated p-7 animate-fade-in-up">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-300 mb-5">
                <CheckCircle2 size={26} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-2">KYC Verified Creators</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Real, identity-verified authors — no anonymous or unverified sellers.
              </p>
            </div>

            <div className="card-elevated p-7 md:col-span-2 animate-fade-in-up">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-600 dark:text-violet-300 shrink-0">
                  <Globe size={26} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-1">Global 195-Country Payouts</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Multi-currency checkout and international creator payouts across 195+ countries with real-time conversion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
