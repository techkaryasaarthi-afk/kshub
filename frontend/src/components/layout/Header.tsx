'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Phone,
  Mail,
  Globe,
  Heart,
  ShoppingBag,
  Bell,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Zap,
  CheckCircle2,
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
                Festive Offer: <strong className="text-[#FFB800] font-black">Flat 20% OFF</strong> on All Project &amp; Software Solutions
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
            {/* Left: Phone & Support Email (Side-by-side matching reference photo) */}
            <div className="flex items-center gap-2 sm:gap-3 text-xs font-semibold">
              <a
                href="tel:+918595025753"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#00E5FF]/40 text-white hover:text-[#00E5FF] transition-all group shadow-xs"
                title="Call Karya Saarthi Support"
              >
                <div className="w-4 h-4 rounded-full bg-[#0E9E83]/30 text-[#00E5FF] flex items-center justify-center shrink-0">
                  <Phone size={10} />
                </div>
                <span>+91-8595025753</span>
              </a>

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
              <div className="hidden md:flex flex-1 items-center justify-center px-2 lg:px-4">
                <SearchBar compact={true} />
              </div>

              {/* Right: Saarthi Xpress, WhatsApp, Gmail, Theme Toggle, Auth & Get Estimate */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {/* Saarthi Xpress Button */}
                <button
                  onClick={() => setEstimateOpen(true)}
                  className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black text-black shadow-sm transition-transform hover:scale-105"
                  style={{ background: '#FFB800' }}
                >
                  <span className="w-2 h-2 rounded-full bg-black animate-ping"></span>
                  <span>{t('nav.express', 'Saarthi Xpress')}</span>
                </button>

                {/* WhatsApp Button */}
                <a
                  href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20need%20assistance%20with%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm transition-transform hover:scale-110"
                  style={{ background: '#25D366' }}
                  title="Chat on WhatsApp (+91-8595025753)"
                  aria-label="WhatsApp"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </a>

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

                {/* Get Estimate Primary CTA */}
                <button
                  onClick={() => setEstimateOpen(true)}
                  className="hidden sm:flex items-center gap-1.5 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-all shadow-md hover:shadow-lg shrink-0 hover:opacity-95"
                  style={{ background: '#0E9E83' }}
                >
                  <span>{t('nav.estimate', 'Get Estimate')}</span>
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
                  Flat 20% OFF on All Solutions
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
                <span>Saarthi Xpress &amp; Instant Estimate</span>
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
                  <span>Post a Project</span>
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

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href="https://wa.me/918595025753"
                    className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-white font-bold text-xs shadow-sm"
                    style={{ background: '#25D366' }}
                  >
                    <span>WhatsApp</span>
                  </a>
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
