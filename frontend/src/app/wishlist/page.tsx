'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import ProjectCard from '@/components/project/ProjectCard';

export default function WishlistPage() {
  const { isLoggedIn, token } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || !token) {
      setLoading(false);
      return;
    }

    fetch('http://localhost:5000/api/wishlist', {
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
      fetch('http://localhost:5000/api/wishlist/toggle', {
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
    <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0B2545] dark:text-white">My Wishlist</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Saved digital projects, source repositories, and research resources</p>
      </div>

      {!isLoggedIn ? (
        <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-12 text-center max-w-md mx-auto shadow-sm">
          <Heart size={36} className="mx-auto text-gray-300 dark:text-white mb-3" />
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">Sign in to view your wishlist</h3>
          <p className="text-xs text-gray-400 dark:text-gray-400 mb-6">Your saved items will sync across all your devices.</p>
          <Link
            href="/login?redirect=/wishlist"
            className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow"
            style={{ background: '#0E9E83' }}
          >
            Log in to KS Hub
          </Link>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-gray-100 dark:bg-white/5 animate-pulse border border-gray-200 dark:border-white/10" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-dashed border-gray-200 dark:border-white/15 p-16 text-center max-w-lg mx-auto">
          <Heart size={40} className="mx-auto text-gray-300 dark:text-white mb-3" />
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Your wishlist is empty</h3>
          <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 mb-6">Browse academic theses, software projects, and UI templates to save your favorites.</p>
          <Link
            href="/explore"
            className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow inline-block"
            style={{ background: '#0E9E83' }}
          >
            Explore Projects
          </Link>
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
  );
}
