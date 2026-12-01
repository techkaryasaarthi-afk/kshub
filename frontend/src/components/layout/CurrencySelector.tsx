'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

const currencies = [
  { code: 'INR', symbol: '₹', label: 'Indian Rupee' },
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'EUR', symbol: '€', label: 'Euro' },
  { code: 'GBP', symbol: '£', label: 'British Pound' },
]

interface Props {
  variant?: 'header' | 'footer'
}

export default function CurrencySelector({ variant = 'header' }: Props) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(currencies[0])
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
      >
        <span>{selected.symbol}</span>
        <span>{selected.code}</span>
        <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className={`absolute z-50 mt-2 w-52 rounded-xl shadow-2xl bg-white dark:bg-[#081E37] border border-gray-100 dark:border-white/10 overflow-hidden ${
            isFooter ? 'bottom-full top-auto mb-2 left-0' : 'top-full left-0'
          }`}
        >
          {currencies.map(cur => (
            <button
              key={cur.code}
              onClick={() => { setSelected(cur); setOpen(false) }}
              className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors duration-150 hover:bg-gray-50 dark:hover:bg-white/10"
              style={selected.code === cur.code ? { background: 'rgba(14,158,131,0.12)', color: '#0E9E83', fontWeight: 500 } : undefined}
            >
              <span className="w-5 text-center font-semibold text-gray-500 dark:text-gray-400">{cur.symbol}</span>
              <span className={selected.code === cur.code ? 'text-[#0E9E83] dark:text-teal-400' : 'text-gray-700 dark:text-gray-200'}>{cur.code}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto">{cur.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
