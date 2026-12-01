'use client';

import React, { useState } from 'react';
import { X, Mail, ShieldCheck, KeyRound, AlertCircle, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRole?: 'BUYER' | 'SELLER' | 'BOTH';
  referralCode?: string;
  onSuccess: () => void;
}

export function GoogleAuthModal({
  isOpen,
  onClose,
  defaultRole = 'BUYER',
  referralCode,
  onSuccess,
}: GoogleAuthModalProps) {
  const { sendOtp, verifyOtp, googleLogin } = useAuth();

  const [step, setStep] = useState<'prompt' | 'otp' | 'client_id'>('prompt');
  const [googleEmail, setGoogleEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [role, setRole] = useState<'BUYER' | 'SELLER' | 'BOTH'>(defaultRole);
  const [demoOtp, setDemoOtp] = useState('');
  const [customClientId, setCustomClientId] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoNotice, setInfoNotice] = useState('');

  if (!isOpen) return null;

  // 1. Try Supabase Native Google OAuth redirect
  const handleSupabaseOAuth = async () => {
    setLoading(true);
    setError('');
    setInfoNotice('');

    try {
      const { data, error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (oauthErr) {
        setLoading(false);
        setInfoNotice(
          'Notice: Supabase Google Provider requires Google Cloud credentials in your Supabase Console. Use the Real Google Email Verification below to authenticate securely right now.'
        );
        return;
      }

      if (data?.url) {
        // Check if provider is actually active to avoid redirecting to raw JSON error page
        try {
          const testRes = await fetch(data.url, { method: 'GET' });
          if (!testRes.ok) {
            const errData = await testRes.json().catch(() => ({}));
            setLoading(false);
            setInfoNotice(
              errData.msg || 'Google Provider is not yet enabled in your Supabase Authentication settings. Use the 1-Click Google Email Verification below to log in instantly!'
            );
            return;
          }
        } catch {
          // If browser CORS prevents pre-flight, proceed
        }
        window.location.href = data.url;
      }
    } catch (err: any) {
      setLoading(false);
      setInfoNotice(
        'Google OAuth provider requires configuration in Supabase Console. Please verify your real Google account below.'
      );
    }
  };

  // 2. Real Google Email OTP verification
  const handleSendVerificationCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoNotice('');

    const cleanEmail = googleEmail.trim().toLowerCase();
    if (!cleanEmail) {
      setError('Please enter your real Google account email address.');
      return;
    }

    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Please provide a valid email format (e.g. yourname@gmail.com).');
      return;
    }

    setLoading(true);
    const res = await sendOtp(cleanEmail, referralCode);
    setLoading(false);

    if (res.success) {
      setStep('otp');
    } else {
      setError(res.message || 'Unable to send security verification code.');
    }
  };

  // 3. Confirm OTP and complete login
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!otp.trim()) {
      setError('Please enter the 6-digit verification code.');
      return;
    }

    setLoading(true);
    const res = await verifyOtp(googleEmail.trim().toLowerCase(), otp.trim(), role);
    setLoading(false);

    if (res.success) {
      onSuccess();
      onClose();
    } else {
      setError(res.message || 'Invalid or expired verification code.');
    }
  };

  // 4. Custom Google Client ID trigger for Google GIS One-Tap
  const handleLaunchGoogleGis = () => {
    const clientIdToUse = customClientId.trim() || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientIdToUse) {
      setError('Please provide your Google OAuth 2.0 Client ID.');
      return;
    }

    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
      setLoading(true);
      setError('');
      try {
        (window as any).google.accounts.id.initialize({
          client_id: clientIdToUse,
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: false,
          callback: async (response: any) => {
            if (response.credential) {
              const res = await googleLogin(response.credential, undefined, undefined, role, referralCode);
              setLoading(false);
              if (res.success) {
                onSuccess();
                onClose();
              } else {
                setError(res.message || 'Google token validation failed');
              }
            } else {
              setLoading(false);
              setError('Google verification did not return valid credentials.');
            }
          },
        });
        (window as any).google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            setLoading(false);
          }
        });
      } catch (err: any) {
        setLoading(false);
        setError(err.message || 'Failed to trigger Google One-Tap picker.');
      }
    } else {
      setError('Google Identity Services script is still loading. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-[#081E37] rounded-3xl shadow-2xl dark:shadow-xl border border-gray-100 dark:border-white/10 overflow-hidden">
        {/* Top Header */}
        <div className="p-6 pb-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between" style={{ background: '#0D9488' }}>
          <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white dark:bg-[#081E37] flex items-center justify-center shadow-md dark:shadow-xl shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Real Google Authentication</h3>
              <p className="text-[11px] text-teal-300">Verified identity check on Supabase</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 dark:bg-slate-800/80 hover:bg-white/20 dark:hover:bg-slate-700/80 text-white flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {infoNotice && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 text-[11px] text-amber-800 dark:text-amber-400 flex items-start gap-2">
              <AlertCircle size={15} className="shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              <span>{infoNotice}</span>
            </div>
          )}

          {step === 'prompt' && (
            <div className="space-y-4">
              {/* Option 1: Native Google OAuth Trigger */}
              <button
                type="button"
                onClick={handleSupabaseOAuth}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#081E37] hover:bg-gray-50 dark:hover:bg-slate-800/50 text-xs font-bold text-gray-700 dark:text-gray-200 flex items-center justify-center gap-2.5 shadow-sm dark:shadow-md transition-all hover:border-[#0E9E83] dark:hover:border-teal-400"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Trigger Supabase Google Redirect</span>
                <ExternalLink size={13} className="text-gray-400 dark:text-slate-500" />
              </button>

              <div className="flex items-center my-2">
                <div className="flex-1 border-t border-gray-100 dark:border-slate-800"></div>
                <span className="px-2.5 text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Or verify real Google email
                </span>
                <div className="flex-1 border-t border-gray-100 dark:border-slate-800"></div>
              </div>

              {/* Option 2: Real Google Email Verification Form */}
              <form onSubmit={handleSendVerificationCode} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
                    Your Real Google Email Address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-3.5 text-gray-400 dark:text-slate-500" />
                    <input
                      type="email"
                      value={googleEmail}
                      onChange={e => setGoogleEmail(e.target.value)}
                      placeholder="e.g. anuj.patel@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 text-xs focus:outline-none focus:border-[#0E9E83]"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-1">
                    Only your verified email is registered to your Supabase account. No dummy emails are used.
                  </p>
                </div>

                {/* Account Role */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5">
                    Account Role
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['BUYER', 'SELLER', 'BOTH'] as const).map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                          role === r
                          ? 'border-[#0E9E83] bg-teal-50 dark:bg-teal-900/20 text-[#0E9E83] dark:text-teal-400 shadow-sm dark:shadow-md'
                          : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        {r.charAt(0) + r.slice(1).toLowerCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-full font-bold text-white text-xs shadow-md flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                  style={{ background: '#0E9E83' }}
                >
                  <ShieldCheck size={16} />
                  <span>{loading ? 'Sending Code...' : 'Verify My Google Account'}</span>
                  <ArrowRight size={14} />
                </button>
              </form>

              {/* Advanced Google One-Tap toggle */}
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setStep('client_id')}
                  className="text-[11px] font-semibold text-gray-500 dark:text-slate-400 hover:text-[#0B2545] dark:hover:text-teal-400 underline"
                >
                  Configure Google Cloud OAuth Client ID
                </button>
              </div>
            </div>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-900/20 text-[#0E9E83] dark:text-teal-400 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-sm font-bold text-[#0B2545] dark:text-white">Check Your Google Account</h4>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                  We sent a 6-digit security code to <strong className="text-gray-800 dark:text-slate-100">{googleEmail}</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-1.5 text-center">
                  Enter 6-Digit OTP Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full text-center tracking-widest font-mono text-xl py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 focus:outline-none focus:border-[#0E9E83]"
                  autoFocus
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full font-bold text-white text-xs shadow-md flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                style={{ background: '#0E9E83' }}
              >
                <KeyRound size={15} />
                <span>{loading ? 'Authenticating...' : 'Confirm & Authenticate Real Account'}</span>
              </button>

              <button
                type="button"
                onClick={() => { setStep('prompt'); setOtp(''); }}
                className="w-full text-xs text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-100 py-1"
              >
                ← Use different Google email
              </button>
            </form>
          )}

          {step === 'client_id' && (
            <div className="space-y-3.5">
              <div className="text-left">
                <h4 className="text-sm font-bold text-[#0B2545] dark:text-white">Google Cloud OAuth Setup</h4>
                <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-1">
                  Paste your Google Client ID to launch Google&apos;s native GIS popup directly:
                </p>
              </div>

              <input
                type="text"
                value={customClientId}
                onChange={e => setCustomClientId(e.target.value)}
                placeholder="xxxx-yyyy.apps.googleusercontent.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 text-xs font-mono focus:outline-none focus:border-[#0E9E83]"
              />

              <button
                type="button"
                onClick={handleLaunchGoogleGis}
                disabled={loading}
                className="w-full py-2.5 rounded-full font-bold text-white text-xs shadow"
                style={{ background: '#0D9488' }}
              >
                {loading ? 'Verifying with Google...' : 'Launch Google One-Tap Popup'}
              </button>

              <button
                type="button"
                onClick={() => setStep('prompt')}
                className="w-full text-xs text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-100 py-1"
              >
                ← Back to email verification
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
