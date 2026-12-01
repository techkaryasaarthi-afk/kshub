'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, Star, Download, Sparkles, BookOpen, ArrowUpDown } from 'lucide-react';
import ProjectCard from '@/components/project/ProjectCard';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { API_BASE_URL } from '@/lib/api';

const fallbackProjects = [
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

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialSort = searchParams.get('sort') || 'newest';
  const initialCategory = searchParams.get('category') || 'all';
  const isFreeOnly = searchParams.get('filter') === 'free';

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [onlyFree, setOnlyFree] = useState<boolean>(isFreeOnly);
  const [projects, setProjects] = useState<any[]>(fallbackProjects);
  const [loading, setLoading] = useState(false);

  const categories = [
    { label: 'All Resources', slug: 'all' },
    { label: 'Academic', slug: 'academic' },
    { label: 'Tech & Coding', slug: 'tech-coding' },
    { label: 'Business', slug: 'business' },
    { label: 'Design', slug: 'design' },
    { label: 'Research Papers', slug: 'research' },
  ];

  useEffect(() => {
    fetchProjects();
  }, [selectedCategory, sortBy, onlyFree]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      let url = `${API_BASE_URL}/projects?sort=${sortBy}`;
      if (selectedCategory !== 'all') {
        url += `&category=${selectedCategory}`;
      }
      if (onlyFree) {
        url += `&isFree=true`;
      }
      if (search.trim()) {
        url += `&search=${encodeURIComponent(search.trim())}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      if (data.success && data.data?.projects && data.data.projects.length > 0) {
        setProjects(data.data.projects);
      } else {
        setProjects(fallbackProjects);
      }
    } catch {
      setProjects(fallbackProjects);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProjects();
  };

  return (
    <main className="relative isolate overflow-hidden">
    <HeroOrbitalGrid />
    <div className="relative z-10 max-w-[1640px] mx-auto px-4 sm:px-8 py-10">
      {/* Header Banner */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
          Explore Digital Knowledge
        </h1>
        <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm sm:text-base">
          Discover verified academic projects, production software repositories, research theses, and design systems.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white dark:bg-[#081E37] p-4 sm:p-5 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm mb-8 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by keywords, subject, tech stack, or thesis topic..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83] transition-colors"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl font-bold text-white text-sm shrink-0 transition-opacity hover:opacity-90"
            style={{ background: '#0E9E83' }}
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-100 dark:border-white/10">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat.slug
                    ? 'text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700/80'
                }`}
                style={selectedCategory === cat.slug ? { background: '#0E9E83' } : {}}
              >
                {cat.label}
              </button>
            ))}
            <button
              onClick={() => setOnlyFree(prev => !prev)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                onlyFree
                  ? 'text-white shadow-sm'
                  : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/30 dark:hover:bg-amber-900/40'
              }`}
              style={onlyFree ? { background: '#D9A62E', borderColor: '#D9A62E' } : {}}
            >
              🎁 Free Only
            </button>
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-2">
            <ArrowUpDown size={14} className="text-gray-400 dark:text-slate-400" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 rounded-lg px-2.5 py-1.5 focus:outline-none"
            >
              <option value="newest">Newest Additions</option>
              <option value="popular">Most Downloaded</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-gray-100 dark:bg-slate-800/30 animate-pulse border border-gray-200 dark:border-white/10" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-slate-900/60 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
          <BookOpen size={40} className="mx-auto text-gray-300 dark:text-slate-400 mb-3" />
          <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300">No projects found</h3>
          <p className="text-xs text-gray-400 dark:text-slate-400 max-w-sm mx-auto mt-1">
            Try adjusting your search terms or selecting a different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
    </main>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400">Loading marketplace...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
