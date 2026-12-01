'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Heart,
  AlertCircle,
  Tag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCountry } from '@/context/CountryContext';
import { openRazorpayCheckout } from '@/lib/razorpay';
import { getProjectThumbnail } from '@/lib/thumbnails';
import PageBackHeader from '@/components/layout/PageBackHeader';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { API_BASE_URL } from '@/lib/api';

const TRENDING = [
  { id: 't1', slug: 'deep-learning-lung-cancer-detection', title: 'Deep Learning CT Scan Thesis', price: 1499, category: { name: 'Academic' } },
  { id: 't2', slug: 'enterprise-nextjs-saas-boilerplate', title: 'Next.js SaaS Boilerplate', price: 2499, category: { name: 'Tech & Coding' } },
  { id: 't3', slug: 'fintech-neobank-ui-kit', title: 'Fintech NeoBank UI Kit', price: 0, category: { name: 'Design' } },
];

const CATEGORY_PILLS = [
  { label: 'Academic', href: '/category/academic' },
  { label: 'Tech & Coding', href: '/category/tech-coding' },
  { label: 'Business', href: '/category/business' },
  { label: 'Design', href: '/category/design' },
  { label: 'Research Papers', href: '/category/research' },
];

export default function CartPage() {
  const router = useRouter();
  const { user, isLoggedIn, token, refreshUser } = useAuth();
  const { isDiscountClaimed, formatPrice, selectedCurrency } = useCountry();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [couponCode, setCouponCode] = useState(isDiscountClaimed ? 'KARYA20' : '');
  const [appliedCoupon, setAppliedCoupon] = useState(isDiscountClaimed ? 'KARYA20' : '');

  useEffect(() => {
    let storedItems: any[] = [];
    try {
      const stored = localStorage.getItem('ks_cart');
      if (stored) storedItems = JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }

    const frame = window.requestAnimationFrame(() => {
      setCartItems(Array.isArray(storedItems) ? storedItems : []);
      setLoading(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const rawSubtotal = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);
  const discountAmount = appliedCoupon.toUpperCase() === 'KARYA20' ? Math.round(rawSubtotal * 0.2) : 0;
  const totalAmount = Math.max(0, rawSubtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'KARYA20') {
      setAppliedCoupon('KARYA20');
      setErrorMsg('');
    } else if (!couponCode.trim()) {
      setAppliedCoupon('');
    } else {
      setErrorMsg('Invalid discount coupon code.');
    }
  };

  const releaseCheckoutReservation = async (orderId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/cancel-pending-razorpay-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ orderId }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Unable to release reserved wallet credits');
      if (result.data?.released === false) setErrorMsg(result.message || 'Payment is still processing. Your credits remain reserved.');
      await refreshUser();
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Unable to release reserved wallet credits');
    }
  };

  const handleRazorpayCheckout = async () => {
    if (!isLoggedIn || !token) {
      router.push('/login?redirect=/cart');
      return;
    }
    if (cartItems.length === 0) {
      setErrorMsg('Your cart is empty.');
      return;
    }
    setCheckoutLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE_URL}/orders/create-razorpay-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ projectIds: cartItems.map((i) => i.id) }),
      });
      const data = await res.json();
      if (!data.success || !data.data) throw new Error(data.message || 'Failed to initialize payment order');
      const orderData = data.data;

      if (orderData.isFree || orderData.isWalletCovered) {
        setOrderComplete({
          id: orderData.orderId,
          orderNumber: orderData.orderNumber,
          totalAmount: orderData.amount || 0,
          walletCreditAmount: orderData.walletCreditAmount || 0,
          referralDiscountAmount: orderData.referralDiscountAmount || 0,
          items: orderData.items?.map((item: { id: string; title: string; price: number }) => ({
            ...item,
            project: { title: item.title },
          })),
        });
        if (orderData.walletCreditAmount > 0) await refreshUser();
        setCartItems([]);
        try { localStorage.removeItem('ks_cart'); } catch { }
        setCheckoutLoading(false);
        return;
      }

      await openRazorpayCheckout({
        key: orderData.keyId,
        amount: orderData.amountPaise,
        currency: 'INR',
        orderId: orderData.razorpayOrderId,
        name: 'Karya Saarthi Hub',
        description: `Order: ${orderData.orderNumber} (${cartItems.length} items)`,
        customer: {
          name: user?.name || orderData.customer?.name || 'Karya Saarthi Buyer',
          email: user?.email || orderData.customer?.email || 'buyer@karyasaarthi.com',
          phone: '9876543210',
        },
        onSuccess: async (response) => {
          await finalizePayment(orderData.orderId, response.razorpay_order_id || orderData.razorpayOrderId, response.razorpay_payment_id, response.razorpay_signature);
        },
        onFailure: async (err) => {
          await releaseCheckoutReservation(orderData.orderId);
          setErrorMsg(`Payment cancelled or declined: ${err?.description || 'Transaction unsuccessful'}`);
          setCheckoutLoading(false);
        },
        onDismiss: () => {
          void releaseCheckoutReservation(orderData.orderId);
          setCheckoutLoading(false);
        },
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Checkout failed. Please try again.');
      setCheckoutLoading(false);
    }
  };

  const finalizePayment = async (orderId: string, razorpayOrderId: string, razorpayPaymentId: string, razorpaySignature: string) => {
    try {
      const verifyRes = await fetch(`${API_BASE_URL}/orders/verify-razorpay-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature }),
      });
      const verifyData = await verifyRes.json();
      if (verifyData.success && verifyData.data) {
        setOrderComplete(verifyData.data);
        if (verifyData.data.walletCreditAmount > 0) await refreshUser();
        setCartItems([]);
        try { localStorage.removeItem('ks_cart'); } catch { }
      } else {
        throw new Error(verifyData.message || 'Signature verification rejected by server');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Payment confirmation error. Contact support.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleRemove = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    try { localStorage.setItem('ks_cart', JSON.stringify(updated)); } catch { }
  };

  if (loading) {
    return (
      <main className="relative isolate overflow-hidden">
        <HeroOrbitalGrid />
        <div className="relative z-10 container-page section-space">
          <div className="mx-auto h-56 max-w-3xl animate-pulse rounded-3xl border border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-900/60" />
        </div>
      </main>
    );
  }

  if (orderComplete) {
    return (
      <main className="relative isolate overflow-hidden">
      <HeroOrbitalGrid />
      <div className="relative z-10 container-page section-space text-center animate-fade-up">
        <div className="max-w-[1640px] mx-auto">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 text-white shadow-xl bg-gradient-to-br from-emerald-500 to-teal-600">
            <CheckCircle2 size={36} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
            Order Confirmed • Escrow Protected
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-2">Thank You for Your Order!</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Order Number: <strong className="text-slate-800 dark:text-white">{orderComplete.orderNumber}</strong>
          </p>

          <div className="card-elevated p-6 text-left mb-8 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300">Purchased Deliverables</h4>
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-100/70 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300">
                🛡️ Protected in Escrow
              </span>
            </div>
            {orderComplete.items?.map((item: any) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-slate-200/80 dark:border-white/10 last:border-0">
                <div>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block">{item.project?.title || 'Digital Project Deliverable'}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-400">Lifetime Verified License</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">{formatPrice(item.price)}</span>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex justify-between font-extrabold text-base text-slate-900 dark:text-white">
              <span>Total Paid ({selectedCurrency.code})</span>
              <span className="text-emerald-600 dark:text-emerald-300 tabular-nums">{formatPrice(orderComplete.totalAmount)}</span>
            </div>
            {orderComplete.walletCreditAmount > 0 && (
              <div className="flex justify-between text-xs font-semibold text-teal-700 dark:text-teal-300">
                <span>Referral wallet credits used</span>
                <span>-{formatPrice(orderComplete.walletCreditAmount)}</span>
              </div>
            )}
            {orderComplete.referralDiscountAmount > 0 && (
              <div className="flex justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span>First-purchase referral discount</span>
                <span>-{formatPrice(orderComplete.referralDiscountAmount)}</span>
              </div>
            )}
            <div className="p-3 bg-teal-50 dark:bg-teal-500/10 rounded-xl border border-teal-200/70 dark:border-teal-500/20 text-[11px] text-teal-800 dark:text-teal-200 flex items-start gap-2">
              <ShieldCheck size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="text-slate-600 dark:text-slate-300">Your funds remain held safely in escrow until you download and test the files in your dashboard.</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/dashboard" className="btn-primary btn-shimmer focus-ring">
              Go to My Dashboard &amp; Downloads
            </Link>
            <Link href={`/invoice/${orderComplete.id}`} className="btn-secondary focus-ring">
              View Official Tax Invoice
            </Link>
          </div>
        </div>
      </div>
      </main>
    );
  }

  return (
    <main className="relative isolate overflow-hidden">
    <HeroOrbitalGrid />
    <div className="relative z-10 container-page section-space">
      <PageBackHeader title="Shopping Cart" />
      <div className="mb-8 animate-fade-up">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Shopping Cart</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Review your selected digital knowledge assets and checkout securely</p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-xs text-red-600 dark:text-red-300 flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-up">
          <div className="card-elevated relative overflow-hidden border-teal-500/20 bg-white/80 p-8 text-center shadow-xl shadow-teal-500/5 backdrop-blur-xl sm:p-12 dark:bg-slate-900/75">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl" />
            <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-teal-500/25 bg-teal-500/5 text-teal-600 shadow-[0_0_32px_rgba(20,184,166,0.16)] dark:text-teal-300">
              <span className="absolute -inset-2 rounded-full border border-dashed border-teal-500/30 animate-[spin_20s_linear_infinite]" />
              <span className="absolute inset-1 rounded-full bg-teal-400/5 animate-pulse" />
              <ShoppingBag size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your cart is empty</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-5">
              Find academic projects, verified research, and design assets to add to your order.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {CATEGORY_PILLS.map((c) => (
                <Link key={c.href} href={c.href} className="badge-pill border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-400/50 hover:bg-teal-500 hover:text-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                  {c.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-4 flex items-center gap-1.5">
              <Sparkles size={14} className="text-amber-500 dark:text-amber-400" /> Trending Assets
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {TRENDING.map((item) => {
                const thumb = getProjectThumbnail(item);
                return (
                  <Link key={item.id} href={`/project/${item.slug}`} className="card-elevated p-3 flex items-center gap-3 group">
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800/80">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={thumb.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">{item.title}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">{item.price === 0 ? 'FREE' : formatPrice(item.price)}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const thumb = getProjectThumbnail(item);
              return (
                <div key={item.id} className="card-elevated p-4 sm:p-5 flex gap-4 items-start group">
                  <Link href={`/project/${item.slug}`} className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800/80">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute bottom-1 left-1 text-[8px] font-bold uppercase px-1.5 py-0.5 rounded bg-teal-600/90 text-white backdrop-blur-sm">{thumb.fileBadge}</span>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300">{item.category?.name || 'Digital Resource'}</span>
                    <Link href={`/project/${item.slug}`}>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors leading-snug line-clamp-2">{item.title}</h3>
                    </Link>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <span className="badge-pill bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[10px]">{item.fileType || 'ZIP'}</span>
                      <span className="badge-pill bg-emerald-100/70 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px]">
                        <CheckCircle2 size={10} /> Verified Creator
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 self-center">
                    <span className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">{formatPrice(item.price)}</span>
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 dark:text-slate-300 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors" title="Save for later">
                        <Heart size={16} />
                      </button>
                      <button onClick={() => handleRemove(item.id)} className="p-2 text-slate-400 dark:text-slate-300 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors" title="Remove item">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Summary */}
          <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 rounded-3xl bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-[0_8px_30px_rgb(15,23,42,0.06)] dark:shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Order Summary</h3>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900 dark:text-white tabular-nums">{formatPrice(rawSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-300 font-semibold">
                    <span className="inline-flex items-center gap-1"><Zap size={11} /> Festive 20% Off ({appliedCoupon})</span>
                    <span className="tabular-nums">-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Platform Fee</span>
                  <span className="text-emerald-600 dark:text-emerald-300 font-bold">FREE</span>
                </div>
                <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex justify-between text-base font-extrabold text-slate-900 dark:text-white">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <form onSubmit={handleApplyCoupon} className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={13} className="absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Coupon (e.g. KARYA20)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-white dark:bg-white/5 rounded-xl uppercase tracking-wider outline-none focus:border-teal-500 focus-ring"
                    />
                  </div>
                  <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm shrink-0 bg-teal-600 hover:bg-teal-500 transition-colors">
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-300 font-semibold block mt-1">✓ 20% discount applied!</span>
                )}
              </form>

              <button
                onClick={handleRazorpayCheckout}
                disabled={checkoutLoading}
                className="btn-shimmer w-full py-3.5 rounded-full text-center font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 disabled:opacity-50 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500"
              >
                <span>{checkoutLoading ? 'Opening Secure Checkout...' : 'Proceed to Secure Checkout →'}</span>
              </button>

              <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                  <ShieldCheck size={15} className="text-teal-600 dark:text-teal-400" />
                  <span>100% Secure &amp; Escrow Protected Payment</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">Supports UPI (Google Pay, PhonePe, Paytm, QR), Credit/Debit Cards, NetBanking, and Wallets.</p>
                <div className="flex items-center gap-1">
                  <Lock size={12} />
                  <span className="text-slate-600 dark:text-slate-300">256-bit bank-grade TLS encryption</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </main>
  );
}