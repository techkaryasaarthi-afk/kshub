'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Globe } from 'lucide-react'
import { useLanguage, LANGUAGES } from '@/context/LanguageContext'

interface Props {
  variant?: 'header' | 'footer'
}

export default function LanguageSelector({ variant = 'header' }: Props) {
  const [open, setOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isFooter = variant === 'footer'

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-1.5 text-sm transition-colors duration-150 ${
          isFooter
            ? 'text-white/70 hover:text-white py-2 px-3 rounded-lg border border-white/20 hover:border-white/40'
            : 'text-white/80 hover:text-white py-1.5 px-2.5 rounded-md hover:bg-white/10'
        }`}
        aria-expanded={open}
        title={`Selected Language: ${language.label}`}
      >
        <Globe size={15} />
        <span className="font-bold">{language.code.toUpperCase()}</span>
        <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className={`absolute z-50 mt-2 w-52 rounded-xl shadow-2xl bg-white dark:bg-[#081E37] border border-gray-100 dark:border-white/10 overflow-hidden ${
            isFooter ? 'bottom-full top-auto mb-2 left-0' : 'top-full left-0'
          }`}
        >
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              onClick={() => { setLanguage(lang); setOpen(false) }}
              className="w-full text-left px-4 py-2.5 text-xs sm:text-sm transition-colors duration-150 hover:bg-gray-50 dark:hover:bg-white/10 flex items-center justify-between"
              style={language.code === lang.code ? { background: 'rgba(14,158,131,0.08)', color: '#0E9E83', fontWeight: 600 } : undefined}
            >
              <div className="flex items-center gap-2">
                <span>{lang.flag}</span>
                <span className={language.code === lang.code ? 'text-[#0E9E83]' : 'text-gray-700 dark:text-gray-200'}>{lang.label}</span>
              </div>
              {language.code === lang.code && (
                <span className="text-[#0E9E83] font-bold text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
