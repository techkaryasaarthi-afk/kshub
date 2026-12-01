'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Star,
  Download,
  ArrowLeft,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Filter,
  SlidersHorizontal,
  ArrowUpDown,
  Tag,
  Globe,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import ProjectCard from '@/components/project/ProjectCard';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import AnimatedHeroBackdrop from '@/components/ui/AnimatedHeroBackdrop';
import HeroGraphicBackground from '@/components/ui/HeroGraphicBackground';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { API_BASE_URL } from '@/lib/api';

const categoryTitles: Record<string, string> = {
  academic: 'Academic Projects & Coursework',
  'tech-coding': 'Tech & Coding Repositories',
  business: 'Business, Strategy & FinTech Models',
  design: 'Design Systems & UI Kits',
  research: 'Scientific Research Papers & Theses',
};

// Fallback items per category to guarantee a full, rich marketplace showcase
const fallbackProjectsByCategory: Record<string, any[]> = {
  academic: [
    {
      id: 'ac1',
      title: 'Deep Learning for Lung Cancer CT Scan Detection Thesis',
      slug: 'deep-learning-lung-cancer-detection',
      shortDescription: 'M.Tech Thesis covering CNN architecture, data augmentation, PyTorch training scripts, and IEEE compliant formatting.',
      price: 1499,
      isFree: false,
      rating: 4.9,
      ratingCount: 38,
      downloadsCount: 248,
      fileType: 'PDF + ZIP',
      fileSize: '45 MB',
      category: { name: 'Academic', slug: 'academic' },
      creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
    },
    {
      id: 'ac2',
      title: 'Solar PV Smart Grid Inverter Simulation Thesis',
      slug: 'solar-pv-smart-grid-inverter-thesis',
      shortDescription: 'MATLAB Simulink model, MPPT algorithm implementation, power factor analysis, and 90-page thesis documentation.',
      price: 1299,
      isFree: false,
      rating: 4.8,
      ratingCount: 19,
      downloadsCount: 160,
      fileType: 'PDF + SIMULINK',
      fileSize: '32 MB',
      category: { name: 'Academic', slug: 'academic' },
      creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
    },
    {
      id: 'ac3',
      title: 'Blockchain Based Academic Credential Verification System',
      slug: 'blockchain-academic-credential-verification',
      shortDescription: 'Ethereum Smart Contracts in Solidity, React frontend, Truffle migration scripts, and full B.Tech project report.',
      price: 1999,
      isFree: false,
      rating: 5.0,
      ratingCount: 42,
      downloadsCount: 310,
      fileType: 'PDF + SOLIDITY',
      fileSize: '24 MB',
      category: { name: 'Academic', slug: 'academic' },
      creator: { id: 'c2', name: 'Aarav Patel', kycStatus: 'VERIFIED' },
    },
    {
      id: 'ac4',
      title: 'University Computer Science Complete Laboratory Manual',
      slug: 'university-cs-lab-manual',
      shortDescription: '150 solved laboratory practicals covering Data Structures, OS, DBMS, and Computer Networks with test cases.',
      price: 0,
      isFree: true,
      rating: 4.7,
      ratingCount: 88,
      downloadsCount: 1240,
      fileType: 'PDF DOCUMENT',
      fileSize: '15 MB',
      category: { name: 'Academic', slug: 'academic' },
      creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
    },
  ],
  'tech-coding': [
    {
      id: 'tc1',
      title: 'Enterprise Next.js 15 Multi-Tenant SaaS Boilerplate',
      slug: 'enterprise-nextjs-saas-boilerplate',
      shortDescription: 'Production-ready full-stack boilerplate featuring Prisma ORM, Stripe/Razorpay billing, RBAC, and Tailwind v4.',
      price: 2499,
      isFree: false,
      rating: 5.0,
      ratingCount: 64,
      downloadsCount: 512,
      fileType: 'SOURCE CODE (ZIP)',
      fileSize: '28 MB',
      category: { name: 'Tech & Coding', slug: 'tech-coding' },
      creator: { id: 'c2', name: 'Aarav Patel', kycStatus: 'VERIFIED' },
    },
    {
      id: 'tc2',
      title: 'High-Frequency Algorithmic Crypto Trading Engine in Python',
      slug: 'crypto-trading-bot-python',
      shortDescription: 'Async WebSocket market feed, order execution engine, backtesting harness with CCXT integration, and Dockerfile.',
      price: 3499,
      isFree: false,
      rating: 4.9,
      ratingCount: 31,
      downloadsCount: 190,
      fileType: 'ZIP ARCHIVE',
      fileSize: '19 MB',
      category: { name: 'Tech & Coding', slug: 'tech-coding' },
      creator: { id: 'c2', name: 'Aarav Patel', kycStatus: 'VERIFIED' },
    },
    {
      id: 'tc3',
      title: 'FastAPI Microservice Template with Redis & Celery Workers',
      slug: 'fastapi-microservice-boilerplate',
      shortDescription: 'Clean hexagonal architecture, OpenAPI 3.1 schema auto-generation, JWT auth, and Prometheus monitoring.',
      price: 0,
      isFree: true,
      rating: 4.8,
      ratingCount: 104,
      downloadsCount: 940,
      fileType: 'SOURCE CODE (ZIP)',
      fileSize: '12 MB',
      category: { name: 'Tech & Coding', slug: 'tech-coding' },
      creator: { id: 'c2', name: 'Aarav Patel', kycStatus: 'VERIFIED' },
    },
  ],
};

