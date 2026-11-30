'use client'

import { Search, Loader2 } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ApiService, ProjectSuggestion } from '../../services/api.service'

const placeholders = [
  'Search for thesis, research papers, codebases, templates...',
  'Search university thesis & dissertations...',
  'Search React, Python & Next.js codebases...',
  'Search UI/UX kits, Figma templates...',
  'Search business plans, models & pitch decks...',
]

interface SearchBarProps {
  compact?: boolean
}

export default function SearchBar({ compact = false }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [suggestions, setSuggestions] = useState<ProjectSuggestion[]>([])
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Rotate placeholder text
  useEffect(() => {
    if (focused || query) return
    const interval = setInterval(() => {
      setPlaceholderIndex(i => (i + 1) % placeholders.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [focused, query])

  // Handle outside click to close suggestions
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Live search suggestions with debounce
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const results = await ApiService.getSearchSuggestions(query)
        setSuggestions(results)
        setShowSuggestions(results.length > 0)
      } catch {
        setSuggestions([])
      } finally {
        setLoading(false)
      }
    }, 250)

    return () => clearTimeout(timer)
  }, [query])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setShowSuggestions(false)
    window.location.href = `/explore?search=${encodeURIComponent(query.trim())}`
  }

  if (compact) {
    return (
      <div ref={containerRef} className="relative w-full max-w-[200px] lg:max-w-[260px]">
        <form
          onSubmit={handleSearch}
          className={`flex items-center w-full h-9 rounded-full border transition-all duration-200 overflow-hidden shadow-sm ${
            focused
              ? 'border-teal-600 bg-white dark:bg-slate-800 dark:border-teal-500 ring-2 ring-teal-500/20 shadow-md'
              : 'border-[#CBD5E1] bg-white dark:bg-slate-800 dark:border-slate-600 hover:border-slate-300'
          }`}
        >
          <div className={`pl-3 pr-1 ${focused ? 'text-teal-600 dark:text-teal-400' : 'text-[#64748B] dark:text-slate-400'}`}>
            <Search size={14} />
          </div>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => {
              setFocused(true)
              if (suggestions.length > 0) setShowSuggestions(true)
            }}
            onBlur={() => setFocused(false)}
            placeholder={placeholders[placeholderIndex]}
            className="flex-1 min-w-0 pr-2 py-1 text-xs text-[#0F172A] dark:text-white bg-transparent outline-none placeholder:text-[#64748B] dark:placeholder:text-slate-400"
            aria-label="Search resources"
          />

          {loading && (
            <div className="mr-2">
              <Loader2 size={13} className="animate-spin text-[#0E9E83]" />
            </div>
          )}
        </form>

        {/* Suggestions Dropdown for Compact Search */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-[#081E37] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-50">
            <div className="p-2 border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-black/20 flex justify-between items-center px-3">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Results
              </span>
              <span className="text-[10px] text-gray-400">
                {suggestions.length} found
              </span>
            </div>
            <div className="py-1 max-h-60 overflow-y-auto">
              {suggestions.map(item => (
                <Link
                  key={item.id}
                  href={`/project/${item.slug}`}
                  onClick={() => setShowSuggestions(false)}
                  className="flex items-center justify-between px-3.5 py-2 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors group"
                >
                  <div className="flex-1 pr-2">
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 group-hover:text-[#0E9E83] dark:group-hover:text-[#00E5FF] transition-colors line-clamp-1">
                      {item.title}
                    </p>
                    <span className="text-[10px] text-gray-400">
                      in {item.category?.name || 'General'}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-gray-900 dark:text-white shrink-0">
                    {item.price === 0 ? 'FREE' : `₹${item.price}`}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative w-full min-w-0">
      <form
        onSubmit={handleSearch}
        className="flex items-center w-full rounded-full overflow-hidden transition-all duration-200"
        style={{
          border: `2px solid ${focused ? '#0E9E83' : 'rgba(255,255,255,0.2)'}`,
          boxShadow: focused ? '0 0 0 3px rgba(14,158,131,0.18)' : 'none',
          background: focused ? '#ffffff' : 'rgba(255,255,255,0.1)',
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => {
            setFocused(true)
            if (suggestions.length > 0) setShowSuggestions(true)
          }}
          onBlur={() => setFocused(false)}
          placeholder={placeholders[placeholderIndex]}
          className="flex-1 min-w-0 px-5 py-2.5 text-sm bg-transparent outline-none"
          style={{
            color: focused ? '#111827' : '#ffffff',
          }}
          aria-label="Search projects, papers, and resources"
        />

        {loading && (
          <div className="mr-2">
            <Loader2
              size={16}
              className="animate-spin"
              style={{ color: focused ? '#0E9E83' : '#ffffff' }}
            />
          </div>
        )}

        <button
          type="submit"
          className="flex items-center justify-center w-10 h-10 mr-1 rounded-full shrink-0 transition-colors duration-200"
          style={{ background: '#0E9E83' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#12b898')}
          onMouseLeave={e => (e.currentTarget.style.background = '#0E9E83')}
          aria-label="Search"
        >
          <Search size={16} className="text-white" />
        </button>
      </form>

      {/* Live Search Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#081E37] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-50">
          <div className="p-2 border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 flex justify-between items-center px-4">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Marketplace Results
            </span>
            <span className="text-xs text-gray-400">
              {suggestions.length} found
            </span>
          </div>
          <div className="py-1">
            {suggestions.map(item => (
              <Link
                key={item.id}
                href={`/project/${item.slug}`}
                onClick={() => setShowSuggestions(false)}
                className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group"
              >
                <div className="flex-1 pr-3">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-[#0E9E83] dark:group-hover:text-[#00E5FF] transition-colors line-clamp-1">
                    {item.title}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    in {item.category?.name || 'General'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {item.price === 0 ? 'FREE' : `₹${item.price}`}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="p-2 bg-gray-50 dark:bg-white/5 border-t border-gray-100 dark:border-white/10 text-center">
            <button
              onClick={handleSearch}
              className="text-xs font-semibold hover:underline"
              style={{ color: '#0E9E83' }}
            >
              See all results for &quot;{query}&quot; &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
