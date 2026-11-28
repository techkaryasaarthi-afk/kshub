'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Code2, Briefcase, Palette, FlaskConical, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { t, formatNumber } = useLanguage();

  const iconMap: Record<string, any> = {
    academic: BookOpen,
    'tech-coding': Code2,
    business: Briefcase,
    design: Palette,
    research: FlaskConical,
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setCategories(data.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span
          className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-block"
          style={{ background: 'rgba(14,158,131,0.1)', color: '#0E9E83' }}
        >
          {t('cat.badge', 'Marketplace Taxonomy')}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-4">
          {t('cat.title', 'Marketplace Categories')}
        </h1>
        <p className="text-sm sm:text-base text-gray-500 dark:text-gray-300">
          {t('cat.subtitle', 'Explore specialized digital knowledge disciplines across computer science, business, engineering, and creative design.')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => {
          const Icon = iconMap[cat.slug] || BookOpen;
          return (
            <Link
              key={cat.id || cat.slug}
              href={`/category/${cat.slug}`}
              className="bg-white dark:bg-[#041628] rounded-3xl border border-gray-100 dark:border-white/10 p-8 hover:shadow-xl hover:border-[#0E9E83]/40 dark:hover:border-[#00E5FF]/40 transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-105 bg-teal-50 dark:bg-[#062438]/80 dark:border dark:border-[#00E5FF]/20"
                >
                  <Icon size={26} className="text-[#0E9E83] dark:text-[#00E5FF]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-[#00E5FF] transition-colors mb-2">
                  {t(`cat.${cat.slug.replace('-', '_')}`, cat.name)}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-300 leading-relaxed mb-6">
                  {t(`cat.${cat.slug.replace('-', '_')}_desc`, cat.description)}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-400 dark:text-gray-400">
                  {formatNumber(cat._count?.projects || 0)} {t('cat.resources_count', 'Listed Resources')}
                </span>
                <span
                  className="text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform text-[#0E9E83] dark:text-[#00E5FF]"
                >
                  {t('cat.browse', 'Browse')} <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

