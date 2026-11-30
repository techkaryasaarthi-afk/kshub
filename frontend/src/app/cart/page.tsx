'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Lock,
  CreditCard,
  FileCheck,
  AlertCircle,
  Tag,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCountry } from '@/context/CountryContext';
import { useLanguage } from '@/context/LanguageContext';
import { openRazorpayCheckout } from '@/lib/razorpay';

export default function CartPage() {
  const { user, isLoggedIn, token } = useAuth();
  const { isDiscountClaimed, formatPrice, selectedCurrency } = useCountry();
  const { t, formatNumber } = useLanguage();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [couponCode, setCouponCode] = useState(isDiscountClaimed ? 'KARYA20' : '');
  const [appliedCoupon, setAppliedCoupon] = useState(isDiscountClaimed ? 'KARYA20' : '');

  useEffect(() => {
    // 1. Load saved cart items from localStorage
    let storedItems: any[] = [];
    try {
      const stored = localStorage.getItem('ks_cart');
      if (stored) storedItems = JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }

    if (storedItems.length > 0) {
      setCartItems(storedItems);
      setLoading(false);
    } else {
      // Fallback: Populate trending item if cart is initially empty
      fetch('http://localhost:5000/api/projects/trending')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.data && data.data.length > 0) {
            setCartItems([data.data[0]]);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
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

  const handleRazorpayCheckout = async () => {
    if (!isLoggedIn || !token) {
      window.location.href = '/login?redirect=/cart';
      return;
    }

    if (cartItems.length === 0) {
      setErrorMsg('Your cart is empty.');
      return;
    }

    setCheckoutLoading(true);
    setErrorMsg('');

    try {
      // 1. Create order on backend
      const res = await fetch('http://localhost:5000/api/orders/create-razorpay-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          projectIds: cartItems.map((i) => i.id),
        }),
      });

      const data = await res.json();
      if (!data.success || !data.data) {
        throw new Error(data.message || 'Failed to initialize payment order');
      }

      const orderData = data.data;

      // If project is 100% free, order completes immediately
      if (orderData.isFree) {
        setOrderComplete({
          id: orderData.orderId,
          orderNumber: orderData.orderNumber,
          totalAmount: 0,
          items: orderData.items,
        });
        setCartItems([]);
        try {
          localStorage.removeItem('ks_cart');
        } catch { }
        setCheckoutLoading(false);
        return;
      }

      // 2. Launch Razorpay Standard Checkout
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
          await finalizePayment(
            orderData.orderId,
            response.razorpay_order_id || orderData.razorpayOrderId,
            response.razorpay_payment_id,
            response.razorpay_signature
          );
        },
        onFailure: (err) => {
          setErrorMsg(`Payment cancelled or declined: ${err?.description || 'Transaction unsuccessful'}`);
          setCheckoutLoading(false);
        },
        onDismiss: () => {
          setCheckoutLoading(false);
        },
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Checkout failed. Please try again.');
      setCheckoutLoading(false);
    }
  };

  const finalizePayment = async (
    orderId: string,
    razorpayOrderId: string,
    razorpayPaymentId: string,
    razorpaySignature: string
  ) => {
    try {
      const verifyRes = await fetch('http://localhost:5000/api/orders/verify-razorpay-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderId,
          razorpayOrderId,
          razorpayPaymentId,
          razorpaySignature,
        }),
      });

      const verifyData = await verifyRes.json();
      if (verifyData.success && verifyData.data) {
        setOrderComplete(verifyData.data);
        setCartItems([]);
        try {
          localStorage.removeItem('ks_cart');
        } catch { }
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
    try {
      localStorage.setItem('ks_cart', JSON.stringify(updated));
    } catch { }
  };

  if (orderComplete) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center animate-in fade-in">
        <div
          className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 text-white shadow-xl"
          style={{ background: '#0E9E83' }}
        >
          <CheckCircle2 size={36} />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0E9E83]">
          Payment Verified • Escrow Protected
        </span>
        <h1 className="text-3xl font-extrabold text-[#0B2545] dark:text-white mt-1 mb-2">Thank You for Your Order!</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
          Order Number: <strong className="text-gray-800 dark:text-white">{orderComplete.orderNumber}</strong>
        </p>

        <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-6 text-left mb-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Purchased Deliverables</h4>
            <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded bg-amber-50 text-[#D9A62E] border border-amber-200">
              🛡️ Protected in Escrow
            </span>
          </div>

          {orderComplete.items?.map((item: any) => (
            <div
              key={item.id}
              className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
            >
              <div>
                <span className="text-sm font-semibold text-gray-800 block">
                  {item.project?.title || 'Digital Project Deliverable'}
                </span>
                <span className="text-[10px] text-gray-400">Lifetime Verified License</span>
              </div>
              <span className="text-sm font-bold text-[#0B2545] dark:text-white">{formatPrice(item.price)}</span>
            </div>
          ))}

          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between font-extrabold text-base">
            <span>Total Paid ({selectedCurrency.code})</span>
            <span style={{ color: '#0E9E83' }}>{formatPrice(orderComplete.totalAmount)}</span>
          </div>

          <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-100 text-[11px] text-teal-800 flex items-start gap-2">
            <ShieldCheck size={16} className="text-[#0E9E83] shrink-0 mt-0.5" />
            <span>
              Your funds remain held safely in escrow until you download and test the files in your dashboard.
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/dashboard"
            className="px-8 py-3.5 rounded-full font-bold text-white text-sm shadow-lg inline-block hover:opacity-95"
            style={{ background: '#0E9E83' }}
          >
            Go to My Dashboard &amp; Downloads
          </Link>
          <Link
            href={`/invoice/${orderComplete.id}`}
            className="px-6 py-3.5 rounded-full font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 text-sm inline-block transition-colors"
          >
            View Official Tax Invoice
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0B2545] dark:text-white">Shopping Cart</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Review your selected digital knowledge assets and checkout securely</p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-600 flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-dashed border-gray-200 dark:border-white/15 p-16 text-center max-w-lg mx-auto">
          <ShoppingBag size={40} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Your cart is empty</h3>
          <p className="text-xs text-gray-400 mt-1 mb-6">
            Find academic projects, verified research, and design assets to add to your order.
          </p>
          <Link
            href="/explore"
            className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow inline-block hover:opacity-95"
            style={{ background: '#0E9E83' }}
          >
            Explore Projects
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#07172C] rounded-2xl border border-gray-100 dark:border-white/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    {item.category?.name || 'Digital Resource'}
                  </span>
                  <Link href={`/project/${item.slug}`}>
                    <h3 className="text-base font-bold text-[#0B2545] dark:text-white hover:text-[#0E9E83] dark:hover:text-[#0E9E83] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {item.fileType || 'ZIP Archive'} • Instant Source Code Access
                  </p>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <span className="text-lg font-extrabold text-[#0B2545] dark:text-white">
                    {formatPrice(item.price)}
                  </span>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-[#0B2545] dark:text-white">Order Summary</h3>

              <div className="space-y-3 text-xs text-gray-600 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900 dark:text-white">{formatPrice(rawSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#0E9E83] font-semibold">
                    <span>Discount (Coupon {appliedCoupon})</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Marketplace Technology Fee</span>
                  <span className="text-[#0E9E83] font-bold">FREE (0% Buyer Fee)</span>
                </div>
                <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex justify-between text-base font-extrabold text-gray-900 dark:text-white">
                  <span>Total Amount</span>
                  <span className="text-[#0B2545] dark:text-white">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={13} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Coupon (e.g. KARYA20)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-xl uppercase tracking-wider outline-none focus:border-[#0E9E83]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm shrink-0"
                    style={{ background: '#0D9488' }}
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <span className="text-[11px] text-[#0E9E83] font-semibold block mt-1">
                    ✓ 20% discount applied!
                  </span>
                )}
              </form>

              <button
                onClick={handleRazorpayCheckout}
                disabled={checkoutLoading}
                className="w-full py-3.5 rounded-full text-center font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                style={{ background: '#0E9E83' }}
              >
                <span>{checkoutLoading ? 'Opening Secure Checkout...' : 'Buy Now • Instant Access (' + formatPrice(totalAmount) + ')'}</span>
                <ArrowRight size={16} />
              </button>

              <div className="pt-4 border-t border-gray-100 dark:border-white/10 space-y-2.5 text-[11px] text-gray-500 dark:text-gray-300">
                <div className="flex items-center gap-1.5 font-semibold text-[#0B2545] dark:text-white">
                  <ShieldCheck size={15} className="text-[#0E9E83]" />
                  <span>100% Secure &amp; Escrow Protected Payment</span>
                </div>
                <p className="leading-relaxed">
                  Supports UPI (Google Pay, PhonePe, Paytm, QR), Credit/Debit Cards, NetBanking, and Wallets.
                </p>
                <div className="flex items-center gap-1 text-gray-400 dark:text-gray-400">
                  <Lock size={12} />
                  <span>256-bit bank-grade TLS encryption</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