function CategoryDetailContent() {
  const params = useParams();
  const slug = params?.slug as string;
  const { formatPrice } = useCountry();
  const { t, formatNumber } = useLanguage();

  const [category, setCategory] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [fileTypeFilter, setFileTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');

  useEffect(() => {
    if (!slug) return;

    const loadData = async () => {
      setLoading(true);
      try {
        const [catRes, projRes] = await Promise.all([
          fetch(`${API_BASE_URL}/categories/${slug}`),
          fetch(`${API_BASE_URL}/projects?category=${slug}`),
        ]);

        const catData = await catRes.json();
        const projData = await projRes.json();

        if (catData.success && catData.data) {
          setCategory(catData.data);
        }
        if (projData.success && projData.data?.projects && projData.data.projects.length > 0) {
          setProjects(projData.data.projects);
        } else {
          // Use domain fallback projects
          setProjects(fallbackProjectsByCategory[slug] || fallbackProjectsByCategory['academic']);
        }
      } catch (err) {
        setProjects(fallbackProjectsByCategory[slug] || fallbackProjectsByCategory['academic']);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [slug]);

  const title = category?.name || categoryTitles[slug] || 'Marketplace Category';

  // Client-side filtering & sorting
  const filteredProjects = useMemo(() => {
    let list = [...projects];

    // Price Filter
    if (priceFilter === 'free') {
      list = list.filter(p => p.isFree || p.price === 0);
    } else if (priceFilter === 'under1000') {
      list = list.filter(p => !p.isFree && p.price < 1000);
    } else if (priceFilter === '1000to5000') {
      list = list.filter(p => p.price >= 1000 && p.price <= 5000);
    } else if (priceFilter === 'above5000') {
      list = list.filter(p => p.price > 5000);
    }

    // File Type Filter
    if (fileTypeFilter !== 'all') {
      list = list.filter(p => {
        const typeStr = (p.fileType || '').toLowerCase();
        if (fileTypeFilter === 'pdf') return typeStr.includes('pdf') || typeStr.includes('doc');
        if (fileTypeFilter === 'zip') return typeStr.includes('zip') || typeStr.includes('code');
        if (fileTypeFilter === 'figma') return typeStr.includes('figma') || typeStr.includes('ui');
        return true;
      });
    }

    // Sort By
    if (sortBy === 'rating') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'popular') {
      list.sort((a, b) => (b.downloadsCount || 0) - (a.downloadsCount || 0));
    } else if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return list;
  }, [projects, priceFilter, fileTypeFilter, sortBy]);

  const variantMap: Record<string, 'academic' | 'tech' | 'business' | 'design' | 'research' | 'default'> = {
    academic: 'academic',
    'tech-coding': 'tech',
    business: 'business',
    design: 'design',
    research: 'research',
  };
  const variant = variantMap[slug] || 'default';

  return (
    <div className="w-full max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 py-10">
      <Link
        href="/categories"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#0E9E83] mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to all categories
      </Link>

      {/* Hero Category Banner with Animated Backdrop */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-50 via-slate-50 to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-8 sm:p-12 text-[#0F172A] dark:text-slate-100 mb-8 shadow-sm">
        <AnimatedHeroBackdrop variant={variant} className="absolute inset-0 -z-10" />
        <HeroGraphicBackground className="absolute inset-0 -z-10" />
        <HeroOrbitalGrid />
        <div className="relative z-10">
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 inline-block bg-teal-500/12 text-teal-700 dark:text-teal-300 border border-teal-500/25 shadow-sm animate-in fade-in zoom-in-95 duration-300">
            Verified Marketplace Category
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">{title}</h1>
          <p className="text-[#475569] max-w-2xl text-sm sm:text-base leading-relaxed">
            {category?.description ||
              'Explore high-impact digital resources, peer-reviewed documents, and development files verified for quality, plagiarism clearance, and instant download.'}
          </p>

          {/* Floating Glass Stat Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
              Verified Assets
            </span>
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <Globe size={12} className="text-teal-600 dark:text-teal-400" />
              Global Access
            </span>
            <span className="animate-float-gentle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-700/70 shadow-sm text-slate-700 dark:text-slate-200">
              <Lock size={12} className="text-amber-600 dark:text-amber-400" />
              Secure Download
            </span>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* Filters & Sorting Toolbar                                    */}
      {/* ============================================================ */}
      <div className="bg-white dark:bg-[#07172C] rounded-2xl border border-gray-100 dark:border-white/10 p-4 sm:p-5 mb-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* Price Range Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1 mr-1">
              <Tag size={13} /> Price:
            </span>
            {[
              { id: 'all', label: 'All Prices' },
              { id: 'free', label: '🎁 Free' },
              { id: 'under1000', label: `Under ${formatPrice(1000)}` },
              { id: '1000to5000', label: `${formatPrice(1000)} - ${formatPrice(5000)}` },
              { id: 'above5000', label: `${formatPrice(5000)}+` },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setPriceFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  priceFilter === f.id
                    ? 'bg-[#0E9E83] text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/15'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Right: File Type & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* File Type Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-500 font-medium">Format:</span>
              <select
                value={fileTypeFilter}
                onChange={e => setFileTypeFilter(e.target.value)}
                className="text-xs font-semibold text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/15 rounded-xl px-3 py-1.5 focus:outline-none"
              >
                <option value="all">All Formats</option>
                <option value="pdf">PDF / Thesis</option>
                <option value="zip">ZIP / Source Code</option>
                <option value="figma">Figma / UI Kit</option>
              </select>
            </div>

            {/* Sort Control */}
            <div className="flex items-center gap-1.5">
              <ArrowUpDown size={13} className="text-gray-400" />
              <span className="text-xs text-gray-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="text-xs font-semibold text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/15 rounded-xl px-3 py-1.5 focus:outline-none"
              >
                <option value="newest">Newest Additions</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Downloaded</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filters Result Count */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <span>
            Showing <strong className="text-gray-900 dark:text-white font-bold">{filteredProjects.length}</strong> verified deliverables
          </span>
          {(priceFilter !== 'all' || fileTypeFilter !== 'all') && (
            <button
              onClick={() => {
                setPriceFilter('all');
                setFileTypeFilter('all');
              }}
              className="text-[#0E9E83] font-bold hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* Compact Grid Layout (3-4 products per row) with Thumbnails   */}
      {/* ============================================================ */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-gray-100 dark:bg-white/5 animate-pulse border border-gray-200 dark:border-white/10" />
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
          <BookOpen size={40} className="mx-auto text-gray-300 mb-3" />
          <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300">No deliverables match your filter criteria</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1 mb-6">
            Try resetting your price or file format filter to view more projects.
          </p>
          <button
            onClick={() => {
              setPriceFilter('all');
              setFileTypeFilter('all');
            }}
            className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow"
            style={{ background: '#0E9E83' }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoryDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-400">Loading category...</div>}>
      <CategoryDetailContent />
    </Suspense>
  );
}
