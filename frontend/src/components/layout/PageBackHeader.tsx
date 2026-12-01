'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

interface PageBackHeaderProps {
  title: string;
  parent?: { label: string; href: string };
}

export default function PageBackHeader({ title, parent }: PageBackHeaderProps) {
  const router = useRouter();
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    const navSource = typeof window !== 'undefined' ? sessionStorage.getItem('ks_nav_source') : null;
    setShowBack(navSource === 'footer');
  }, []);

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      {showBack && (
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:border-teal-500/60 hover:text-teal-600 dark:hover:text-teal-300 hover:-translate-x-0.5 transition-all duration-200 focus-ring"
        >
          <ArrowLeft size={14} />
          Back
        </button>
      )}

      <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 ${showBack ? 'ml-3' : 'ml-auto'}`}>
        <Link href="/" className="inline-flex items-center gap-1 hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
          <Home size={12} />
          Home
        </Link>
        {parent && (
          <>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <Link href={parent.href} className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              {parent.label}
            </Link>
          </>
        )}
        <span className="text-slate-300 dark:text-slate-600">/</span>
        <span className="font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[200px]">{title}</span>
      </nav>
    </div>
  );
}
