'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Trash2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import ProjectCard from '@/components/project/ProjectCard';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { API_BASE_URL } from '@/lib/api';

export default function WishlistPage() {
  const { isLoggedIn, token } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || !token) {
      return;
    }

    fetch(`${API_BASE_URL}/wishlist`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data)) {
          setItems(data.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isLoggedIn, token]);

  const handleRemove = async (projectId: string) => {
    setItems(items.filter(item => item.id !== projectId));
    if (token) {
      fetch(`${API_BASE_URL}/wishlist/toggle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ projectId }),
      }).catch(console.error);
    }
  };

  return (
    <main className="relative isolate overflow-hidden">
    <HeroOrbitalGrid />
    <div className="relative z-10 max-w-[1640px] mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0B2545] dark:text-white">My Wishlist</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Saved digital projects, source repositories, and research resources</p>
      </div>

      {!isLoggedIn ? (
        <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-teal-500/20 bg-white/85 p-8 text-center shadow-xl shadow-teal-500/5 backdrop-blur-xl sm:p-12 dark:bg-slate-900/80">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-teal-500/25 bg-teal-500/5 text-teal-500 shadow-[0_0_32px_rgba(20,184,166,0.16)]">
            <span className="absolute -inset-2 rounded-full border border-dashed border-teal-500/35 animate-[spin_24s_linear_infinite]" />
            <span className="absolute inset-1 rounded-full bg-teal-400/5 animate-pulse" />
            <Heart size={30} className="relative" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">Sign in to view your wishlist</h3>
          <p className="text-xs text-gray-400 dark:text-gray-400 mb-6">Your saved items will sync across all your devices.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/login?redirect=/wishlist" className="rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow transition hover:-translate-y-0.5 hover:shadow-teal-500/20">
              Log in to KS Hub
            </Link>
            {[
              { label: 'Academic', href: '/category/academic' },
              { label: 'Tech & Coding', href: '/category/tech-coding' },
              { label: 'Design', href: '/category/design' },
            ].map((category) => (
              <Link key={category.href} href={category.href} className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-[11px] font-semibold text-slate-600 transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-teal-300">
                {category.label}
              </Link>
            ))}
          </div>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-gray-100 dark:bg-white/5 animate-pulse border border-gray-200 dark:border-white/10" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-dashed border-teal-500/25 bg-white/85 p-8 text-center shadow-xl shadow-teal-500/5 backdrop-blur-xl sm:p-12 dark:bg-slate-900/80">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-teal-500/25 bg-teal-500/5 text-teal-500 shadow-[0_0_32px_rgba(20,184,166,0.16)]">
            <span className="absolute -inset-2 rounded-full border border-dashed border-teal-500/30 animate-[spin_22s_linear_infinite]" />
            <Heart size={36} className="animate-pulse" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Your wishlist is empty</h3>
          <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 mb-6">Browse academic theses, software projects, and UI templates to save your favorites.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/explore" className="rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow transition hover:-translate-y-0.5 hover:shadow-teal-500/20">
              Explore Projects
            </Link>
            {[
              { label: 'Academic', href: '/category/academic' },
              { label: 'Tech & Coding', href: '/category/tech-coding' },
              { label: 'Design', href: '/category/design' },
            ].map((category) => (
              <Link key={category.href} href={category.href} className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-[11px] font-semibold text-slate-600 transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-teal-300">
                {category.label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(project => (
            <div key={project.id} className="relative group">
              <ProjectCard project={project} />
              <button
                onClick={() => handleRemove(project.id)}
                className="absolute top-2 right-2 z-20 w-7 h-7 rounded-full bg-white/95 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-600 hover:text-white hover:border-red-600 flex items-center justify-center transition-colors shadow-sm"
                title="Remove from wishlist"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    </main>
  );
}
