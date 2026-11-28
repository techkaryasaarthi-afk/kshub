'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { COUNTRIES_195, CountryItem, QUICK_CURRENCIES, QuickCurrency, EXCHANGE_RATES_TO_INR } from '@/data/countries195';
import { useLanguage, LanguageCode, localizeDigits } from '@/context/LanguageContext';

const COUNTRY_TO_LANG: Record<string, LanguageCode> = {
  IN: 'hi',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  FR: 'fr',
  BE: 'fr',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  CL: 'es',
  AE: 'ar',
  SA: 'ar',
  EG: 'ar',
  QA: 'ar',
  KW: 'ar',
  US: 'en',
  GB: 'en',
  CA: 'en',
  AU: 'en',
};

interface CountryContextType {
  selectedCountry: CountryItem;
  selectedCurrency: {
    code: string;
    symbol: string;
    rate: number;
  };
  selectCountry: (country: CountryItem) => void;
  selectQuickCurrency: (currency: QuickCurrency) => void;
  formatPrice: (inrAmount: number) => string;
  isCountryModalOpen: boolean;
  setIsCountryModalOpen: (open: boolean) => void;
  isReferModalOpen: boolean;
  setIsReferModalOpen: (open: boolean) => void;
  isDiscountClaimed: boolean;
  claimDiscount: () => string;
}

const defaultCountry = COUNTRIES_195.find(c => c.code === 'IN') || COUNTRIES_195[0];

const CountryContext = createContext<CountryContextType | undefined>(undefined);

export function CountryProvider({ children }: { children: React.ReactNode }) {
  const { language, setLanguageByCode } = useLanguage();
  const [selectedCountry, setSelectedCountry] = useState<CountryItem>(defaultCountry);
  const [selectedCurrency, setSelectedCurrency] = useState({
    code: defaultCountry.currencyCode,
    symbol: defaultCountry.currencySymbol,
    rate: 1.0,
  });
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false);
  const [isReferModalOpen, setIsReferModalOpen] = useState(false);
  const [isDiscountClaimed, setIsDiscountClaimed] = useState(false);

  // Restore saved country/currency from localStorage
  useEffect(() => {
    try {
      const savedCode = localStorage.getItem('ks_country_code');
      if (savedCode) {
        const found = COUNTRIES_195.find(c => c.code === savedCode);
        if (found) {
          setSelectedCountry(found);
          const rate = EXCHANGE_RATES_TO_INR[found.currencyCode] || 1.0;
          setSelectedCurrency({
            code: found.currencyCode,
            symbol: found.currencySymbol,
            rate,
          });
        }
      }
      const savedClaimed = localStorage.getItem('ks_discount_claimed');
      if (savedClaimed === 'true') {
        setIsDiscountClaimed(true);
      }
    } catch {}
  }, []);

  const selectCountry = (country: CountryItem) => {
    setSelectedCountry(country);
    const rate = EXCHANGE_RATES_TO_INR[country.currencyCode] || 1.0;
    setSelectedCurrency({
      code: country.currencyCode,
      symbol: country.currencySymbol,
      rate,
    });

    // Auto-sync language if user switches country to a supported locale
    const mappedLang = COUNTRY_TO_LANG[country.code];
    if (mappedLang) {
      setLanguageByCode(mappedLang);
    }

    try {
      localStorage.setItem('ks_country_code', country.code);
      localStorage.setItem('ks_currency_code', country.currencyCode);
    } catch {}
  };

  const selectQuickCurrency = (qc: QuickCurrency) => {
    const matchedCountry = COUNTRIES_195.find(c => c.code === qc.countryCode) || selectedCountry;
    setSelectedCountry(matchedCountry);
    setSelectedCurrency({
      code: qc.currencyCode,
      symbol: qc.symbol,
      rate: qc.rate,
    });

    const mappedLang = COUNTRY_TO_LANG[qc.countryCode];
    if (mappedLang) {
      setLanguageByCode(mappedLang);
    }

    try {
      localStorage.setItem('ks_country_code', qc.countryCode);
      localStorage.setItem('ks_currency_code', qc.currencyCode);
    } catch {}
  };

  const formatPrice = (inrAmount: number) => {
    if (inrAmount === 0) {
      if (language.code === 'hi') return 'मुफ़्त';
      if (language.code === 'es') return 'GRATIS';
      if (language.code === 'fr') return 'GRATUIT';
      if (language.code === 'de') return 'KOSTENLOS';
      if (language.code === 'ar') return 'مجاني';
      return 'FREE';
    }

    const converted = inrAmount * selectedCurrency.rate;

    let locale = 'en-US';
    if (language.code === 'hi') locale = 'hi-IN';
    else if (language.code === 'de') locale = 'de-DE';
    else if (language.code === 'fr') locale = 'fr-FR';
    else if (language.code === 'es') locale = 'es-ES';
    else if (language.code === 'ar') locale = 'ar-EG';

    // Format number according to language locale
    const isDecimal = selectedCurrency.code !== 'INR' && selectedCurrency.code !== 'JPY';
    const numFormatted = new Intl.NumberFormat(locale, {
      minimumFractionDigits: isDecimal ? 2 : 0,
      maximumFractionDigits: isDecimal ? 2 : 0,
    }).format(converted);

    const localizedNum = localizeDigits(numFormatted, language.code);

    if (selectedCurrency.code === 'INR') {
      return `₹${localizedNum}`;
    }
    if (selectedCurrency.code === 'USD' || selectedCurrency.code === 'CAD' || selectedCurrency.code === 'AUD') {
      return `${selectedCurrency.symbol}${localizedNum}`;
    }
    if (selectedCurrency.code === 'GBP') {
      return `£${localizedNum}`;
    }
    if (selectedCurrency.code === 'EUR') {
      return language.code === 'de' || language.code === 'fr' ? `${localizedNum} €` : `€${localizedNum}`;
    }
    return `${selectedCurrency.code} ${localizedNum}`;
  };

  const claimDiscount = () => {
    setIsDiscountClaimed(true);
    try {
      localStorage.setItem('ks_discount_claimed', 'true');
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText('KARYA20');
      }
    } catch {}
    return 'KARYA20';
  };

  return (
    <CountryContext.Provider
      value={{
        selectedCountry,
        selectedCurrency,
        selectCountry,
        selectQuickCurrency,
        formatPrice,
        isCountryModalOpen,
        setIsCountryModalOpen,
        isReferModalOpen,
        setIsReferModalOpen,
        isDiscountClaimed,
        claimDiscount,
      }}
    >
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
}
