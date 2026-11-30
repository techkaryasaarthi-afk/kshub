'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Download,
  CheckCircle2,
  FileCode,
  Sparkles,
  ArrowUpRight,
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
  const thumb = getProjectThumbnail(project)
  const { formatPrice } = useCountry()
  const { t, formatNumber } = useLanguage()

  return (
    <div className="card-anim-border group bg-white dark:bg-slate-900/85 dark:backdrop-blur-xl rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] dark:shadow-xl hover:border-teal-500/60 hover:shadow-xl hover:shadow-teal-500/15 hover:-translate-y-2 active:translate-y-0 active:scale-[0.99] cursor-pointer transition-all duration-300 ease-out flex flex-col justify-between">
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

        {/* Gradient Scrim & Watermark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-75" />

        {/* Top Badges: Category */}
        <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-slate-700/70 text-slate-200">
            {project.category?.name || 'Knowledge Asset'}
          </span>
        </div>

        {/* Bottom Thumbnail Strip: File Type / Watermark Pill */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white/90 z-10 pointer-events-none">
          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0E9E83]/90 text-white backdrop-blur-sm">
            {thumb.fileBadge}
          </span>

          <span className="text-[9px] font-semibold text-slate-800 bg-white/95 dark:bg-slate-800/90 px-1.5 py-0.5 rounded backdrop-blur-sm border border-slate-200/80 dark:border-slate-700 shadow-xs">
            {project.fileSize || 'Verified File'}
          </span>
        </div>

        {/* Hover Quick Action Indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black/40 group-hover:brightness-75">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 bg-emerald-500 group-hover:bg-emerald-400 px-4 py-2 rounded-full shadow-lg transform -translate-y-1 group-hover:translate-y-0 transition-transform">
            View Deliverable <ArrowUpRight size={13} />
          </span>
        </div>
      </Link>

      {/* 2. Card Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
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

              <span className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <Download size={11} /> {formatNumber(project.downloadsCount ?? 142)}
              </span>
            </div>
          )}

          {/* Title */}
          <Link href={`/project/${project.slug}`}>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors text-sm sm:text-[15px] leading-snug line-clamp-2 mb-1.5">
              {project.title}
            </h3>
          </Link>

          {/* Description */}
          {project.shortDescription && !compact && (
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-3">
              {project.shortDescription}
            </p>
          )}
        </div>

        {/* 3. Card Pricing & Buy Trigger */}
        <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 mt-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-semibold leading-none mb-0.5">
              {project.isFree ? t('card.license', 'License') : t('card.price', 'Price')}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white tabular-nums">
                {project.isFree ? (
                  <span className="text-teal-600 dark:text-teal-400 font-black">{t('card.free', 'FREE')}</span>
                ) : (
                  formatPrice(project.price || 0)
                )}
              </span>
            </div>
          </div>

          <Link
            href={`/project/${project.slug}`}
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-teal-600 hover:text-white dark:hover:bg-teal-500 dark:hover:text-slate-950 transition-all"
          >
            {t('cat.browse', 'Details')} <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
