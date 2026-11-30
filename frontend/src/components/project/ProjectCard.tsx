'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ShoppingCart,
  Heart,
} from 'lucide-react'
import { getProjectThumbnail } from '@/lib/thumbnails'
import { useCountry } from '@/context/CountryContext'
import { useLanguage } from '@/context/LanguageContext'

export interface ProjectCardProps {
  project: {
    id: string | number
    title: string
    slug: string
    shortDescription?: string
    price?: number
    isFree?: boolean
    rating?: number
    ratingCount?: number
    downloadsCount?: number
    fileType?: string
    fileSize?: string
    category?: {
      name?: string
      slug?: string
    }
    creator?: {
      id?: string
      name?: string
      avatar?: string
      kycStatus?: string
    }
    thumbnailUrl?: string
    previewUrl?: string
  }
  compact?: boolean
  showCreator?: boolean
}

export default function ProjectCard({
  project,
  compact = false,
  showCreator = true,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const thumb = getProjectThumbnail(project)
  const { formatPrice } = useCountry()
  const { t } = useLanguage()

  const handleAddToCart = () => {
    try {
      const stored = localStorage.getItem('ks_cart');
      const items: any[] = stored ? JSON.parse(stored) : [];
      if (!items.find((i: any) => i.id === project.id)) {
        items.push(project);
        localStorage.setItem('ks_cart', JSON.stringify(items));
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('ks_cart_change'));
        }
      }
    } catch (e) {
      console.error(e);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="group rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B1624] overflow-hidden shadow-xs hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 hover:border-teal-500/50 transition-all duration-300 flex flex-col justify-between cursor-pointer">
      {/* 1. Card Media Thumbnail */}
      <Link
        href={`/project/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800/50 select-none"
      >
        <Image
          src={imgError ? 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&auto=format&fit=crop&q=80' : thumb.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          onError={() => setImgError(true)}
        />

        {/* Top Badges: Category */}
        <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-slate-700/70 text-slate-200">
            {project.category?.name || 'Knowledge Asset'}
          </span>
        </div>

        {/* Bottom Thumbnail Strip: File Type / Watermark Pill */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-start text-white/90 z-10 pointer-events-none">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0E9E83]/90 text-white backdrop-blur-sm shadow-xs">
            {thumb.fileBadge}
          </span>
        </div>

        {/* Hover Quick Action Indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black/40 group-hover:brightness-75">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 bg-emerald-500 group-hover:bg-emerald-400 px-4 py-2 rounded-full shadow-lg transform -translate-y-1 group-hover:translate-y-0 transition-transform">
            View Deliverable <ArrowUpRight size={13} />
          </span>

          {/* Top-right Wishlist Heart */}
          <button
            type="button"
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 shadow-md hover:bg-emerald-50 dark:hover:bg-emerald-500/20 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all"
          >
            <Heart size={14} fill="currentColor" />
          </button>
        </div>

        {/* Bottom Vignette Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />
      </Link>

      {/* 2. Card Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Creator Attribution */}
          {showCreator && (
            <div className="flex items-center justify-between mb-2">
              <Link
                href={project.creator?.id ? `/creator/${project.creator.id}` : '#'}
                className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-[#0D9488] text-white flex items-center justify-center text-[9px] font-bold overflow-hidden shrink-0">
                  {project.creator?.name ? project.creator.name.slice(0, 2).toUpperCase() : 'KS'}
                </div>
                <span className="font-semibold truncate max-w-[140px]">
                  {project.creator?.name || 'Dr. Rajesh Sharma'}
                </span>
                <CheckCircle2 size={12} className="text-[#0E9E83] dark:text-[#00E5FF] shrink-0" />
              </Link>
            </div>
          )}

          {/* Title */}
          <Link href={`/project/${project.slug}`}>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-2 leading-snug mb-1.5">
              {project.title}
            </h3>
          </Link>

          {/* Description */}
          {project.shortDescription && !compact && (
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mt-1.5">
              {project.shortDescription}
            </p>
          )}
        </div>

        {/* 3. Card Pricing & Buy Trigger */}
        <div className="pt-3.5 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-semibold leading-none mb-0.5">
              {project.isFree ? t('card.license', 'License') : t('card.price', 'Price')}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
                {project.isFree ? (
                  <span className="text-teal-600 dark:text-teal-400 font-black">{t('card.free', 'FREE')}</span>
                ) : (
                  formatPrice(project.price || 0)
                )}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/project/${project.slug}`}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
            >
              {t('cat.browse', 'Details')} <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={addedToCart}
              className={`inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold text-xs px-3.5 py-2 shadow-sm hover:shadow-teal-500/25 active:scale-95 transition-all ${addedToCart ? 'opacity-70' : ''}`}
            >
              <ShoppingCart size={13} />
              {addedToCart ? 'Added ✓' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
