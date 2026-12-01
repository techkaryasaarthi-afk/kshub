'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

function AuthCallbackContent() {
  const router = useRouter();
  const { googleLogin } = useAuth();
  const [status, setStatus] = useState('Verifying your Google Account...');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (sessionError || !session?.user) {
          // Check hash parameters if fragment URL
          const hash = window.location.hash;
          if (hash && hash.includes('access_token')) {
            const params = new URLSearchParams(hash.replace('#', '?'));
            const accessToken = params.get('access_token');
            if (accessToken) {
              const { data: userData } = await supabase.auth.getUser(accessToken);
              if (userData?.user?.email) {
                await syncAndLogin(userData.user);
                return;
              }
            }
          }
          throw new Error(sessionError?.message || 'Could not retrieve verified Google session');
        }

        await syncAndLogin(session.user);
      } catch (err: any) {
        setError(err.message || 'Google account verification failed');
      }
    };

    const syncAndLogin = async (user: any) => {
      setStatus(`Verified Google Account: ${user.email}. Syncing with KS Hub...`);
      const userEmail = user.email;
      const userName = user.user_metadata?.full_name || user.user_metadata?.name || userEmail.split('@')[0];
      const userAvatar = user.user_metadata?.avatar_url || user.user_metadata?.picture;

      let userRole = 'BUYER';
      try {
        const savedRole = localStorage.getItem('ks_signup_role');
        if (savedRole) {
          userRole = savedRole;
          localStorage.removeItem('ks_signup_role');
        }
      } catch {}

      const searchParams = new URLSearchParams(window.location.search);
      const redirectUrl = searchParams.get('redirect') || '/dashboard';

      const res = await googleLogin(userEmail, userName, userAvatar, userRole);
      if (res.success) {
        setStatus('✓ Authenticated! Redirecting to your dashboard...');
        setTimeout(() => router.push(redirectUrl), 800);
      } else {
        setError(res.message || 'Failed to sync Google user with database');
      }
    };

    handleCallback();
  }, [googleLogin, router]);

  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <div className="bg-white dark:bg-slate-900/90 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-xl dark:shadow-xl space-y-4">
        {error ? (
          <>
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
              <AlertCircle size={28} />
            </div>
            <h2 className="text-xl font-bold text-[#0B2545] dark:text-white">Verification Failed</h2>
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
            <button
              onClick={() => router.push('/login')}
              className="mt-4 px-6 py-2 rounded-full text-xs font-bold text-white shadow"
              style={{ background: '#0D9488' }}
            >
              Return to Login
            </button>
          </>
        ) : (
          <>
            <div className="animate-spin w-10 h-10 border-4 border-[#0E9E83] border-t-transparent rounded-full mx-auto" />
            <h2 className="text-lg font-bold text-[#0B2545] dark:text-white">Google Authentication</h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">{status}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-gray-400 dark:text-slate-500">Verifying session...</div>}>
      <AuthCallbackContent />
    </Suspense>
  );
}
