'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Lock, Mail, ArrowRight, AlertCircle, Sparkles, KeyRound, ShieldCheck, CheckCircle2, Download, Eye, EyeOff, Globe } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { GoogleAuthModal } from '@/components/auth/GoogleAuthModal';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';
  const { login, sendOtp, verifyOtp, googleLogin } = useAuth();

  const [authMode, setAuthMode] = useState<'password' | 'otp'>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [demoCode, setDemoCode] = useState('');
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [gisActive, setGisActive] = useState(false);
  const gisInitializedRef = useRef(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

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

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      router.push(redirect);
    } else {
      setError(res.message);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address to receive OTP.');
      return;
    }
    setLoading(true);
    setError('');
    setSuccessMsg('');

    const res = await sendOtp(email);
    setLoading(false);

    if (res.success) {
      setOtpSent(true);
      setSuccessMsg(res.message);
    } else {
      setError(res.message);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !otp) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    setLoading(true);
    setError('');

    const res = await verifyOtp(email, otp);
    setLoading(false);

    if (res.success) {
      router.push(redirect);
    } else {
      setError(res.message);
    }
  };

  // Initialize native Google Sign-In button if Google GIS Client ID is present
  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (typeof window !== 'undefined' && clientId && !gisInitializedRef.current) {
      const checkGis = setInterval(() => {
        if ((window as any).google?.accounts?.id) {
          clearInterval(checkGis);
          if (gisInitializedRef.current) return;
          const btn = document.getElementById('googleSignInBtnDiv');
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
                    const res = await googleLogin(response.credential);
                    setLoading(false);
                    if (res.success) router.push(redirect);
                    else setError(res.message);
                  }
                },
              });
              (window as any).google.accounts.id.renderButton(btn, {
                theme: 'outline',
                size: 'large',
                width: 360,
                text: 'continue_with',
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
  }, [googleLogin, redirect, router]);

  const handleGoogleAuth = async () => {
    setError('');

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
                setError(tokenResponse.error_description || 'Google sign in was canceled');
              }
              return;
            }
            if (tokenResponse.access_token) {
              try {
                const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
                }).then((r) => r.json());

                if (userInfo.email) {
                  const res = await googleLogin(userInfo.email, userInfo.name, userInfo.picture, 'BUYER');
                  setLoading(false);
                  if (res.success) router.push(redirect);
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
              const res = await googleLogin(response.credential);
              setLoading(false);
              if (res.success) router.push(redirect);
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

  return (
    <main className="relative isolate overflow-hidden">
    <HeroOrbitalGrid />
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 shadow-2xl shadow-slate-900/10 dark:shadow-black/30 backdrop-blur-xl">
        <section className="relative isolate overflow-hidden min-h-[420px] lg:min-h-full bg-gradient-to-br from-teal-50 via-white to-emerald-50 dark:from-[#07111A] dark:via-[#0B1624] dark:to-[#0B2545] p-8 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col">
            <Link href="/" className="inline-flex items-center gap-3 group w-fit">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-teal-500/30 bg-white shadow-md transition-transform group-hover:scale-105">
                <Image src="/images/ks-hub-logo.jpg" alt="KS Hub Logo" fill sizes="48px" className="object-cover" />
              </div>
              <div className="leading-tight">
                <span className="block text-xl font-black text-slate-900 dark:text-white tracking-tight">KS Hub</span>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-medium">A product by Karya Saarthi</span>
              </div>
            </Link>

            <div className="my-auto py-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                <Sparkles size={13} /> Your knowledge marketplace
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
                Welcome Back to India&apos;s Knowledge &amp; Code Marketplace
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Pick up where you left off and access your trusted global community of creators and learners.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  { icon: ShieldCheck, title: 'Escrow-Protected Purchases', detail: 'Your payment stays protected through delivery.' },
                  { icon: Download, title: 'Instant Source & Thesis Downloads', detail: 'Get verified digital assets right after checkout.' },
                  { icon: Globe, title: '90% Creator Revenue Share', detail: 'A fairer marketplace for independent creators.' },
                ].map(({ icon: Icon, title, detail }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-teal-500/20 bg-white/80 text-teal-700 shadow-sm dark:bg-slate-900/80 dark:text-teal-300">
                      <Icon size={17} />
                    </span>
                    <span>
                      <strong className="block text-sm font-bold text-slate-800 dark:text-slate-100">{title}</strong>
                      <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <ShieldCheck size={15} className="text-teal-600 dark:text-teal-400" />
              Trusted access for buyers and creators worldwide
            </div>
          </div>
        </section>

        <div className="p-6 sm:p-9 lg:p-10">
        <div className="card-elevated shadow-none dark:shadow-none p-0 border-0 dark:border-0 bg-transparent dark:bg-transparent">
        <div className="text-center mb-6">
          <h1 className="text-xl font-extrabold text-[#0B2545] dark:text-white">Sign in to KS Hub</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">A digital knowledge marketplace by <span className="font-semibold text-gray-700 dark:text-gray-200">Karya Saarthi</span></p>
        </div>

        <div className="mb-5 flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/70 p-1 text-xs font-bold">
          <Link href="/login" className="flex-1 rounded-lg bg-white dark:bg-slate-900 px-3 py-2 text-center text-teal-700 dark:text-teal-300 shadow-sm">
            Sign In
          </Link>
          <Link href="/signup" className="flex-1 rounded-lg px-3 py-2 text-center text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
            Create Account
          </Link>
        </div>

        {/* Google One-Click OAuth Button */}
        <div id="googleSignInBtnDiv" className="w-full flex justify-center mb-3 min-h-[44px] empty:hidden"></div>
        {!gisActive && (
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full py-2.5 px-4 mb-4 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#081E37] hover:bg-gray-50 dark:hover:bg-slate-800/50 text-xs font-bold text-gray-700 dark:text-gray-200 flex items-center justify-center gap-2.5 shadow-sm dark:shadow-md transition-all hover:border-gray-300 dark:hover:border-slate-600"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>{loading ? 'Connecting to Google...' : 'Continue with Google'}</span>
          </button>
        )}

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-gray-100 dark:border-slate-800"></div>
          <span className="px-3 text-[11px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">or sign in with</span>
          <div className="flex-1 border-t border-gray-100 dark:border-slate-800"></div>
        </div>

        {/* Auth Mode Tabs (Password vs OTP) */}
        <div className="flex rounded-xl bg-gray-100 dark:bg-slate-800/80 p-1 mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => { setAuthMode('password'); setError(''); }}
            className={`flex-1 py-1.5 rounded-lg transition-all ${
              authMode === 'password' ? 'bg-white dark:bg-[#081E37] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Email &amp; Password
          </button>
          <button
            type="button"
            onClick={() => { setAuthMode('otp'); setError(''); }}
            className={`flex-1 py-1.5 rounded-lg transition-all ${
              authMode === 'otp' ? 'bg-white dark:bg-[#081E37] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            OTP Login
          </button>
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 p-3 rounded-xl bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800/50 text-xs text-teal-800 dark:text-teal-400 flex items-center gap-2">
            <CheckCircle2 size={15} className="shrink-0 text-[#0E9E83] dark:text-teal-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {authMode === 'password' ? (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3.5 text-gray-400" />
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(visible => !visible)}
                  aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  {passwordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-slate-950 text-sm shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-teal-500/30 disabled:opacity-50 mt-5 bg-gradient-to-r from-teal-500 to-emerald-500"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In with Password'}</span>
              <ArrowRight size={16} />
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
                  Enter Email for Verification Code
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                    required
                  />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-full font-bold text-white text-sm shadow flex items-center justify-center gap-2"
                  style={{ background: '#0D9488' }}
                >
                  <KeyRound size={15} />
                  <span>{loading ? 'Sending Code...' : 'Send 6-Digit OTP'}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
                  Enter 6-Digit OTP Sent to Email
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full text-center tracking-widest font-mono text-xl py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  required
                />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-full font-bold text-white text-sm shadow flex items-center justify-center gap-2"
                  style={{ background: '#0E9E83' }}
                >
                  <ShieldCheck size={16} />
                  <span>{loading ? 'Verifying...' : 'Verify OTP & Log In'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setOtpSent(false); setOtp(''); }}
                  className="w-full text-xs text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-100 py-1"
                >
                  ← Use different email
                </button>
              </form>
            )}
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-gray-100 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-bold hover:underline" style={{ color: '#0E9E83' }}>
            Create one now
          </Link>
        </div>

        <p className="mt-4 text-center text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
          By continuing, you agree to our{' '}
          <Link href="/legal/terms" className="text-[#0E9E83] hover:underline font-semibold">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/legal/privacy" className="text-[#0E9E83] hover:underline font-semibold">
            Privacy Policy
          </Link>.
        </p>
      </div>

      <GoogleAuthModal
        isOpen={googleModalOpen}
        onClose={() => setGoogleModalOpen(false)}
        defaultRole="BUYER"
        onSuccess={() => router.push(redirect)}
      />
      </div>
      </div>
    </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400 dark:text-slate-500">Loading sign in...</div>}>
      <LoginContent />
    </Suspense>
  );
}


