'use client'

import { useState, useRef, useEffect } from 'react'
import { User, LayoutDashboard, ShoppingBag, Store, Wallet, LogOut, ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

interface ProfileDropdownProps {
  variant?: 'dark' | 'light'
}

export default function ProfileDropdown({ variant = 'dark' }: ProfileDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { user, isLoggedIn, logout } = useAuth()

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isLight = variant === 'light'

  if (!isLoggedIn || !user) {
    if (isLight) {
      return (
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/login"
            className="text-xs sm:text-sm font-bold bg-white border border-[#CBD5E1] text-[#0F172A] hover:bg-slate-50 dark:bg-white/10 dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/20 py-2 px-5 rounded-full shadow-sm hover:shadow transition-all"
          >
            Sign In
          </Link>
        </div>
      )
    }

    return (
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/login"
          className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-150 py-1.5 px-3 rounded-md hover:bg-white/10"
        >
          Log in
        </Link>
        <Link
          href="/signup"
          className="text-sm font-semibold bg-white hover:bg-white/90 transition-all duration-150 py-1.5 px-4 rounded-full shadow-sm hover:shadow"
          style={{ color: '#0B2545' }}
        >
          Sign up
        </Link>
      </div>
    )
  }

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-2 group p-1 rounded-full transition-colors ${
          isLight ? 'hover:bg-gray-100 dark:hover:bg-white/10' : 'hover:bg-white/10'
        }`}
        aria-expanded={open}
        aria-label="User menu"
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs border border-white/20 shadow-sm"
          style={{ background: '#0E9E83' }}
        >
          {user.name ? user.name.slice(0, 2).toUpperCase() : <User size={16} />}
        </div>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            isLight ? 'text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white' : 'text-white/70 group-hover:text-white'
          } ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-[#081E37] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-[#061528]">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.name}</p>
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{
                  background: user.role === 'SELLER' ? 'rgba(217,166,46,0.15)' : 'rgba(14,158,131,0.15)',
                  color: user.role === 'SELLER' ? '#D9A62E' : '#0E9E83',
                }}
              >
                {user.role}
              </span>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-400 truncate">{user.email}</p>
            {user.walletBalance !== undefined && (
              <div className="mt-2 pt-2 border-t border-gray-200/60 dark:border-white/10 flex justify-between items-center text-xs">
                <span className="text-gray-500 dark:text-gray-400">Wallet Balance:</span>
                <span className="font-bold text-[#0E9E83]">₹{user.walletBalance.toLocaleString('en-IN')}</span>
              </div>
            )}
          </div>

          <div className="p-1.5 space-y-0.5">
            {user.role === 'ADMIN' && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-white rounded-xl shadow-sm transition-colors"
                style={{ background: '#0D9488' }}
              >
                <ShieldCheck size={16} className="text-[#0E9E83]" />
                Admin Moderation Portal
              </Link>
            )}

            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <LayoutDashboard size={16} className="text-gray-400" />
              My Dashboard
            </Link>

            <Link
              href="/dashboard?tab=purchases"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ShoppingBag size={16} className="text-gray-400" />
              Purchased Resources
            </Link>

            {user.role === 'SELLER' || user.role === 'BOTH' ? (
              <Link
                href="/dashboard?tab=seller"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <Store size={16} className="text-gray-400" />
                Creator Studio
              </Link>
            ) : (
              <Link
                href="/become-a-seller"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#D9A62E] rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors"
              >
                <Store size={16} />
                Become a Seller
              </Link>
            )}

            <Link
              href="/dashboard?tab=wallet"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Wallet size={16} className="text-gray-400" />
              Escrow Wallet &amp; Payouts
            </Link>

            <Link
              href="/help"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <HelpCircle size={16} className="text-gray-400" />
              Help &amp; Support
            </Link>
          </div>

          <div className="p-1.5 border-t border-gray-100 dark:border-white/10">
            <button
              onClick={() => {
                setOpen(false)
                logout()
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
