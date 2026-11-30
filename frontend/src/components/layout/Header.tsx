'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  Globe,
  ChevronDown,
  Gift,
  ArrowRight,
  Zap,
  Search,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import SearchBar from './SearchBar';
import CategoryDropdown from './CategoryDropdown';
import ProfileDropdown from './ProfileDropdown';
import CountrySelectorModal from './CountrySelectorModal';
import EstimateModal from './EstimateModal';
import ReferEarnModal from './ReferEarnModal';

function HeaderContent() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { selectedCountry, selectedCurrency, setIsCountryModalOpen, setIsReferModalOpen } = useCountry();
  const { t } = useLanguage();

  const [itemCount, setItemCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [isDiscountClaimed, setIsDiscountClaimed] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const readCart = () => {
      try {
        const stored = localStorage.getItem('ks_cart');
        const arr = stored ? JSON.parse(stored) : [];
        setItemCount(Array.isArray(arr) ? arr.length : 0);
      } catch {
        setItemCount(0);
      }
    };
    readCart();
    window.addEventListener('storage', readCart);
    window.addEventListener('ks_cart_change', readCart);
    return () => {
      window.removeEventListener('storage', readCart);
      window.removeEventListener('ks_cart_change', readCart);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (toastMessage) {
      const id = setTimeout(() => setToastMessage(''), 3500);
      return () => clearTimeout(id);
    }
  }, [toastMessage]);

  const handleClaimOffer = () => {
    setIsDiscountClaimed(true);
    setToastMessage('🎉 Offer Claimed! Use code KSHUB20 at checkout for 20% OFF.');
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/about', label: 'About Us' },
  ];

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      {/* ============================================================ */}
      {/* TIER 1: Slim Announcement & Utility Bar (36px)               */}
      {/* ============================================================ */}
      <div className="bg-[#0F172A] text-slate-100 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto h-9 px-3 sm:px-6 flex items-center justify-between gap-3 text-[11px] sm:text-xs">
          {/* Left: Refer & Earn */}
          <button
            onClick={() => setIsReferModalOpen(true)}
            className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/50 text-emerald-300 hover:text-emerald-200 font-bold tracking-wide transition-all whitespace-nowrap"
          >
            <Gift size={13} className="text-emerald-400 group-hover:rotate-12 transition-transform" />
            <span className="uppercase text-[10px] sm:text-[11px] font-black">Refer &amp; Earn Program</span>
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* Center: Promo ticker */}
          <div className="hidden md:flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse shrink-0" />
            <span className="text-slate-300 truncate">
              Festive Offer: <strong className="text-[#FBBF24] font-black">Flat 20% OFF</strong> on Premium Research Papers, Codebases &amp; Templates
            </span>
            <button
              onClick={handleClaimOffer}
              className="shrink-0 bg-[#F59E0B] hover:bg-[#D97706] text-white font-extrabold text-[10px] sm:text-[11px] px-3 py-1 rounded-full shadow-sm transition-transform hover:-translate-y-0.5"
            >
              {isDiscountClaimed ? 'CLAIMED ✓' : 'CLAIM 20% OFF →'}
            </button>
          </div>

          {/* Right: Global selector */}
          <button
            onClick={() => setIsCountryModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/50 text-slate-100 font-medium transition-all whitespace-nowrap"
            aria-label="Select country and currency"
          >
            <Globe size={13} className="text-emerald-400" />
            <span className="font-bold">{selectedCountry.code} {selectedCountry.name}</span>
            <span className="text-[#FBBF24] font-mono font-bold">({selectedCurrency.symbol} {selectedCurrency.code})</span>
            <span className="hidden lg:inline text-emerald-300 text-[10px] font-semibold">• 195 Countries</span>
            <ChevronDown size={12} />
          </button>
        </div>
      </div>

      {/* Claim toast */}
      {toastMessage && (
        <div className="bg-emerald-600 text-white text-xs font-bold py-1.5 px-4 text-center animate-in fade-in slide-in-from-top-1 duration-150">
          {toastMessage}
        </div>
      )}

      {/* ============================================================ */}
      {/* TIER 2: Sticky Glassmorphic Main Navbar (72px)               */}
      {/* ============================================================ */}
      <header
        className={`sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 transition-shadow duration-200 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto h-[72px] px-3 sm:px-6 flex items-center justify-between gap-2 lg:gap-4">
          {/* Left: Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-emerald-500/30 bg-white shadow-sm transition-transform group-hover:scale-105">
              <Image src="/images/ks-hub-logo.jpg" alt="KS Hub Logo" fill sizes="40px" className="object-cover" />
            </div>
            <div className="leading-tight">
              <span className="block text-base font-black text-[#0F172A] dark:text-white tracking-tight">KS Hub</span>
              <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-medium">A product by Karya Saarthi</span>
            </div>
          </Link>

          {/* Center-Left: Nav links */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            {navLinks.map(l => (
              <div key={l.href} className="flex items-center">
                <Link
                  href={l.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive(l.href)
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-emerald-700 hover:bg-slate-100/80 dark:hover:bg-white/5'
                  }`}
                >
                  {l.label}
                </Link>
                {l.href === '/' && <CategoryDropdown variant="light" label="Categories" />}
              </div>
            ))}
          </nav>

          {/* Center-Right: Command search */}
          <div className="hidden md:flex flex-1 min-w-0 items-center justify-center px-1 lg:px-2">
            <div className="relative w-full max-w-[220px] lg:max-w-[300px]">
              <SearchBar compact={true} />
              <kbd className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-2 items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-[10px] font-semibold text-slate-500 dark:text-slate-300 pointer-events-none">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
            </button>

            <Link
              href="/wishlist"
              className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-rose-500 transition-colors"
              aria-label="Wishlist"
              title="Wishlist"
            >
              <Heart size={18} />
            </Link>

            <Link
              href="/cart"
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label={`Cart with ${itemCount} items`}
              title="Cart"
            >
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-emerald-600 text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            <div className="hidden sm:block">
              <ProfileDropdown variant="light" />
            </div>

            <button
              onClick={() => setEstimateOpen(true)}
              className="ml-1 hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs sm:text-sm rounded-full px-4 lg:px-5 py-2.5 shadow-md shadow-emerald-600/20 hover:shadow-lg hover:shadow-emerald-600/30 transition-all duration-200 whitespace-nowrap"
            >
              <Zap size={15} className="fill-white" />
              <span className="whitespace-nowrap">{t('nav.estimate', 'Request Resource')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* Mobile Drawer                                                 */}
      {/* ============================================================ */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-0 right-0 h-full w-[86%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl animate-in slide-in-from-right duration-200 flex flex-col">
            <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200 dark:border-slate-700">
              <span className="text-sm font-black text-[#0F172A] dark:text-white">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto flex-1">
              <div className="md:hidden">
                <SearchBar compact={true} />
              </div>

              <nav className="flex flex-col gap-1">
                {navLinks.map(l => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium ${
                      isActive(l.href)
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                {/* Categories: direct link + expandable sub-links */}
                <div className="rounded-xl">
                  <div className="flex items-center">
                    <Link
                      href="/categories"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      Categories
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileCatOpen(o => !o)}
                      aria-label="Expand categories"
                      aria-expanded={mobileCatOpen}
                      className="px-3 py-2.5 text-slate-500 dark:text-slate-300"
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${mobileCatOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                  {mobileCatOpen && (
                    <div className="ml-3 pl-3 border-l border-slate-200 dark:border-white/10 flex flex-col">
                      {[
                        { label: 'Academic', href: '/category/academic' },
                        { label: 'Tech & Coding', href: '/category/tech-coding' },
                        { label: 'Business', href: '/category/business' },
                        { label: 'Design', href: '/category/design' },
                        { label: 'Research Papers', href: '/category/research' },
                      ].map(c => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setMobileOpen(false)}
                          className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                        >
                          {c.label}
                        </Link>
                      ))}
                      <Link
                        href="/categories"
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2 rounded-lg text-sm font-semibold text-emerald-600 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                      >
                        View All Categories &rarr;
                      </Link>
                    </div>
                  )}
                </div>
                <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                  Wishlist
                </Link>
                <Link href="/cart" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                  Cart ({itemCount})
                </Link>
              </nav>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <button
                  onClick={() => { setMobileOpen(false); setEstimateOpen(true); }}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-white font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600"
                >
                  <Zap size={15} className="fill-white" />
                  <span>Request Resource</span>
                </button>
                {!user && (
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-white border border-slate-300 text-slate-900 font-bold text-sm"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <CountrySelectorModal />
      <ReferEarnModal />
      <EstimateModal isOpen={estimateOpen} onClose={() => setEstimateOpen(false)} />
    </>
  );
}

export default function Header() {
  return (
    <Suspense fallback={null}>
      <HeaderContent />
    </Suspense>
  );
}