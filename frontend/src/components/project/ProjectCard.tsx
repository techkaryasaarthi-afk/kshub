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

  const originalPriceInr = Math.round((project.price || 999) * 1.5)

  return (
    <div className="group bg-white dark:bg-[#07172C] rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#0E9E83]/40 dark:hover:border-[#0E9E83]/50 transition-all duration-300 flex flex-col justify-between">
      {/* 1. Card Media Thumbnail */}
      <Link
        href={`/project/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-900 select-none"
      >
        <Image
          src={imgError ? 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&auto=format&fit=crop&q=80' : thumb.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          onError={() => setImgError(true)}
        />

        {/* Gradient Scrim & Watermark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-75" />

        {/* Top Badges: Category */}
        <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white border border-white/20 shadow-sm">
            {project.category?.name || 'Knowledge Asset'}
          </span>
        </div>

        {/* Bottom Thumbnail Strip: File Type / Watermark Pill */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white/90 z-10 pointer-events-none">
          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0E9E83]/90 text-white backdrop-blur-sm">
            {thumb.fileBadge}
          </span>

          <span className="text-[9px] font-semibold text-white/80 bg-black/50 px-1.5 py-0.5 rounded backdrop-blur-xs">
            {project.fileSize || 'Verified File'}
          </span>
        </div>

        {/* Hover Quick Action Indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[1px]">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#0E9E83] shadow-lg transform -translate-y-1 group-hover:translate-y-0 transition-transform">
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
                className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-[#0E9E83] dark:hover:text-[#0E9E83] transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-[9px] font-bold overflow-hidden shrink-0">
                  {project.creator?.name ? project.creator.name.slice(0, 2).toUpperCase() : 'KS'}
                </div>
                <span className="font-semibold truncate max-w-[140px]">
                  {project.creator?.name || 'Dr. Rajesh Sharma'}
                </span>
                <CheckCircle2 size={12} className="text-[#0E9E83] shrink-0" />
              </Link>

              <span className="text-[11px] text-gray-400 flex items-center gap-1">
                <Download size={11} /> {formatNumber(project.downloadsCount ?? 142)}
              </span>
            </div>
          )}

          {/* Title */}
          <Link href={`/project/${project.slug}`}>
            <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-[#0E9E83] transition-colors text-sm sm:text-[15px] leading-snug line-clamp-2 mb-1.5">
              {project.title}
            </h3>
          </Link>

          {/* Description */}
          {project.shortDescription && !compact && (
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3">
              {project.shortDescription}
            </p>
          )}
        </div>

        {/* 3. Card Pricing & Buy Trigger */}
        <div className="pt-3 border-t border-gray-100 dark:border-white/10 mt-3 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-semibold leading-none mb-0.5">
              {project.isFree ? t('card.license', 'License') : t('card.price', 'Price')}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-black text-[#0B2545] dark:text-white">
                {project.isFree ? (
                  <span className="text-[#0E9E83] font-black">{t('card.free', 'FREE')}</span>
                ) : (
                  formatPrice(project.price || 0)
                )}
              </span>
              {!project.isFree && (
                <span className="text-[10px] text-gray-400 line-through">
                  {formatPrice(originalPriceInr)}
                </span>
              )}
            </div>
          </div>

          <Link
            href={`/project/${project.slug}`}
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#0B2545] dark:text-white bg-gray-100 dark:bg-white/10 hover:bg-[#0E9E83] hover:text-white dark:hover:bg-[#0E9E83] transition-all"
          >
            {t('cat.browse', 'Details')} →
          </Link>
        </div>
      </div>
    </div>
  )
}
