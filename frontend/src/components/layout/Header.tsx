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
  LogIn,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import SearchBar from './SearchBar';
import CategoryDropdown from './CategoryDropdown';
import ProfileDropdown from './ProfileDropdown';
import CountrySelectorModal from './CountrySelectorModal';
import ReferEarnModal from './ReferEarnModal';
import { ApiService } from '@/services/api.service';

function HeaderContent() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { selectedCountry, selectedCurrency, isCountryModalOpen, setIsCountryModalOpen } = useCountry();
  const { t } = useLanguage();

  const [itemCount, setItemCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchFilter, setActiveSearchFilter] = useState<'all' | 'resources' | 'categories' | 'pages'>('all');
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const [resourceSearchResults, setResourceSearchResults] = useState<Array<{ label: string; href: string; group: string }>>([]);
  const [isDiscountClaimed, setIsDiscountClaimed] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [signInPressed, setSignInPressed] = useState(false);

  const trackHeaderNav = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('ks_nav_source', 'header');
    }
  };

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
    { href: '/', label: t('nav.home', 'Home') },
    { href: '/how-it-works', label: t('nav.how_it_works', 'How It Works') },
    { href: '/about', label: t('nav.about', 'About Us') },
  ];

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!searchOpen || searchQuery.trim().length < 2) {
      return;
    }
    let active = true;
    const timer = window.setTimeout(() => {
      ApiService.getSearchSuggestions(searchQuery)
        .then((projects) => {
          if (active) {
            setResourceSearchResults(projects.map((project) => ({
              label: project.title,
              href: `/project/${project.slug}`,
              group: project.category?.name || 'Resource',
            })));
          }
        })
        .catch((error) => {
          console.error('Resource search failed:', error);
          if (active) setResourceSearchResults([]);
        });
    }, 160);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [searchOpen, searchQuery]);

  const SEARCH_LINKS = [
    { label: 'Explore All Resources', href: '/explore', group: 'Marketplace' },
    { label: 'All Categories', href: '/categories', group: 'Marketplace' },
    { label: 'Academic Theses', href: '/category/academic', group: 'Category' },
    { label: 'Tech & Coding', href: '/category/tech-coding', group: 'Category' },
    { label: 'Business Models', href: '/category/business', group: 'Category' },
    { label: 'UI/UX Design Kits', href: '/category/design', group: 'Category' },
    { label: 'Research Papers', href: '/category/research', group: 'Category' },
    { label: 'Trending Assets', href: '/trending', group: 'Marketplace' },
    { label: 'How It Works', href: '/how-it-works', group: 'Help' },
    { label: 'About Karya Saarthi', href: '/about', group: 'Company' },
  ];
  const matchingLinks = SEARCH_LINKS.filter((link) =>
    link.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );
  const allSearchResults = [
    ...(searchQuery.trim().length >= 2 ? resourceSearchResults : []),
    ...matchingLinks,
  ];
  const searchResults = allSearchResults.filter((result) => {
    const matchesText = !searchQuery.trim() || result.label.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesFilter = activeSearchFilter === 'all'
      || (activeSearchFilter === 'resources' && resourceSearchResults.some((resource) => resource.href === result.href))
      || (activeSearchFilter === 'categories' && result.group === 'Category')
      || (activeSearchFilter === 'pages' && result.group !== 'Category' && !resourceSearchResults.some((resource) => resource.href === result.href));
    return matchesText && matchesFilter;
  });

  const highlightSearchMatch = (label: string) => {
    const query = searchQuery.trim();
    if (!query) return label;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return label.split(new RegExp(`(${escaped})`, 'ig')).map((part, index) =>
      part.toLowerCase() === query.toLowerCase()
        ? <mark key={`${part}-${index}`} className="rounded bg-teal-200/70 text-teal-900 dark:bg-teal-400/20 dark:text-teal-200">{part}</mark>
        : part
    );
  };

  const handleSignInMouseDown = () => setSignInPressed(true);
  const handleSignInMouseUp = () => setSignInPressed(false);
  const handleSignInMouseLeave = () => setSignInPressed(false);

  const isSignInActive = pathname === '/login' || pathname === '/signup';
  const isRequestResourceActive = pathname === '/post-project';

  return (
    <>
      {/* ============================================================ */}
      {/* TIER 1: Slim Announcement & Utility Bar (36px)               */}
      {/* ============================================================ */}
      <div className="bg-teal-50/80 text-teal-800 border-b border-teal-200/60 dark:bg-slate-900/90 dark:text-teal-300 dark:border-slate-800">
        <div className="w-full max-w-[1640px] mx-auto min-h-9 px-3 sm:px-8 lg:px-12 py-1 flex items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-xs">
          {/* Left: Refer & Earn */}
          <Link
            href="/referral"
            onClick={trackHeaderNav}
            className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 hover:bg-emerald-500/10 border border-emerald-200 hover:border-emerald-400/60 text-emerald-700 hover:text-emerald-800 dark:bg-white/5 dark:hover:bg-emerald-500/15 dark:border-white/10 dark:hover:border-emerald-400/50 dark:text-emerald-300 dark:hover:text-emerald-200 font-bold tracking-wide transition-all whitespace-nowrap"
          >
            <Gift size={13} className="text-emerald-600 dark:text-emerald-400 group-hover:rotate-12 transition-transform" />
            <span className="uppercase text-[10px] sm:text-[11px] font-black">Refer & Earn Program</span>
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </Link>

          {/* Center: Promo ticker */}
          <div className="hidden md:flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse shrink-0" />
            <span className="text-slate-600 dark:text-slate-300 truncate">
              Festive Offer: <strong className="text-amber-600 dark:text-[#FBBF24] font-black">Flat 20% OFF</strong> on Premium Research Papers, Codebases & Templates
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
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 hover:border-teal-400/60 px-2.5 sm:px-3.5 py-1 text-[10px] sm:text-xs font-semibold text-slate-800 dark:text-slate-100 shadow-2xs transition-all duration-200 cursor-pointer"
            aria-label="Select country and currency"
            aria-expanded={isCountryModalOpen}
          >
            <Globe size={14} className="text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="font-bold whitespace-nowrap">{selectedCountry.code} <span className="hidden sm:inline">•</span> {selectedCurrency.symbol} {selectedCurrency.code}</span>
            <span className="hidden sm:inline-flex rounded-full bg-teal-600/15 dark:bg-teal-400/15 text-teal-700 dark:text-teal-300 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap">
              195+ Countries
            </span>
            <ChevronDown size={12} className={`transition-transform duration-200 ${isCountryModalOpen ? 'rotate-180' : ''}`} />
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
        className={`sticky top-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-[#07111A]/90 border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}
      >
        <div className="w-full max-w-[1640px] mx-auto h-[72px] px-3 sm:px-8 lg:px-12 flex items-center justify-between gap-2 lg:gap-4">
          {/* Left: Brand */}
          <Link href="/" onClick={trackHeaderNav} className="flex items-center gap-2.5 shrink-0 group">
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
              <div key={l.href} className="flex items-center relative">
                <Link
                  href={l.href}
                  onClick={trackHeaderNav}
                  className={`relative px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive(l.href)
                      ? 'bg-teal-500/12 text-teal-700 dark:text-teal-300 font-semibold border border-teal-500/25 shadow-sm shadow-teal-500/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-teal-700 hover:bg-slate-100/80 dark:hover:bg-white/5 hover:border-transparent'
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse-glow" aria-hidden="true" />
                  )}
                </Link>
                {l.href === '/' && <CategoryDropdown variant="light" label="Categories" />}
              </div>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <button
              type="button"
              onClick={() => { setSearchOpen(true); setActiveSearchFilter('all'); }}
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 hover:border-teal-500/60 hover:bg-white dark:hover:bg-slate-800 px-3.5 py-1.5 text-xs text-slate-500 dark:text-slate-400 transition-all cursor-pointer"
              title="Search (⌘K)"
              aria-label="Open search"
            >
              <Search size={15} />
              <span className="hidden md:inline whitespace-nowrap">Quick search...</span>
              <kbd className="hidden sm:inline-flex items-center rounded border border-slate-300/80 dark:border-slate-700 bg-white/70 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">⌘K</kbd>
            </button>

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
              onClick={trackHeaderNav}
              className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-rose-500 transition-colors"
              aria-label="Wishlist"
              title="Wishlist"
            >
              <Heart size={18} />
            </Link>

            <Link
              href="/cart"
              onClick={trackHeaderNav}
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label={`Cart with ${itemCount} items`}
              title="Cart"
            >
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-emerald-600 text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white dark:ring-slate-900 animate-in zoom-in-95 duration-150">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {user && (
              <div className="hidden sm:block">
                <ProfileDropdown variant="light" />
              </div>
            )}

            {/* Request Resource Button - Dynamic gradient with hover/active states */}
            <Link
              href="/post-project"
              onClick={trackHeaderNav}
              aria-label="Request a resource"
              title="Request a resource"
              className={`ml-1 hidden sm:flex items-center gap-1.5 font-semibold text-xs sm:text-sm rounded-full px-4 lg:px-5 py-2.5 shadow-sm transition-all duration-200 whitespace-nowrap relative overflow-hidden ${isRequestResourceActive ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold shadow-teal-500/25' : 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 hover:from-amber-400 hover:to-yellow-500 hover:shadow-teal-500/25 hover:-translate-y-0.5'}`}
            >
              <Zap size={15} className="fill-current" />
              <span className="hidden xl:inline whitespace-nowrap">{t('nav.estimate', 'Request Resource')}</span>
            </Link>

            {/* Sign In Button - Click/active state color transformation */}
            {!user && (
              <Link
                href="/login"
                onClick={trackHeaderNav}
                className={`hidden sm:flex items-center gap-1.5 px-4 lg:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap border-2 ${
                  isSignInActive || signInPressed
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-transparent shadow-md shadow-teal-500/25 scale-[0.98]'
                    : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 dark:hover:border-teal-400 dark:hover:bg-teal-950/70 dark:hover:text-teal-300'
                }`}
                onMouseDown={handleSignInMouseDown}
                onMouseUp={handleSignInMouseUp}
                onMouseLeave={handleSignInMouseLeave}
              >
                <LogIn size={14} className="fill-current" />
                <span>{t('nav.sign_in', 'Sign In')}</span>
              </Link>
            )}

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
      {/* Command Palette Search Modal (⌘K)                            */}
      {/* ============================================================ */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-16 sm:pt-24">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-teal-500/25 shadow-[0_24px_80px_-24px_rgba(13,148,136,0.35)] overflow-hidden animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none">
            <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-slate-200/80 dark:border-slate-700/80">
              <Search size={18} className="text-slate-400 shrink-0" />
              <input
                id="ks-command-search"
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setActiveSearchIndex(0); }}
                aria-label="Search resources, categories, and pages"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveSearchIndex((index) => searchResults.length ? Math.min(index + 1, searchResults.length - 1) : 0);
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveSearchIndex((index) => Math.max(index - 1, 0));
                  } else if (e.key === 'Enter' && searchResults[activeSearchIndex]) {
                    e.preventDefault();
                    window.location.assign(searchResults[activeSearchIndex].href);
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search resources, categories, pages..."
                className="flex-1 bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                aria-controls="ks-command-search-results"
                aria-activedescendant={searchResults[activeSearchIndex] ? `ks-command-result-${activeSearchIndex}` : undefined}
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-500 dark:text-slate-300">ESC</kbd>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-5 sm:px-6 py-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 shrink-0">Show</span>
              {[
                ['all', 'All'],
                ['resources', 'Resources'],
                ['categories', 'Categories'],
                ['pages', 'Pages'],
              ].map(([filter, label]) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => { setActiveSearchFilter(filter as typeof activeSearchFilter); setActiveSearchIndex(0); }}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${activeSearchFilter === filter ? 'border-teal-500 bg-teal-500/10 text-teal-700 dark:text-teal-300' : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:border-teal-400/60'}`}
                >
                  {label}
                </button>
              ))}
              <span className="ml-1 text-[11px] font-semibold text-slate-400 shrink-0">Quick categories</span>
              {['Academic', 'Tech & Coding', 'Business', 'Design', 'Research'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => { setSearchQuery(tag); setActiveSearchFilter('categories'); setActiveSearchIndex(0); }}
                  className="shrink-0 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:border-teal-400/60 hover:bg-teal-50 dark:hover:bg-teal-500/10 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div id="ks-command-search-results" role="listbox" aria-label="Search results" className="max-h-[50vh] overflow-y-auto p-3 sm:p-4">
              {searchResults.length > 0 ? (
                searchResults.map((r, index) => (
                  <Link
                    key={r.href}
                    id={`ks-command-result-${index}`}
                    href={r.href}
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); trackHeaderNav(); }}
                    onMouseEnter={() => setActiveSearchIndex(index)}
                    role="option"
                    aria-selected={activeSearchIndex === index}
                    className={`flex items-center justify-between gap-4 px-4 py-3 rounded-2xl border transition-all group ${activeSearchIndex === index ? 'bg-teal-50 border-teal-300/70 shadow-sm shadow-teal-500/10 dark:bg-teal-500/10 dark:border-teal-500/25' : 'border-transparent hover:bg-teal-50/70 dark:hover:bg-white/5'}`}
                  >
                    <span className={`text-sm font-semibold ${activeSearchIndex === index ? 'text-teal-700 dark:text-teal-300' : 'text-slate-700 dark:text-slate-200'}`}>{highlightSearchMatch(r.label)}</span>
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{r.group}</span>
                  </Link>
                ))
              ) : (
                <p className="px-3 py-6 text-center text-sm text-slate-400">No results for “{searchQuery}”</p>
              )}
            </div>

            <div className="px-5 sm:px-6 py-3 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>Use ↑ ↓ to navigate</span>
              <span><kbd className="rounded border border-slate-200 dark:border-slate-700 px-1.5 py-0.5">↵</kbd> to open <span className="mx-1.5">·</span> <kbd className="rounded border border-slate-200 dark:border-slate-700 px-1.5 py-0.5">ESC</kbd> to close</span>
            </div>
          </div>
        </div>
      )}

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
                    onClick={() => { trackHeaderNav(); setMobileOpen(false); }}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium ${
                      isActive(l.href)
                        ? 'bg-teal-500/12 text-teal-700 dark:text-teal-300 font-semibold border border-teal-500/25'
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
                      onClick={() => { trackHeaderNav(); setMobileOpen(false); }}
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
                          onClick={() => { trackHeaderNav(); setMobileOpen(false); }}
                          className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                        >
                          {c.label}
                        </Link>
                      ))}
                      <Link
                        href="/categories"
                        onClick={() => { trackHeaderNav(); setMobileOpen(false); }}
                        className="px-3 py-2 rounded-lg text-sm font-semibold text-teal-600 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-500/10"
                      >
                        View All Categories &rarr;
                      </Link>
                    </div>
                  )}
                </div>
                <Link href="/wishlist" onClick={() => { trackHeaderNav(); setMobileOpen(false); }} className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                  Wishlist
                </Link>
                <Link href="/cart" onClick={() => { trackHeaderNav(); setMobileOpen(false); }} className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                  Cart ({itemCount})
                </Link>
              </nav>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <Link
                  href="/post-project"
                  onClick={() => { trackHeaderNav(); setMobileOpen(false); }}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-white font-bold text-sm bg-gradient-to-r from-teal-600 to-teal-500 active:from-amber-500 active:to-orange-500 active:text-slate-950 active:scale-[0.98] transition-all"
                >
                  <Zap size={15} className="fill-white" />
                  <span>Request Resource</span>
                </Link>
                {!user && (
                  <Link
                    href="/login"
                    onClick={() => { trackHeaderNav(); setMobileOpen(false); }}
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-white border border-slate-300 text-slate-900 dark:bg-white/10 dark:border-white/15 dark:text-slate-100 font-bold text-sm active:bg-teal-600 active:border-teal-600 active:text-white active:scale-[0.98] transition-all"
                  >
                    <LogIn size={14} className="fill-current" />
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