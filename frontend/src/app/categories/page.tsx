'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Code2,
  Layers,
  Cpu,
  Briefcase,
  Palette,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Globe,
  Lock,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import ProjectCard from '@/components/project/ProjectCard';
import PageBackHeader from '@/components/layout/PageBackHeader';
import AnimatedHeroBackdrop from '@/components/ui/AnimatedHeroBackdrop';
import HeroGraphicBackground from '@/components/ui/HeroGraphicBackground';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

type Group = 'all' | 'cs' | 'fullstack' | 'academic' | 'business' | 'engineering' | 'design';

const TABS: { id: Group; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'cs', label: 'Computer Science & AI' },
  { id: 'fullstack', label: 'Full-Stack Codebases' },
  { id: 'academic', label: 'Academic Theses' },
  { id: 'business', label: 'Business & Finance' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'UI/UX Design' },
];

const CATEGORIES: {
  slug: string;
  href: string;
  group: Group;
  title: string;
  desc: string;
  count: string;
  icon: any;
  tint: string;
  text: string;
}[] = [
  {
    slug: 'tech-coding',
    href: '/category/tech-coding',
    group: 'cs',
    title: 'Computer Science & AI',
    desc: 'Deep Learning, LLMs, Python/PyTorch theses & production models.',
    count: '140+ Resources',
    icon: Code2,
    tint: 'bg-emerald-50 dark:bg-emerald-500/10',
    text: 'text-emerald-600 dark:text-emerald-300',
  },
  {
    slug: 'tech-coding',
    href: '/category/tech-coding',
    group: 'fullstack',
    title: 'Full-Stack Web & SaaS',
    desc: 'Next.js, React, Node.js production boilerplates & starter kits.',
    count: '320+ Resources',
    icon: Layers,
    tint: 'bg-blue-50 dark:bg-blue-500/10',
    text: 'text-blue-600 dark:text-blue-300',
  },
  {
    slug: 'tech-coding',
    href: '/category/tech-coding',
    group: 'engineering',
    title: 'Electronics & Engineering',
    desc: 'MATLAB, IoT, antenna & embedded systems research & code.',
    count: '85+ Resources',
    icon: Cpu,
    tint: 'bg-amber-50 dark:bg-amber-500/10',
    text: 'text-amber-600 dark:text-amber-300',
  },
  {
    slug: 'business',
    href: '/category/business',
    group: 'business',
    title: 'Business & Management',
    desc: 'MBA dissertations, financial models & real-world case studies.',
    count: '210+ Resources',
    icon: Briefcase,
    tint: 'bg-violet-50 dark:bg-violet-500/10',
    text: 'text-violet-600 dark:text-violet-300',
  },
  {
    slug: 'design',
    href: '/category/design',
    group: 'design',
    title: 'UI Kits & Design Systems',
    desc: 'Figma components, Tailwind templates & production UI kits.',
    count: '95+ Resources',
    icon: Palette,
    tint: 'bg-rose-50 dark:bg-rose-500/10',
    text: 'text-rose-600 dark:text-rose-300',
  },
  {
    slug: 'research',
    href: '/category/research',
    group: 'academic',
    title: 'Peer-Reviewed Research Papers',
    desc: 'IEEE / Springer formatted preprints & verified publications.',
    count: '480+ Resources',
    icon: FlaskConical,
    tint: 'bg-teal-50 dark:bg-teal-500/10',
    text: 'text-teal-600 dark:text-teal-300',
  },
];

const FEATURED = [
  {
    id: 'f1',
    slug: 'nextjs-saas-boilerplate',
    title: 'Production Next.js 14 SaaS Boilerplate',
    price: 2499,
    isFree: false,
    fileSize: '12.4 MB',
    category: { name: 'Full-Stack Codebases' },
    creator: { name: 'Arjun Mehta', avatar: 'https://i.pravatar.cc/80?img=12', verified: true },
    tags: ['NEXT.JS', 'TYPESCRIPT', 'STRIPE'],
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60'],
    plagiarismFree: true,
  },
  {
    id: 'f2',
    slug: 'pytorch-llm-thesis',
    title: 'PyTorch LLM Fine-Tuning — IEEE Thesis',
    price: 1499,
    isFree: false,
    fileSize: '8.1 MB',
    category: { name: 'Computer Science & AI' },
    creator: { name: 'Dr. Sana Kapoor', avatar: 'https://i.pravatar.cc/80?img=47', verified: true },
    tags: ['PYTHON', 'PYTORCH', 'IEEE PDF'],
    images: ['https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60'],
    plagiarismFree: true,
  },
  {
    id: 'f3',
    slug: 'mba-financial-model',
    title: 'MBA Venture Valuation & Financial Model',
    price: 999,
    isFree: false,
    fileSize: '4.6 MB',
    category: { name: 'Business & Management' },
    creator: { name: 'Rohan Desai', avatar: 'https://i.pravatar.cc/80?img=33', verified: true },
    tags: ['EXCEL', 'FINANCE', 'CASE STUDY'],
    images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=60'],
    plagiarismFree: true,
  },
  {
    id: 'f4',
    slug: 'tailwind-ui-kit',
    title: 'Premium Tailwind UI Kit — 200 Components',
    price: 0,
    isFree: true,
    fileSize: '6.3 MB',
    category: { name: 'UI Kits & Design Systems' },
    creator: { name: 'Meera Nair', avatar: 'https://i.pravatar.cc/80?img=44', verified: true },
    tags: ['FIGMA', 'TAILWIND', 'REACT'],
    images: ['https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=60'],
    plagiarismFree: true,
  },
];

