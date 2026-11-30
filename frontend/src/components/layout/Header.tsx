// KS Hub header & Saarthi 2.0 integration verified
'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Mail,
  Globe,
  Heart,
  ShoppingBag,
  Bell,
  Menu,
  X,
  ChevronDown,
  Zap,
  Sun,
  Moon,
} from 'lucide-react'
import SearchBar from './SearchBar'
import CategoryDropdown from './CategoryDropdown'
import ProfileDropdown from './ProfileDropdown'
import EstimateModal from './EstimateModal'
import { useCountry } from '@/context/CountryContext'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { useLanguage } from '@/context/LanguageContext'

function RouteWatcher({ onClose, onPathChange }: { onClose: () => void; onPathChange: (p: string) => void }) {
  const pathname = usePathname()
  useEffect(() => {
    onClose()
    if (pathname) onPathChange(pathname)
  }, [pathname, onClose, onPathChange])
  return null
}

const mainNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
]

export default function Header() {
  const [currentPath, setCurrentPath] = useState('/')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [estimateOpen, setEstimateOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const {
    selectedCountry,
    selectedCurrency,
    setIsCountryModalOpen,
    setIsReferModalOpen,
    claimDiscount,
    isDiscountClaimed,
  } = useCountry()
  const { user, isLoggedIn } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClaimOffer = () => {
    const code = claimDiscount()
    setToastMessage(`✓ 20% OFF coupon ${code} applied! Copied to clipboard.`)
    setTimeout(() => setToastMessage(''), 3500)
  }

  return (
    <>
      <Suspense fallback={null}>
        <RouteWatcher onClose={handleCloseMobile} onPathChange={setCurrentPath} />
      </Suspense>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          scrolled ? 'shadow-lg shadow-black/10' : ''
        }`}
      >
        {/* ============================================================ */}
        {/* TIER 1: Top Notification Bar (Refer & Earn + 20% OFF Promo) */}
        {/* ============================================================ */}
        <div className="bg-[#061528] text-white border-b border-white/10 py-1.5 px-3 sm:px-6">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between text-[11px] sm:text-xs">
            {/* Left: Refer & Earn Pill */}
            <button
              onClick={() => setIsReferModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#042435]/90 border border-[#00E5FF]/40 text-[#00E5FF] hover:bg-[#00E5FF]/10 font-bold tracking-wide transition-all group shadow-[0_0_12px_rgba(0,229,255,0.15)] text-left"
            >
              <span className="text-yellow-400">⭐</span>
              <span className="uppercase text-[11px] font-black">REFER &amp; EARN PROGRAM &rarr;</span>
            </button>

            {/* Right: Festive Offer Promo */}
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FFB800] animate-pulse"></span>
              <span
                onClick={handleClaimOffer}
                className="text-white/90 text-xs hover:text-white cursor-pointer hidden sm:inline"
              >
                Festive Offer: <strong className="text-[#FFB800] font-black">Flat 20% OFF</strong> on Premium Research Papers, Codebases &amp; Templates
              </span>

              <button
                onClick={handleClaimOffer}
                className="bg-[#FFB800] hover:bg-[#FFA500] text-black font-extrabold text-[10px] sm:text-[11px] px-3 py-1 rounded-full shadow-sm transition-transform hover:scale-105"
              >
                {isDiscountClaimed ? 'CLAIMED 20% OFF ✓' : 'CLAIM 20% OFF →'}
              </button>
            </div>
          </div>
        </div>

        {/* Claim Toast Notice */}
        {toastMessage && (
          <div className="bg-teal-600 text-white text-xs font-bold py-1.5 px-4 text-center animate-in fade-in slide-in-from-top-1 duration-150">
            {toastMessage}
          </div>
        )}

        {/* ============================================================ */}
        {/* TIER 2: Sub-top Utility Bar (Contacts + 195 Countries Selector) */}
        {/* ============================================================ */}
        <div className="bg-[#081E37] text-white/90 border-b border-white/10 py-1.5 px-3 sm:px-6">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between flex-wrap gap-2">
            {/* Left: Support Email */}
            <div className="flex items-center gap-2 sm:gap-3 text-xs font-semibold">
              <a
                href="mailto:support@karyasaarthi.com"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#00E5FF]/40 text-white hover:text-[#00E5FF] transition-all group shadow-xs"
                title="Email Karya Saarthi Support"
              >
                <div className="w-4 h-4 rounded-full bg-[#0E9E83]/30 text-[#00E5FF] flex items-center justify-center shrink-0">
                  <Mail size={10} />
                </div>
                <span>support@karyasaarthi.com</span>
              </a>
            </div>

            {/* Right: 195 Country & Currency & Language Dropdown */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsCountryModalOpen(true)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-medium text-white transition-all hover:border-[#00E5FF]/40 shadow-xs"
                aria-label="Select Country and Currency"
              >
                <Globe size={13} className="text-[#00E5FF]" />
                <span className="font-bold">{selectedCountry.code} {selectedCountry.name}</span>
                <span className="text-[#FFB800] font-mono font-bold">
                  ({selectedCurrency.symbol} {selectedCurrency.code})
                </span>
                <span className="text-[#00E5FF] text-[11px] font-semibold underline underline-offset-1 flex items-center gap-0.5">
                  195 Countries
                  <ChevronDown size={11} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* TIER 3: Main Navbar (Light / Dark Mode Adaptive)             */}
        {/* ============================================================ */}
        <div className="bg-white dark:bg-[#0B2545] border-b border-gray-100 dark:border-white/10 shadow-sm transition-colors duration-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
            <div className="flex items-center justify-between gap-2 lg:gap-4 h-16">
              
              {/* Left: Brand Logo & Links */}
              <div className="flex items-center gap-4 lg:gap-6 shrink-0">
                <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#00E5FF]/30 bg-white shadow-sm shrink-0 transition-transform group-hover:scale-105">
                    <Image
                      src="/images/ks-hub-logo.jpg"
                      alt="KS Hub Official Logo"
                      fill
                      className="object-cover"
                      sizes="40px"
                      priority
                    />
                  </div>
                  <div className="flex flex-col leading-tight">
                    <div className="flex items-baseline">
                      <span className="text-[#0B2545] dark:text-white font-black text-xl tracking-tight">KS</span>
                      <span className="text-[#D9A62E] font-black text-xl tracking-tight ml-1">Hub</span>
                    </div>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium tracking-normal">
                      A product by Karya Saarthi
                    </span>
                  </div>
                </Link>

                {/* Primary Desktop Nav Links with Glowing Cyan Pill for Active Link */}
                <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
                  <Link
                    href="/"
                    className={`text-xs lg:text-[13px] px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                      currentPath === '/'
                        ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/30 font-bold shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                        : 'text-gray-700 dark:text-gray-200 hover:text-[#0B2545] dark:hover:text-white hover:bg-gray-100/70 dark:hover:bg-white/10 font-semibold'
                    }`}
                  >
                    {t('nav.home', 'Home')}
                  </Link>
                  <Link
                    href="/about"
                    className={`text-xs lg:text-[13px] px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                      currentPath === '/about'
                        ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/30 font-bold shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                        : 'text-gray-700 dark:text-gray-200 hover:text-[#0B2545] dark:hover:text-white hover:bg-gray-100/70 dark:hover:bg-white/10 font-semibold'
                    }`}
                  >
                    {t('nav.about', 'About Us')}
                  </Link>
                  <Link
                    href="/how-it-works"
                    className={`text-xs lg:text-[13px] px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                      currentPath === '/how-it-works'
                        ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/30 font-bold shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                        : 'text-gray-700 dark:text-gray-200 hover:text-[#0B2545] dark:hover:text-white hover:bg-gray-100/70 dark:hover:bg-white/10 font-semibold'
                    }`}
                  >
                    {t('nav.how_it_works', 'How It Works')}
                  </Link>
                  <CategoryDropdown variant="light" label={t('nav.categories', 'Categories')} />
                </nav>
              </div>

              {/* Center / Space: Compact Search Bar */}
              <div className="hidden md:flex flex-1 min-w-0 items-center justify-center px-1 lg:px-3">
                <SearchBar compact={true} />
              </div>

              {/* Right: Gmail, Theme Toggle, Auth & Request Resource */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {/* Gmail / Mail Button */}
                <a
                  href="mailto:support@karyasaarthi.com"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm transition-transform hover:scale-110"
                  style={{ background: '#0B2545' }}
                  title="Email support@karyasaarthi.com"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>

                {/* Theme Toggle Button (Desktop & Tablet) */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 text-gray-700 dark:text-amber-300 hover:bg-gray-100 dark:hover:bg-white/20 transition-all shadow-sm"
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {theme === 'dark' ? (
                    <Sun size={17} className="text-amber-400" />
                  ) : (
                    <Moon size={16} className="text-gray-700" />
                  )}
                </button>

                {/* Cart Icon with Counter */}
                <Link
                  href="/cart"
                  className="relative p-2 text-gray-700 dark:text-gray-200 hover:text-[#0B2545] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Shopping Cart"
                >
                  <ShoppingBag size={18} />
                </Link>

                {/* Wishlist */}
                <Link
                  href="/wishlist"
                  className="hidden sm:flex relative p-2 text-gray-700 dark:text-gray-200 hover:text-[#0B2545] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart size={18} />
                </Link>

                {/* Sign In / Profile Dropdown */}
                <ProfileDropdown variant="light" />

                {/* Request Resource Primary CTA */}
                <button
                  onClick={() => setEstimateOpen(true)}
                  className="hidden sm:flex items-center gap-1.5 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-all shadow-md hover:shadow-lg shrink-0 hover:opacity-95 whitespace-nowrap"
                  style={{ background: '#0E9E83' }}
                >
                  <span className="whitespace-nowrap">{t('nav.estimate', 'Request Resource')}</span>
                </button>

                {/* Mobile Menu Hamburger */}
                <button
                  onClick={() => setMobileOpen(prev => !prev)}
                  className="lg:hidden p-2 text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors ml-1"
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                >
                  {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>

            {/* Mobile Search Bar Row (<768px) */}
            <div className="md:hidden pb-3 pt-1">
              <SearchBar compact={true} />
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 dark:border-white/10 bg-white dark:bg-[#07172C] shadow-2xl animate-in slide-in-from-top-2 duration-150 max-h-[85vh] overflow-y-auto">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
              
              {/* Promo Banner Mobile Shortcut */}
              <div
                onClick={handleClaimOffer}
                className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-center cursor-pointer mb-1"
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-black bg-[#FFB800] px-2 py-0.5 rounded-full inline-block mb-1">
                  Special Offer
                </span>
                <p className="text-xs font-bold text-gray-900 dark:text-white">
                  Flat 20% OFF on Research Papers, Codebases &amp; Templates
                </p>
                <p className="text-[11px] text-[#0E9E83] dark:text-[#00E5FF] font-semibold mt-0.5">
                  Tap to copy code: KARYA20
                </p>
              </div>

              {/* Saarthi Xpress Mobile CTA */}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setEstimateOpen(true)
                }}
                className="w-full py-2.5 px-4 rounded-xl font-black text-xs text-black flex items-center justify-center gap-2 shadow-sm"
                style={{ background: '#FFB800' }}
              >
                <Zap size={14} className="fill-black" />
                <span>Request a Resource (Saarthi Xpress)</span>
              </button>

              {/* Main Links */}
              <div className="py-2 space-y-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors"
                >
                  {t('nav.home', 'Home')}
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors"
                >
                  {t('nav.about', 'About Us')}
                </Link>
                <Link
                  href="/how-it-works"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors"
                >
                  {t('nav.how_it_works', 'How It Works')}
                </Link>
                <Link
                  href="/categories"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors"
                >
                  {t('nav.categories', 'Categories')}
                </Link>
                <Link
                  href="/post-project"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm font-bold text-white px-3 py-2.5 rounded-xl mt-2 shadow"
                  style={{ background: '#0E9E83' }}
                >
                  <span>Submit a Resource</span>
                </Link>
              </div>

              {/* Country & Support Contact Details in Mobile Menu */}
              <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex flex-col gap-2">
                {/* Theme Mode Toggle Row in Mobile */}
                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-800 dark:text-gray-200"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Sun size={15} className="text-amber-400" />
                    ) : (
                      <Moon size={15} className="text-gray-600" />
                    )}
                    <span>Appearance:</span>
                  </span>
                  <span className="font-bold text-[#0B2545] dark:text-white capitalize">
                    {theme} Mode ({theme === 'dark' ? '☀️ Switch to Light' : '🌙 Switch to Dark'})
                  </span>
                </button>

                <button
                  onClick={() => {
                    setMobileOpen(false)
                    setIsCountryModalOpen(true)
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-800 dark:text-gray-200"
                >
                  <span className="flex items-center gap-2">
                    <Globe size={15} className="text-[#0E9E83]" />
                    <span>Country &amp; Currency:</span>
                  </span>
                  <span className="font-bold text-[#0B2545] dark:text-white">
                    {selectedCountry.name} ({selectedCurrency.symbol} {selectedCurrency.code})
                  </span>
                </button>

                <div className="grid grid-cols-1 gap-2 pt-1">
                  <a
                    href="mailto:support@karyasaarthi.com"
                    className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-white font-bold text-xs shadow-sm"
                    style={{ background: '#0B2545' }}
                  >
                    <Mail size={13} />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

            </nav>
          </div>
        )}
      </header>

      {/* Responsive Spacer so page content starts cleanly below 3-tier header */}
      <div className="h-[148px] md:h-[140px]" aria-hidden="true" />

      {/* Estimate Modal */}
      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
      />
    </>
  )
}
