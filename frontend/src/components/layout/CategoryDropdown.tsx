'use client'

import { ChevronDown, BookOpen, Code2, Briefcase, Palette, FlaskConical } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

const categories = [
  { label: 'Academic', href: '/category/academic', icon: BookOpen, description: 'Theses, assignments, lecture notes' },
  { label: 'Tech & Coding', href: '/category/tech-coding', icon: Code2, description: 'Web, mobile, ML, software projects' },
  { label: 'Business', href: '/category/business', icon: Briefcase, description: 'Case studies, plans, presentations' },
  { label: 'Design', href: '/category/design', icon: Palette, description: 'UI kits, templates, branding assets' },
  { label: 'Research Papers', href: '/category/research', icon: FlaskConical, description: 'Journals, surveys, white papers' },
]

interface CategoryDropdownProps {
  variant?: 'dark' | 'light'
  label?: string
}

export default function CategoryDropdown({ variant = 'dark', label = 'Categories' }: CategoryDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const openNow = () => {
    clearTimer()
    setOpen(true)
  }

  // ~150ms close delay so the menu doesn't flicker when moving into the popover
  const closeLater = () => {
    clearTimer()
    closeTimer.current = setTimeout(() => setOpen(false), 150)
  }

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => {
      document.removeEventListener('mousedown', handler)
      clearTimer()
    }
  }, [])

  const isLight = variant === 'light'

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeLater}
    >
      <Link
        href="/categories"
        onClick={() => {
          clearTimer()
          setOpen(false)
        }}
        className={`flex items-center gap-1 text-xs sm:text-sm font-semibold transition-colors duration-150 py-1.5 px-2.5 rounded-lg ${
          isLight
            ? 'text-gray-700 dark:text-gray-200 hover:text-[#0B2545] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span>{label}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </Link>

      {open && (
        <div className="absolute top-full left-0 pt-2 w-72 z-50">
          <div className="bg-white/90 dark:bg-slate-950/85 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/80 shadow-2xl shadow-slate-950/10 dark:shadow-black/30 rounded-2xl overflow-hidden animate-slide-in-down">
            <div className="p-2">
              <p className="text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider px-3 py-2">
                Explore {label}
              </p>
              {categories.map(cat => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => {
                    clearTimer()
                    setOpen(false)
                  }}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-teal-50/80 dark:hover:bg-teal-500/10 ring-1 ring-transparent hover:ring-teal-500/10 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0 transition-transform group-hover:scale-105">
                    <cat.icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-[#00E5FF] transition-colors">
                      {cat.label}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="p-2.5 bg-gray-50 dark:bg-[#061528] border-t border-gray-100 dark:border-white/10 text-center">
              <Link
                href="/categories"
                onClick={() => {
                  clearTimer()
                  setOpen(false)
                }}
                className="text-xs font-bold hover:underline"
                style={{ color: '#0E9E83' }}
              >
                View All Categories &amp; Domains &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}