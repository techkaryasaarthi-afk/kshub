'use client';

import React, { useState, useMemo } from 'react';
import { X, Globe, Search, ExternalLink, Zap } from 'lucide-react';
import { useCountry } from '@/context/CountryContext';
import { COUNTRIES_195, CountryItem, QUICK_CURRENCIES } from '@/data/countries195';

export default function CountrySelectorModal() {
  const {
    selectedCountry,
    selectedCurrency,
    selectCountry,
    selectQuickCurrency,
    isCountryModalOpen,
    setIsCountryModalOpen,
  } = useCountry();

  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'All 195' | 'Popular' | 'Asia' | 'Europe' | 'Americas' | 'MEA'>('All 195');
  const [tempCountry, setTempCountry] = useState<CountryItem>(selectedCountry);

  // Sync tempCountry whenever modal opens
  React.useEffect(() => {
    if (isCountryModalOpen) {
      setTempCountry(selectedCountry);
    }
  }, [isCountryModalOpen, selectedCountry]);

  // Filter countries by tab and search query
  const filteredCountries = useMemo(() => {
    let list = COUNTRIES_195;

    if (tab === 'Popular') {
      list = list.filter(c => c.popular);
    } else if (tab === 'Asia') {
      list = list.filter(c => c.region === 'Asia');
    } else if (tab === 'Europe') {
      list = list.filter(c => c.region === 'Europe');
    } else if (tab === 'Americas') {
      list = list.filter(c => c.region === 'Americas');
    } else if (tab === 'MEA') {
      list = list.filter(c => c.region === 'MEA');
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        c =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.nativeName.toLowerCase().includes(q) ||
          c.currencyCode.toLowerCase().includes(q) ||
          c.currencySymbol.toLowerCase().includes(q)
      );
    }

    return list;
  }, [tab, search]);

  if (!isCountryModalOpen) return null;

  const handleApply = () => {
    selectCountry(tempCountry);
    setIsCountryModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#081E37] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Top Header */}
        <div className="px-6 pt-6 pb-3 border-b border-gray-100">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#0E9E83] flex items-center justify-center shadow-sm shrink-0">
                <Globe size={22} />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                  <span>Select Your Country</span>
                  <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm sm:text-base">(195 Countries Supported)</span>
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Prices and language automatically convert in real time across the website.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-[#0E9E83] border border-teal-100">
                <span className="w-2 h-2 rounded-full bg-[#0E9E83] animate-pulse"></span>
                <span>195 / 195</span>
              </span>
              <button
                onClick={() => setIsCountryModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Quick Currency Bar */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                <Zap size={13} className="text-amber-500 fill-amber-500" />
                <span>Quick Currency:</span>
              </span>

              <div className="flex items-center gap-1.5 flex-wrap">
                {QUICK_CURRENCIES.map(qc => {
                  const isActive = selectedCurrency.code === qc.currencyCode;
                  return (
                    <button
                      key={qc.label}
                      onClick={() => selectQuickCurrency(qc)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                        isActive
                          ? 'bg-[#0D9488] text-white shadow-sm'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {qc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-xs font-bold text-gray-500 shrink-0">
              <span>Active: </span>
              <span className="text-[#0E9E83]">{selectedCurrency.symbol} {selectedCurrency.code}</span>
            </div>
          </div>
        </div>

        {/* Filter Controls: Search & Tabs */}
        <div className="px-6 py-3 border-b border-gray-100 bg-gray-50/60 space-y-3">
          {/* Search Input */}
          <div className="relative">
            <Search size={17} className="absolute left-3.5 top-3 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search 195 countries or cities (e.g. India, USA, China, Pakistan, London, Tokyo)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-[#0E9E83] focus:ring-2 focus:ring-[#0E9E83]/15 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Region Tabs */}
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-0.5">
            <div className="flex items-center gap-1.5">
              {(['All 195', 'Popular', 'Asia', 'Europe', 'Americas', 'MEA'] as const).map(t => {
                const isActive = tab === t;
                return (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                      isActive
                        ? 'bg-[#0D9488] text-white shadow-sm'
                        : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200'
                    }`}
                  >
                    {t === 'Popular' ? '⭐ Popular' : t}
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-semibold text-gray-400 whitespace-nowrap pl-2">
              {filteredCountries.length} available
            </span>
          </div>
        </div>

        {/* 2-Column Country Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredCountries.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <Globe size={36} className="mx-auto mb-2 opacity-40" />
              <p className="text-sm font-semibold">No countries found matching &quot;{search}&quot;</p>
              <p className="text-xs text-gray-400 mt-1">Try searching by country name, ISO code or currency</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredCountries.map(country => {
                const isSelected = tempCountry.code === country.code;
                return (
                  <div
                    key={country.code}
                    onClick={() => setTempCountry(country)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-[#0E9E83] bg-teal-50/40 shadow-sm ring-1 ring-[#0E9E83]/30'
                        : 'border-gray-200/80 bg-white hover:border-gray-300 hover:bg-gray-50/60'
                    }`}
                  >
                    {/* Left: Code badge & Name */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-700 shrink-0 border border-gray-200">
                        {country.code}
                      </div>
                      <div className="min-w-0 leading-tight">
                        <div className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                          {country.name} <span className="text-gray-400 font-semibold text-xs">({country.code})</span>
                        </div>
                        <div className="text-[11px] text-gray-400 truncate mt-0.5">
                          {country.nativeName}
                        </div>
                      </div>
                    </div>

                    {/* Right: Currency & Radio Checkbox */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-bold text-gray-700 font-mono">
                        {country.currencyCode} <span className="text-gray-400">({country.currencySymbol})</span>
                      </span>
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                          isSelected
                            ? 'border-[#0E9E83] bg-[#0E9E83]'
                            : 'border-gray-300 bg-white'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs font-bold text-gray-700 flex items-center gap-2">
            <span className="text-gray-400 font-normal">Selected:</span>
            <span className="w-2 h-2 rounded-full bg-[#0E9E83]"></span>
            <span>
              {tempCountry.code} {tempCountry.name} ({tempCountry.currencySymbol} {tempCountry.currencyCode})
            </span>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
            <button
              onClick={() => {
                setTab('All 195');
                setSearch('');
              }}
              className="text-xs font-semibold text-gray-500 hover:text-gray-800 flex items-center gap-1"
            >
              <span>Expand View</span>
              <ExternalLink size={12} />
            </button>

            <button
              onClick={handleApply}
              className="px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-white shadow-md transition-all hover:opacity-95"
              style={{ background: '#F59E0B' }}
            >
              Apply &amp; Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
