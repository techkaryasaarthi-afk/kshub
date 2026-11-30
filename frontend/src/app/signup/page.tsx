'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { User, Mail, Lock, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { GoogleAuthModal } from '@/components/auth/GoogleAuthModal';

export default function SignupPage() {
  const router = useRouter();
  const { register, googleLogin } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'BUYER' | 'SELLER' | 'BOTH'>('BUYER');
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [gisActive, setGisActive] = useState(false);
  const gisInitializedRef = useRef(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load Google Identity Services script on mount (replaces next/script to avoid TS2322)
  useEffect(() => {
    const src = 'https://accounts.google.com/gsi/client';
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  // Initialize native Google Sign-In button if Google GIS Client ID is present
  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (typeof window !== 'undefined' && clientId && !gisInitializedRef.current) {
      const checkGis = setInterval(() => {
        if ((window as any).google?.accounts?.id) {
          clearInterval(checkGis);
          if (gisInitializedRef.current) return;
          const btn = document.getElementById('googleSignUpBtnDiv');
          if (btn) {
            try {
              gisInitializedRef.current = true;
              (window as any).google.accounts.id.initialize({
                client_id: clientId,
                auto_select: false,
                cancel_on_tap_outside: true,
                use_fedcm_for_prompt: false,
                callback: async (response: any) => {
                  if (response.credential) {
                    setLoading(true);
                    const res = await googleLogin(response.credential, 'Google User', '', role);
                    setLoading(false);
                    if (res.success) router.push('/dashboard');
                    else setError(res.message);
                  }
                },
              });
              (window as any).google.accounts.id.renderButton(btn, {
                theme: 'outline',
                size: 'large',
                width: 360,
                text: 'signup_with',
                shape: 'pill',
              });
              setGisActive(true);
            } catch (e) {
              console.error('Error rendering Google button:', e);
            }
          }
        }
      }, 250);
      return () => clearInterval(checkGis);
    }
  }, [googleLogin, role, router]);

  const handleGoogleSignup = async () => {
    setError('');
    try {
      localStorage.setItem('ks_signup_role', role);
    } catch {}

    const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    // 1. If Google OAuth2 token client is available, open official Google Account Chooser popup
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.oauth2 && googleClientId) {
      setLoading(true);
      try {
        const tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
          client_id: googleClientId,
          scope: 'email profile openid',
          callback: async (tokenResponse: any) => {
            if (tokenResponse.error) {
              setLoading(false);
              if (tokenResponse.error !== 'popup_closed_by_user') {
                setError(tokenResponse.error_description || 'Google signup was canceled');
              }
              return;
            }
            if (tokenResponse.access_token) {
              try {
                const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
                }).then((r) => r.json());

                if (userInfo.email) {
                  const res = await googleLogin(userInfo.email, userInfo.name, userInfo.picture, role);
                  setLoading(false);
                  if (res.success) router.push('/dashboard');
                  else setError(res.message);
                  return;
                }
              } catch (profileErr: any) {
                console.error('Error fetching Google user profile:', profileErr);
              }
            }
            setLoading(false);
          },
        });
        tokenClient.requestAccessToken({ prompt: 'select_account' });
        return;
      } catch (err: any) {
        console.warn('Google OAuth2 popup notice:', err);
      }
    }

    // 2. If Google One-Tap script is initialized, trigger prompt with FedCM disabled
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id && googleClientId) {
      setLoading(true);
      try {
        (window as any).google.accounts.id.initialize({
          client_id: googleClientId,
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: false,
          callback: async (response: any) => {
            if (response.credential) {
              const res = await googleLogin(response.credential, 'Google User', '', role);
              setLoading(false);
              if (res.success) router.push('/dashboard');
              else setError(res.message);
            } else {
              setLoading(false);
            }
          },
        });
        (window as any).google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            setLoading(false);
          }
        });
        return;
      } catch (e) {
        console.warn('Google One-Tap notice:', e);
      }
    }

    // 3. Fallback modal if Google script is blocked or client ID is missing
    setLoading(false);
    setGoogleModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all required registration fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');

    const res = await register(name, email, password, role);
    setLoading(false);

    if (res.success) {
      router.push('/dashboard');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 section-space">
      <div className="card-elevated shadow-xl dark:shadow-2xl p-8 sm:p-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-2 mb-3 group">
            <div className="relative w-14 h-14 rounded-full overflow-hidden shadow-md ring-2 ring-[#0E9E83]/30 bg-white dark:bg-[#081E37] transition-transform group-hover:scale-105">
              <Image
                src="/images/ks-hub-logo.jpg"
                alt="KS Hub Logo"
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-extrabold text-[#0B2545] dark:text-white">KS</span>
              <span className="text-2xl font-extrabold ml-1" style={{ color: '#D9A62E' }}>Hub</span>
            </div>
          </Link>
          <h1 className="text-xl font-extrabold text-[#0B2545] dark:text-white">Join KS Hub</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">A digital knowledge marketplace project by <span className="font-semibold text-gray-700 dark:text-gray-200">Karya Saarthi</span></p>
        </div>

        {/* Google Signup Button */}
        <div id="googleSignUpBtnDiv" className="w-full flex justify-center mb-3 min-h-[44px] empty:hidden"></div>
        {!gisActive && (
          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={loading}
            className="w-full py-2.5 px-4 mb-4 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#081E37] hover:bg-gray-50 dark:hover:bg-slate-800/50 text-xs font-bold text-gray-700 dark:text-gray-200 flex items-center justify-center gap-2.5 shadow-sm dark:shadow-md transition-all hover:border-gray-300 dark:hover:border-slate-600"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>{loading ? 'Connecting to Google...' : 'Sign up with Google'}</span>
          </button>
        )}

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-gray-100 dark:border-slate-800"></div>
          <span className="px-3 text-[11px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">or with email</span>
          <div className="flex-1 border-t border-gray-100 dark:border-slate-800"></div>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Account Role Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Select Your Role:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRole('BUYER')}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${role === 'BUYER'
                  ? 'border-[#0E9E83] bg-teal-50 dark:bg-teal-900/20 text-[#0E9E83] dark:text-teal-400 shadow-sm dark:shadow-md'
                  : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/80'
                  }`}
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => setRole('SELLER')}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${role === 'SELLER'
                  ? 'border-[#D9A62E] bg-amber-50 dark:bg-amber-900/20 text-[#D9A62E] dark:text-amber-400 shadow-sm dark:shadow-md'
                  : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/80'
                  }`}
              >
                Seller
              </button>
              <button
                type="button"
                onClick={() => setRole('BOTH')}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${role === 'BOTH'
                  ? 'border-[#0B2545] bg-slate-100 dark:bg-slate-800/80 text-[#0B2545] dark:text-slate-100 shadow-sm dark:shadow-md'
                  : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/80'
                  }`}
              >
                Both
              </button>
            </div>
            <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-1.5">
              {role === 'BUYER' && 'Browse, purchase, and download verified research and code.'}
              {role === 'SELLER' && 'Publish and monetize academic theses, software, and designs.'}
              {role === 'BOTH' && 'Full marketplace access: purchase resources and sell your own.'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-500" />
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Dr. Aryan Sen"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#0E9E83]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="aryan@university.edu"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#0E9E83]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
              Password (Min. 6 characters)
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#0E9E83]"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full font-bold text-white text-sm shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 disabled:opacity-50 mt-6"
            style={{ background: '#0E9E83' }}
          >
            <span>{loading ? 'Creating Account...' : 'Complete Sign Up'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-slate-400">
          Already registered?{' '}
          <Link href="/login" className="font-bold hover:underline" style={{ color: '#0E9E83' }}>
            Log in to account
          </Link>
        </div>
      </div>

      <GoogleAuthModal
        isOpen={googleModalOpen}
        onClose={() => setGoogleModalOpen(false)}
        defaultRole={role}
        onSuccess={() => router.push('/dashboard')}
      />
    </div>
  );
}

