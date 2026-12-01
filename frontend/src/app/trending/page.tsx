'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, Download, Sparkles, ArrowRight, Flame } from 'lucide-react';
import ProjectCard from '@/components/project/ProjectCard';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { API_BASE_URL } from '@/lib/api';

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

export default function TrendingPage() {
  const [trending, setTrending] = useState<any[]>(fallbackTrending);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}/projects/trending`)
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setTrending(data.data);
        } else {
          setTrending(fallbackTrending);
        }
      })
      .catch(() => {
        setTrending(fallbackTrending);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="relative isolate overflow-hidden">
    <HeroOrbitalGrid />
    <div className="relative z-10 max-w-[1640px] mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <span
          className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400"
        >
          <Flame size={14} /> Hot &amp; Popular
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-3">
          Trending Resources
        </h1>
        <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
          The most downloaded research papers, open-source codebases, and templates across KS Hub this week.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-gray-100 dark:bg-slate-800/30 animate-pulse border border-gray-200 dark:border-white/10" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
    </main>
  );
}