export default function CategoriesPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<Group>('all');
  const [sort, setSort] = useState('Trending');
  const [plagiarismOnly, setPlagiarismOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const visibleCategories = useMemo(
    () => (activeTab === 'all' ? CATEGORIES : CATEGORIES.filter(c => c.group === activeTab)),
    [activeTab]
  );

  const featured = useMemo(() => {
    let list = [...FEATURED];
    if (sort === 'Price: Low to High') list.sort((a, b) => a.price - b.price);
    else if (sort === 'Top Rated') list.sort((a, b) => Number(b.plagiarismFree) - Number(a.plagiarismFree));
    else if (sort === 'Newest') list.reverse();
    if (plagiarismOnly) list = list.filter(p => p.plagiarismFree);
    if (verifiedOnly) list = list.filter(p => p.creator?.verified);
    return list;
  }, [sort, plagiarismOnly, verifiedOnly]);

  return (
    <div className="container-page section-space">
      <PageBackHeader title="Marketplace Categories" />
      {/* Hero with Animated Backdrop */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-50 via-white to-slate-50/50 dark:from-[#081E37] dark:via-[#0B2545] dark:to-[#081E37] border-b border-gray-100 dark:border-white/5 transition-colors py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 mb-10">
        <AnimatedHeroBackdrop variant="default" className="absolute inset-0 -z-10" />
        <HeroGraphicBackground className="absolute inset-0 -z-10" />
        <HeroOrbitalGrid className="absolute inset-0 -z-10" />
        <div className="relative max-w-2xl mx-auto text-center">
          {/* Animated Pill Badge */}
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 bg-teal-500/12 text-teal-700 dark:text-teal-300 border border-teal-500/25 shadow-sm animate-in fade-in zoom-in-95 duration-300">
            <Sparkles size={12} /> {t('cat.badge', 'Marketplace Taxonomy')}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight mb-4">
            {t('cat.title', 'Marketplace Categories')}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300">
            {t('cat.subtitle', 'Explore specialized digital knowledge disciplines across computer science, business, engineering, and creative design.')}
          </p>

          {/* Floating Glass Stat Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <Globe size={12} className="text-teal-600 dark:text-teal-400" />
              6 Domains
            </span>
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
              Verified Assets
            </span>
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <Lock size={12} className="text-amber-600 dark:text-amber-400" />
              Secure Access
            </span>
          </div>
        </div>
      </div>

      {/* Filter & Sort control bar */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setPlagiarismOnly(v => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                plagiarismOnly
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-700'
                  : 'bg-white text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
              }`}
            >
              <ShieldCheck size={13} /> Plagiarism Checked
            </button>
            <button
              onClick={() => setVerifiedOnly(v => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                verifiedOnly
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-700'
                  : 'bg-white text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
              }`}
            >
              <CheckCircle2 size={13} /> Verified Authors
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Sort:
            </label>
            <select
              id="sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500"
            >
              <option>Trending</option>
              <option>Newest</option>
              <option>Top Rated</option>
              <option>Price: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {visibleCategories.map(cat => (
          <Link
            key={cat.title}
            href={cat.href}
            className="card-elevated group p-6 flex flex-col justify-between h-full animate-fade-in-up"
          >
            <div>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-105 ${cat.tint}`}>
                <cat.icon size={26} className={cat.text} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors mb-2">
                {cat.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5 line-clamp-2">{cat.desc}</p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{cat.count}</span>
              <span className="text-xs font-bold flex items-center gap-1 text-emerald-600 dark:text-emerald-300 group-hover:translate-x-1 transition-transform">
                Explore <ArrowRight size={13} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Trending in Marketplace */}
      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          Trending in Marketplace
        </h2>
        <Link href="/trending" className="text-sm font-bold text-emerald-600 hover:text-emerald-500 dark:text-emerald-300 flex items-center gap-1">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      {featured.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(p => (
            <ProjectCard key={p.id} project={p as any} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-12 text-center text-slate-400">
          No resources match these filters.
        </div>
      )}
    </div>
  );
}