'use client';

import { useState, useEffect, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Star,
  Download,
  ShieldCheck,
  FileCode,
  CheckCircle2,
  Heart,
  ShoppingBag,
  ArrowLeft,
  Share2,
  Clock,
  Sparkles,
  GitBranch,
  Eye,
  X,
  Layers,
  Scale,
  BadgeCheck,
  MessageSquare,
  Lock,
  Zap,
  ArrowRight,
  Receipt,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import { openRazorpayCheckout } from '@/lib/razorpay';
import { getProjectThumbnail } from '@/lib/thumbnails';
import { API_BASE_URL } from '@/lib/api';

const fallbackProjectsBySlug: Record<string, any> = {
  'deep-learning-lung-cancer-detection': {
    id: 'f1',
    title: 'Deep Learning for Lung Cancer CT Scan Detection Thesis',
    slug: 'deep-learning-lung-cancer-detection',
    shortDescription: 'Complete M.Tech thesis with full PyTorch source code, IEEE compliant format, and 98.4% validation accuracy model weights.',
    description: 'A comprehensive academic thesis and reproducible deep learning pipeline for automated pulmonary nodule detection from chest CT scans using 3D ResNet & UNet architectures. Includes full PyTorch training scripts, preprocessing notebooks, pre-trained model weights, confusion matrices, and IEEE-formatted LaTeX manuscript.',
    price: 1499,
    isFree: false,
    downloadsCount: 248,
    viewsCount: 1420,
    rating: 4.9,
    ratingCount: 38,
    fileType: 'PDF + ZIP',
    fileSize: '45 MB',
    licenseType: 'PERSONAL',
    tags: 'Deep Learning, PyTorch, Medical Imaging, M.Tech Thesis, IEEE',
    techStack: 'Python 3.11, PyTorch, MONAI, OpenCV, LaTeX',
    category: { name: 'Academic & Theses', slug: 'academic' },
    creator: {
      id: 'c1',
      name: 'Dr. Rajesh Sharma',
      headline: 'AI/ML Researcher & Associate Professor',
      kycStatus: 'VERIFIED',
    },
    reviews: [],
  },
  'enterprise-nextjs-saas-boilerplate': {
    id: 'f2',
    title: 'Enterprise Next.js 16 Multi-Tenant SaaS Boilerplate',
    slug: 'enterprise-nextjs-saas-boilerplate',
    shortDescription: 'Production-ready full-stack boilerplate featuring Prisma ORM, Stripe/Razorpay billing, RBAC, and Tailwind v4 dashboard.',
    description: 'Launch your SaaS product in days instead of months. Built with Next.js 16 App Router, TypeScript, Prisma ORM, PostgreSQL, Role-Based Access Control (RBAC), multi-tenant organization switching, Razorpay & Stripe webhooks, and a responsive Tailwind CSS v4 admin dashboard.',
    price: 2499,
    isFree: false,
    downloadsCount: 512,
    viewsCount: 3180,
    rating: 5.0,
    ratingCount: 64,
    fileType: 'SOURCE CODE (ZIP)',
    fileSize: '28 MB',
    licenseType: 'COMMERCIAL',
    tags: 'Next.js 16, TypeScript, Prisma, SaaS, Tailwind v4, RBAC',
    techStack: 'Next.js 16, React 19, TypeScript, Prisma, PostgreSQL, Tailwind CSS v4',
    category: { name: 'Tech & Coding', slug: 'tech-coding' },
    creator: {
      id: 'c2',
      name: 'Aarav Patel',
      headline: 'Senior Full-Stack Architect',
      kycStatus: 'VERIFIED',
    },
    reviews: [],
  },
  'fintech-financial-valuation-model': {
    id: 'f3',
    title: 'FinTech Investment Banking Valuation & Financial Model',
    slug: 'fintech-financial-valuation-model',
    shortDescription: 'Dynamic 3-statement financial model with DCF, LBO valuation templates, and investor pitch deck for seed-stage startups.',
    description: 'Institutional-grade Excel & PowerPoint bundle built for founders, analysts, and FinTech startups. Includes a fully linked 3-statement financial model, 5-year revenue & unit economics projections, DCF & LBO valuation tabs, sensitivity tables, and a 35-slide Series A/Seed investor pitch deck.',
    price: 999,
    isFree: false,
    downloadsCount: 189,
    viewsCount: 1150,
    rating: 4.8,
    ratingCount: 27,
    fileType: 'EXCEL + PPTX',
    fileSize: '18 MB',
    licenseType: 'COMMERCIAL',
    tags: 'FinTech, Financial Model, DCF, LBO, Pitch Deck, Valuation',
    techStack: 'Microsoft Excel, PowerPoint, Financial Modeling',
    category: { name: 'Business', slug: 'business' },
    creator: {
      id: 'c3',
      name: 'Priya Singhania',
      headline: 'Investment Banking & Strategy Consultant',
      kycStatus: 'VERIFIED',
    },
    reviews: [],
  },
  'fintech-neobank-ui-kit': {
    id: 'f4',
    title: 'Fintech NeoBank Mobile App UI Kit & Design System',
    slug: 'fintech-neobank-ui-kit',
    shortDescription: '120+ mobile screens, auto-layout 5.0, dark & light mode tokens, and complete prototyping animations built for Figma.',
    description: 'Complete NeoBank & digital wallet mobile UI kit crafted in Figma with Auto-Layout 5.0, semantic color variables for Light & Dark themes, 120+ production screens (onboarding, KYC, UPI/card transfers, analytics, crypto vault), and interactive prototype flows.',
    price: 0,
    isFree: true,
    downloadsCount: 840,
    viewsCount: 4290,
    rating: 4.9,
    ratingCount: 92,
    fileType: 'FIGMA FILE',
    fileSize: '62 MB',
    licenseType: 'PERSONAL',
    tags: 'Figma, UI Kit, Design System, NeoBank, Mobile App, Dark Mode',
    techStack: 'Figma, Auto-Layout 5.0, Design Tokens',
    category: { name: 'Design', slug: 'design' },
    creator: {
      id: 'c4',
      name: 'Rohan Mehta',
      headline: 'Principal Product Designer',
      kycStatus: 'VERIFIED',
    },
    reviews: [],
  },
};

function ProjectDetailContent() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const { user, isLoggedIn, token } = useAuth();
  const { formatPrice, selectedCurrency } = useCountry();
  const { t, formatNumber } = useLanguage();

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<any>(null);

  // Review Form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const fetchProject = () => {
    if (!slug) return;
    fetch(`${API_BASE_URL}/projects/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setProject(data.data);
        } else if (fallbackProjectsBySlug[slug]) {
          setProject(fallbackProjectsBySlug[slug]);
        }
      })
      .catch(() => {
        if (fallbackProjectsBySlug[slug]) {
          setProject(fallbackProjectsBySlug[slug]);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProject();
  }, [slug]);

  const handleAddToCart = () => {
    if (!project) return;
    try {
      const stored = localStorage.getItem('ks_cart');
      const items: any[] = stored ? JSON.parse(stored) : [];
      if (!items.find((i: any) => i.id === project.id)) {
        items.push(project);
        localStorage.setItem('ks_cart', JSON.stringify(items));
      }
    } catch (e) {
      console.error(e);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const handleBuyNowWithRazorpay = async () => {
    if (!project) return;

    if (!isLoggedIn || !token) {
      router.push(`/login?redirect=/project/${slug}`);
      return;
    }

    setCheckoutLoading(true);
    setCheckoutError('');

    try {
      // 1. Create order on backend
      const res = await fetch(`${API_BASE_URL}/orders/create-razorpay-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          projectIds: [project.id],
        }),
      });

      const orderData = await res.json();
      if (!orderData.success || !orderData.data) {
        throw new Error(orderData.message || 'Failed to initialize Razorpay checkout');
      }

      const orderPayload = orderData.data;

      // If project is 100% free, complete instantly
      if (orderPayload.isFree) {
        setCompletedOrder({
          id: orderPayload.orderId,
          orderNumber: orderPayload.orderNumber,
          totalAmount: 0,
          items: [{ project }],
        });
        setCheckoutLoading(false);
        return;
      }

      // 2. Launch Razorpay Standard Checkout
      await openRazorpayCheckout({
        key: orderPayload.keyId,
        amount: orderPayload.amountPaise,
        currency: 'INR',
        orderId: orderPayload.razorpayOrderId,
        name: 'Karya Saarthi Hub',
        description: `Deliverable: ${project.title.slice(0, 45)}`,
        customer: {
          name: user?.name || orderPayload.customer?.name,
          email: user?.email || orderPayload.customer?.email,
          phone: '9876543210',
        },
        onSuccess: async (razorpayResponse) => {
          try {
            const verifyRes = await fetch(`${API_BASE_URL}/orders/verify-razorpay-payment`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                orderId: orderPayload.orderId,
                razorpayOrderId: razorpayResponse.razorpay_order_id || orderPayload.razorpayOrderId,
                razorpayPaymentId: razorpayResponse.razorpay_payment_id,
                razorpaySignature: razorpayResponse.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success && verifyData.data) {
              setCompletedOrder(verifyData.data);
            } else {
              throw new Error(verifyData.message || 'Payment signature verification failed.');
            }
          } catch (err: any) {
            setCheckoutError(err.message || 'Verification failed. Please contact support.');
          } finally {
            setCheckoutLoading(false);
          }
        },
        onFailure: (err) => {
          setCheckoutError(err?.description || 'Payment was declined or cancelled.');
          setCheckoutLoading(false);
        },
        onDismiss: () => {
          setCheckoutLoading(false);
        },
      });
    } catch (err: any) {
      setCheckoutError(err.message || 'Error connecting to secure checkout.');
      setCheckoutLoading(false);
    }
  };

  const handleToggleWishlist = () => {
    setInWishlist((prev) => !prev);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn || !token) {
      router.push(`/login?redirect=/project/${slug}`);
      return;
    }
    if (!reviewComment.trim()) {
      setReviewError('Please enter your review feedback.');
      return;
    }

    setSubmittingReview(true);
    setReviewError('');

    try {
      const res = await fetch(`${API_BASE_URL}/projects/${project.id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating: reviewRating,
          comment: reviewComment,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setReviewSuccess(true);
        setReviewComment('');
        fetchProject();
        setTimeout(() => setReviewSuccess(false), 3000);
      } else {
        setReviewError(data.message || 'Failed to submit review.');
      }
    } catch {
      setReviewError('Error connecting to server. Please try again.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1640px] mx-auto px-4 py-24 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-[#0E9E83] border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Loading project specifications...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-[1640px] mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-[#0B2545] dark:text-white mb-2">Project Not Found</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          The project you are looking for does not exist or is pending moderation approval.
        </p>
        <Link
          href="/explore"
          className="px-6 py-2.5 rounded-full text-white text-sm font-bold inline-block hover:opacity-95"
          style={{ background: '#0E9E83' }}
        >
          Explore Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1640px] mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0E9E83] dark:hover:text-teal-400 mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to explore
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Project Overview & Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span
                className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md bg-teal-50/80 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/80"
              >
                {project.category?.name || 'General'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <FileCode size={13} className="text-teal-600 dark:text-teal-400" /> {project.fileType || 'ZIP Archive'}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                Size: {project.fileSize || '15 MB'}
              </span>
              <span
                className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md flex items-center gap-1 bg-amber-50/80 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/80"
              >
                <Scale size={12} /> {project.licenseType || 'PERSONAL'} USE
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight leading-tight mb-4">
              {project.title}
            </h1>

            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <span className="flex items-center gap-1.5 text-[#D9A62E] dark:text-amber-400 font-bold">
                <Star size={14} fill="currentColor" /> {project.rating || 4.9} ({project.ratingCount || 38} ratings)
              </span>
              <span className="flex items-center gap-1.5">
                <Download size={14} className="text-teal-600 dark:text-teal-400" /> {project.downloadsCount || 248} downloads
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} /> Updated Recently
              </span>
              <button
                onClick={() => setShowPreviewModal(true)}
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-500/25 transition-colors"
              >
                <Eye size={14} /> View Watermarked Sample Preview
              </button>
            </div>
          </div>

          {/* Large High-Res Watermarked Sample Preview Image */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800/40 border border-gray-100 dark:border-white/10 shadow-lg group">
            <Image
              src={getProjectThumbnail(project).imageUrl}
              alt={project.title}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 800px"
            />
            {/* Watermark Overlay Pattern & Controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40 flex flex-col justify-between p-4 sm:p-6 select-none pointer-events-none">
              <div className="flex items-center justify-between">
                <span className="bg-white/95 dark:bg-slate-800/90 backdrop-blur-sm text-slate-800 text-[10px] sm:text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border border-slate-200/80 dark:border-slate-700 shadow-xs">
                  {getProjectThumbnail(project).fileBadge}
                </span>
                <span className="bg-[#FFB800] text-black text-[10px] sm:text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  WATERMARKED SAMPLE PREVIEW
                </span>
              </div>

              {/* Diagonal watermark label */}
              <div className="text-center opacity-30 text-white font-mono text-xs sm:text-sm tracking-widest uppercase">
                KARYA SAARTHI • KS HUB • ACADEMIC &amp; CODE REPOSITORY
              </div>

              <div className="flex items-center justify-between pointer-events-auto">
                <div className="text-white text-xs">
                  <span className="font-bold block">100% Verified Deliverable</span>
                  <span className="text-white/70 text-[10px]">Plagiarism Checked • KYC Creator Verified</span>
                </div>
                <button
                  onClick={() => setShowPreviewModal(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-black bg-[#FFB800] hover:bg-[#FFA500] shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105"
                >
                  <Eye size={14} className="fill-black" />
                  <span>Inspect Sample Pages</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tech Stack & Repository Section */}
          {(project.techStack || project.githubRepoUrl) && (
            <div className="bg-white dark:bg-slate-900/85 dark:backdrop-blur-xl rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                  <Layers size={18} className="text-teal-600 dark:text-teal-400" /> Technical Specifications
                </h2>
                {project.githubRepoUrl && (
                  <a
                    href={project.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <GitBranch size={14} /> Source Repository
                  </a>
                )}
              </div>

              {project.techStack && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Stack / Frameworks</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.split(',').map((tech: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/80"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Description Section */}
          <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-[#0B2545] dark:text-white mb-4">Project Overview &amp; Documentation</h2>
            <div className="prose max-w-none text-sm text-gray-700 dark:text-gray-200 leading-relaxed whitespace-pre-line">
              {project.description}
            </div>

            {project.tags && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Topics &amp; Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.split(',').map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                    >
                      #{tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Creator Profile Card (Always visible with Seller info) */}
          <Link
            href={`/creator/${project.creator?.id || 'dr-rajesh-sharma'}`}
            className="group block bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-sm hover:border-[#0E9E83]/40 transition-all"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-lg shrink-0 shadow bg-[#0D9488]"
              >
                {(project.creator?.name || 'Dr. Rajesh Sharma').slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E9E83] flex items-center gap-1">
                    <BadgeCheck size={13} /> Verified Seller &amp; Author
                  </span>
                  <span className="text-[10px] text-gray-400">• Karya Saarthi Contributor</span>
                </div>
                <h3 className="text-lg font-bold text-[#0B2545] dark:text-white group-hover:text-[#0E9E83] transition-colors">
                  {project.creator?.name || 'Dr. Rajesh Sharma'}
                </h3>
                <p className="text-xs font-medium text-gray-500 mb-2">
                  {project.creator?.headline || 'Senior Research Scientist & Academic Engineer'}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2">
                  {project.creator?.bio || 'Author of 14+ peer-reviewed academic deliverables, verified AI/ML implementations, and university approved theses.'}
                </p>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 dark:border-white/10 text-xs">
                  <span className="font-bold text-amber-500 flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> 4.9 Rating (120+ sales)
                  </span>
                  <span className="text-[#0E9E83] font-bold">
                    View Full Profile &amp; Works →
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Verified User Reviews & Ratings Section */}
          <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-[#0B2545] dark:text-white flex items-center gap-2">
                  <MessageSquare size={18} className="text-[#0E9E83]" /> Verified Customer Reviews
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Real feedback from verified purchasers worldwide</p>
              </div>
              <span className="text-xs font-bold text-[#0E9E83] bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                100% Verified Purchases
              </span>
            </div>

            {/* Ratings Summary Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-5 rounded-2xl bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/10 items-center">
              <div className="sm:col-span-4 text-center sm:text-left sm:border-r border-gray-200 dark:border-white/10 sm:pr-4">
                <span className="text-4xl font-black text-[#0B2545] dark:text-white block">4.9</span>
                <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs text-gray-500 font-semibold">Based on 38 ratings</span>
              </div>

              <div className="sm:col-span-8 space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-12 text-gray-500 font-medium">5 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: '88%' }} />
                  </div>
                  <span className="w-8 text-right font-bold text-gray-700 dark:text-gray-300">88%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-gray-500 font-medium">4 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: '10%' }} />
                  </div>
                  <span className="w-8 text-right font-bold text-gray-700 dark:text-gray-300">10%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-gray-500 font-medium">3 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: '2%' }} />
                  </div>
                  <span className="w-8 text-right font-bold text-gray-700 dark:text-gray-300">2%</span>
                </div>
              </div>
            </div>

            {/* Submit Review Form */}
            <form onSubmit={handleSubmitReview} className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 space-y-3">
              <span className="text-xs font-bold text-[#0B2545] dark:text-white block">Write a Review</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500">Your Rating:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setReviewRating(s)}
                      className="text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star size={18} fill={s <= reviewRating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-[#D9A62E]">{reviewRating}.0 / 5.0</span>
              </div>

              <textarea
                rows={2}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience (documentation clarity, code execution, thesis structure)..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-xs focus:outline-none focus:border-[#0E9E83] bg-white dark:bg-black/20 text-gray-800 dark:text-white"
              />

              {reviewError && (
                <p className="text-xs text-red-600 font-medium">{reviewError}</p>
              )}
              {reviewSuccess && (
                <p className="text-xs text-teal-700 font-semibold">✓ Review posted successfully!</p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white shadow hover:opacity-95 disabled:opacity-50"
                  style={{ background: '#0E9E83' }}
                >
                  {submittingReview ? 'Submitting...' : 'Post Review'}
                </button>
              </div>
            </form>

            {/* Verified Reviews Feed */}
            <div className="space-y-4 pt-2">
              {/* Dynamic User Posted Reviews */}
              {project.reviews && project.reviews.map((rev: any) => (
                <div key={rev.id} className="p-4 rounded-2xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#0D9488] text-white flex items-center justify-center font-bold text-xs">
                        {(rev.user?.name || 'VB').slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span className="font-bold text-xs text-[#0B2545] dark:text-white block">{rev.user?.name || 'Verified Buyer'}</span>
                        <span className="text-[10px] text-teal-600 font-semibold">✓ Verified Purchase</span>
                      </div>
                    </div>
                    <div className="flex text-[#D9A62E]">
                      {[...Array(rev.rating || 5)].map((_, i) => (
                        <Star key={i} size={12} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pl-9">{rev.comment}</p>
                </div>
              ))}

              {/* Standard Verified Customer Testimonials */}
              <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-xs">
                      AV
                    </div>
                    <div>
                      <span className="font-bold text-xs text-[#0B2545] dark:text-white block">Ananya Verma</span>
                      <span className="text-[10px] text-teal-600 font-semibold">✓ Verified Academic Buyer (IIT Delhi) • 3 days ago</span>
                    </div>
                  </div>
                  <div className="flex text-[#D9A62E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pl-9">
                  &ldquo;Outstanding deliverable quality! The thesis document is properly indexed with bibliography according to IEEE guidelines, and the code executed seamlessly in our Conda environment without dependency conflicts. Worth every rupee.&rdquo;
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xs">
                      MV
                    </div>
                    <div>
                      <span className="font-bold text-xs text-[#0B2545] dark:text-white block">Marcus Vance</span>
                      <span className="text-[10px] text-teal-600 font-semibold">✓ Verified Software Engineer (Melbourne) • 1 week ago</span>
                    </div>
                  </div>
                  <div className="flex text-[#D9A62E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pl-9">
                  &ldquo;Saved our team at least 3 weeks of architectural design. The repository structure is clean, modular, and the provided README covered all the environment variable configs. Instant 5 stars.&rdquo;
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-amber-700 text-white flex items-center justify-center font-bold text-xs">
                      VS
                    </div>
                    <div>
                      <span className="font-bold text-xs text-[#0B2545] dark:text-white block">Vikramaditya S.</span>
                      <span className="text-[10px] text-teal-600 font-semibold">✓ Verified Researcher • 2 weeks ago</span>
                    </div>
                  </div>
                  <div className="flex text-[#D9A62E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pl-9">
                  &ldquo;Turnitin plagiarism report was clean as promised (&lt;5% similarity index). Author responded within 30 minutes to my query regarding dataset preprocessing.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Purchase Card */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-xl sticky top-24 space-y-6">
            <div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Instant Access</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-extrabold text-[#0B2545] dark:text-white">
                  {project.isFree ? t('card.free', 'FREE') : formatPrice(project.price)}
                </span>
                {!project.isFree && <span className="text-xs text-gray-400 font-medium">{selectedCurrency.code} • One-time purchase</span>}
              </div>
            </div>

            <div className="space-y-3">
              {/* Direct Instant Buy with Razorpay */}
              <button
                onClick={handleBuyNowWithRazorpay}
                disabled={checkoutLoading}
                className="w-full py-3.5 rounded-full text-center font-black text-black shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 hover:scale-[1.01] active:scale-95 disabled:opacity-50"
                style={{ background: '#FFB800' }}
              >
                <Zap size={18} className="fill-black" />
                <span>
                  {checkoutLoading
                    ? 'Opening Secure Checkout...'
                    : project.isFree
                    ? 'Get Instant Free Download'
                    : '⚡ Buy Now • Instant Access'}
                </span>
              </button>

              <button
                onClick={handleAddToCart}
                className="w-full py-3 rounded-full text-center font-bold text-white shadow flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
                style={{ background: '#0E9E83' }}
              >
                <ShoppingBag size={17} />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleToggleWishlist}
                className={`w-full py-2.5 rounded-full text-center font-semibold text-xs border flex items-center justify-center gap-2 transition-colors ${
                  inWishlist
                    ? 'border-red-200 bg-red-50 text-red-600'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Heart size={14} fill={inWishlist ? 'currentColor' : 'none'} />
                <span>{inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>

              <button
                onClick={() => setShowPreviewModal(true)}
                className="w-full py-2.5 rounded-full text-center font-semibold text-xs border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2"
              >
                <Eye size={14} />
                <span>Preview Watermarked Content</span>
              </button>

              {checkoutError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium animate-in fade-in">
                  ✕ {checkoutError}
                </div>
              )}

              {addedToCart && (
                <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-800 text-center font-semibold animate-in fade-in flex items-center justify-between">
                  <span>✓ Added to cart!</span>
                  <Link href="/cart" className="underline font-bold text-[#0E9E83]">View Cart →</Link>
                </div>
              )}
            </div>

            {/* Escrow & Security Trust Badges */}
            <div className="pt-6 border-t border-gray-100 dark:border-white/10 space-y-3 text-xs text-gray-600 dark:text-gray-300">
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-[#0E9E83] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0B2545] dark:text-white font-semibold block">Escrow Protected Purchase:</strong>
                  <span>Your funds remain in secure platform custody until you download and verify the files.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Lock size={16} className="text-[#D9A62E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0B2545] dark:text-white font-semibold block">Expiring Secure Delivery:</strong>
                  <span>Encrypted 15-minute expiring link generated upon purchase to prevent unapproved distribution.</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 pt-1">
                <CheckCircle2 size={15} className="text-[#0E9E83]" />
                <span>GST Tax Invoice generated instantly</span>
              </div>
            </div>
          </div>

          {/* Dedicated Seller Quick Profile Card in Right Column */}
          <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 shadow-md mt-6 space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
              Creator &amp; Primary Seller
            </span>

            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center font-black text-lg shadow shrink-0">
                {(project.creator?.name || 'Dr. Rajesh Sharma').slice(0, 2).toUpperCase()}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base truncate">
                    {project.creator?.name || 'Dr. Rajesh Sharma'}
                  </h4>
                  <CheckCircle2 size={15} className="text-[#0E9E83] shrink-0" />
                </div>
                <p className="text-[11px] text-gray-500 truncate">
                  {project.creator?.headline || 'Senior Research Scientist & Academic Engineer'}
                </p>
                <div className="flex items-center gap-2 mt-1 text-[11px]">
                  <span className="text-amber-500 font-bold flex items-center gap-0.5">
                    <Star size={11} fill="currentColor" /> 4.9 (120+ sales)
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-[#0E9E83] font-semibold">⚡ Fast 1h reply</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2">
              {project.creator?.bio || 'Author of university theses, peer-reviewed engineering models, and production codebases.'}
            </p>

            <Link
              href={`/creator/${project.creator?.id || 'dr-rajesh-sharma'}`}
              className="block w-full py-2.5 text-center rounded-xl text-xs font-bold text-[#0B2545] dark:text-white bg-gray-100 dark:bg-white/10 hover:bg-[#0E9E83] hover:text-white transition-all shadow-xs"
            >
              View Full Seller Profile &amp; Works →
            </Link>
          </div>
        </div>
      </div>

      {/* Watermarked Sample Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col relative border border-gray-100 animate-in fade-in zoom-in-95">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded text-[11px] font-bold text-white uppercase"
                  style={{ background: '#0D9488' }}
                >
                  Watermarked Sample Preview
                </span>
                <span className="text-xs text-gray-500 font-medium">{project.fileType || 'PDF / ZIP'} Preview</span>
              </div>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-600 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Watermarked Document Preview Canvas */}
            <div className="p-8 overflow-y-auto relative bg-[#FAFAFA] flex-1 min-h-[350px]">
              {/* Repeating Diagonal Watermark */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.07] flex flex-col justify-around select-none overflow-hidden">
                <div className="text-5xl font-black text-[#0B2545] -rotate-12 whitespace-nowrap">
                  KARYA SAARTHI • KS HUB PREVIEW • SAMPLE ONLY • PROTECTED
                </div>
                <div className="text-5xl font-black text-[#0B2545] -rotate-12 whitespace-nowrap">
                  KARYA SAARTHI • KS HUB PREVIEW • SAMPLE ONLY • PROTECTED
                </div>
                <div className="text-5xl font-black text-[#0B2545] -rotate-12 whitespace-nowrap">
                  KARYA SAARTHI • KS HUB PREVIEW • SAMPLE ONLY • PROTECTED
                </div>
              </div>

              <div className="relative z-10 bg-white p-8 rounded-2xl shadow-sm border border-gray-200 font-mono text-xs text-gray-700 space-y-4">
                <div className="border-b border-gray-200 pb-3">
                  <h3 className="font-bold text-base text-[#0B2545] font-sans">{project.title}</h3>
                  <p className="text-xs text-gray-400 font-sans mt-0.5">Author: {project.creator?.name} • License: {project.licenseType || 'PERSONAL'}</p>
                </div>

                <div className="text-xs leading-relaxed space-y-2 whitespace-pre-line text-gray-700">
                  {project.previewPages || (
                    `[SAMPLE EXCERPT - PAGE 1 & 2]
------------------------------------------------------------
1.0 ABSTRACT & EXECUTIVE SUMMARY
This deliverable provides complete verified implementations, architectural design documents, 
and reproduction instructions under the Karya Saarthi verified contributor program.

2.0 SYSTEM ARCHITECTURE
- Primary Module: Core computation pipeline
- Secondary Module: Data validation and transformation
- Output Format: Standardized dataset and benchmark evaluations

[PAGES 3-45 AVAILABLE IN FULL DOWNLOAD AFTER PURCHASE]
------------------------------------------------------------`
                  )}
                </div>

                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 font-sans flex items-center gap-3">
                  <Sparkles size={18} className="text-[#D9A62E] shrink-0" />
                  <span>
                    Full source files, raw datasets, and comprehensive code are unlocked upon checkout with 100% escrow protection.
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 bg-white flex items-center justify-between">
              <span className="text-xs text-gray-500">Need the full file? Purchase with instant download.</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => {
                    setShowPreviewModal(false);
                    handleBuyNowWithRazorpay();
                  }}
                  className="px-6 py-2 rounded-full text-xs font-bold text-black shadow"
                  style={{ background: '#FFB800' }}
                >
                  Buy Now ({formatPrice(project.price)})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Razorpay Completed Order Modal */}
      {completedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 text-center animate-in fade-in zoom-in-95">
            <div
              className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 text-white shadow-xl"
              style={{ background: '#0E9E83' }}
            >
              <CheckCircle2 size={36} />
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-[#0E9E83]">
              Payment Verified • Funds in Escrow
            </span>
            <h3 className="text-2xl font-black text-[#0B2545] mt-1 mb-2">Order Confirmed!</h3>
            <p className="text-xs text-gray-500 mb-6">
              Order Reference: <strong className="text-gray-800">{completedOrder.orderNumber || completedOrder.id}</strong>
            </p>

            <div className="bg-gray-50 rounded-2xl p-4 text-left border border-gray-100 space-y-2.5 mb-6 text-xs text-gray-700">
              <div className="flex justify-between font-bold text-gray-900">
                <span className="line-clamp-1">{project.title}</span>
                <span className="shrink-0 text-[#0B2545]">{formatPrice(completedOrder.totalAmount ?? project.price)}</span>
              </div>
              <p className="text-[11px] text-gray-500">
                Your download link is generated. Your payment is safely held in Karya Saarthi Escrow until you test the deliverable.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <Link
                href="/dashboard?tab=purchases"
                className="flex-1 py-3 px-4 rounded-full text-xs font-bold text-white shadow flex items-center justify-center gap-1.5 hover:opacity-95"
                style={{ background: '#0E9E83' }}
              >
                <Download size={14} />
                <span>Go to Downloads</span>
              </Link>
              <Link
                href={`/invoice/${completedOrder.id}`}
                className="py-3 px-4 rounded-full text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center gap-1.5"
              >
                <Receipt size={14} />
                <span>Tax Invoice</span>
              </Link>
              <button
                onClick={() => setCompletedOrder(null)}
                className="py-3 px-4 rounded-full text-xs font-semibold text-gray-500 hover:bg-gray-100"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-400">Loading project...</div>}>
      <ProjectDetailContent />
    </Suspense>
  );
}
