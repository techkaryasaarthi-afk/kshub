'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  ShoppingBag,
  Download,
  Wallet,
  ArrowUpRight,
  PlusCircle,
  FileText,
  Clock,
  Sparkles,
  LogOut,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  CreditCard,
  Building,
  ExternalLink,
  Trash2,
  Edit,
  DollarSign,
  Receipt,
  HelpCircle,
  BadgeCheck,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { openRazorpayCheckout } from '@/lib/razorpay';

function DashboardContent() {
  const router = useRouter();
  const { user, isLoggedIn, token, logout, updateKyc } = useAuth();

  const [activeTab, setActiveTab] = useState<'purchases' | 'listings' | 'wallet' | 'kyc'>('purchases');
  const [purchases, setPurchases] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [myListings, setMyListings] = useState<any[]>([]);
  const [sellerStats, setSellerStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState('');

  // KYC Form State
  const [panNumber, setPanNumber] = useState(user?.panNumber || '');
  const [upiId, setUpiId] = useState(user?.upiId || '');
  const [bankAccountNumber, setBankAccountNumber] = useState(user?.bankAccountNumber || '');
  const [bankIfsc, setBankIfsc] = useState(user?.bankIfsc || '');
  const [bankAccountName, setBankAccountName] = useState(user?.bankAccountName || '');
  const [savingKyc, setSavingKyc] = useState(false);

  // Payout Request State
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('500');
  const [requestingPayout, setRequestingPayout] = useState(false);

  // Topup State
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [topupAmount, setTopupAmount] = useState('500');
  const [topupLoading, setTopupLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setPanNumber(user.panNumber || '');
      setUpiId(user.upiId || '');
      setBankAccountNumber(user.bankAccountNumber || '');
      setBankIfsc(user.bankIfsc || '');
      setBankAccountName(user.bankAccountName || '');
    }
  }, [user]);

  const loadData = () => {
    if (!token) return;

    Promise.all([
      fetch('http://localhost:5000/api/orders/purchases', {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
      fetch('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
      fetch('http://localhost:5000/api/projects/my/listings', {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
    ])
      .then(([purchasesData, ordersData, listingsData]) => {
        if (purchasesData.success && Array.isArray(purchasesData.data)) {
          setPurchases(purchasesData.data);
        }
        if (ordersData.success && Array.isArray(ordersData.data)) {
          setOrders(ordersData.data);
        }
        if (listingsData.success && listingsData.data) {
          setMyListings(listingsData.data.projects || []);
          setSellerStats(listingsData.data.stats || null);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, [token]);

  const handleDownload = async (orderId: string, projectId: string, title: string) => {
    try {
      setNotification(`Generating secure 15-minute expiring link for "${title}"...`);
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/download-token/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.data?.downloadUrl) {
        window.open(`http://localhost:5000${data.data.downloadUrl}`, '_blank');
        setNotification(`✓ Download link initiated. Valid for 15 minutes.`);
      } else {
        setNotification(data.message || 'Unable to retrieve download token.');
      }
    } catch {
      setNotification('Server connection error. Please try again.');
    } finally {
      setTimeout(() => setNotification(''), 4000);
    }
  };

  const handleConfirmDelivery = async (orderId: string) => {
    if (!confirm('Confirm successful download? This will release escrow funds to the creator.')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/confirm-delivery`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setNotification('✓ Escrow released to creator! Thank you for confirming.');
        loadData();
      }
    } catch {
      setNotification('Error confirming delivery.');
    } finally {
      setTimeout(() => setNotification(''), 4000);
    }
  };

  const handleSaveKyc = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingKyc(true);
    try {
      await updateKyc({
        panNumber,
        upiId,
        bankAccountNumber,
        bankIfsc,
        bankAccountName,
      });
      setNotification('✓ KYC and payout details saved! Submitting for platform verification.');
    } catch (err: any) {
      setNotification(err.message || 'Failed to update KYC details.');
    } finally {
      setSavingKyc(false);
      setTimeout(() => setNotification(''), 4000);
    }
  };

  const handleDeleteListing = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete listing: "${title}"?`)) return;
    try {
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setNotification('✓ Listing deleted successfully.');
        loadData();
      }
    } catch {
      setNotification('Failed to delete listing.');
    } finally {
      setTimeout(() => setNotification(''), 4000);
    }
  };

  const handleRequestPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(payoutAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setNotification('Please enter a valid payout amount.');
      return;
    }
    if (amountNum > (user?.walletBalance || 0)) {
      setNotification('Amount exceeds available wallet balance.');
      return;
    }
    if (!user?.upiId && !user?.bankAccountNumber) {
      setNotification('Please set up your UPI or Bank details in KYC Settings first.');
      return;
    }

    setRequestingPayout(true);
    try {
      const res = await fetch('http://localhost:5000/api/admin/payouts/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: amountNum,
          payoutMethod: user?.upiId ? 'UPI' : 'BANK_TRANSFER',
          payoutDetails: user?.upiId || `${user?.bankAccountNumber} (${user?.bankIfsc})`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNotification('✓ Payout request submitted! Admin will transfer within 24-48 business hours.');
        setShowPayoutModal(false);
        loadData();
      } else {
        setNotification(data.message || 'Failed to submit payout request.');
      }
    } catch {
      setNotification('Error processing payout request.');
    } finally {
      setRequestingPayout(false);
      setTimeout(() => setNotification(''), 4000);
    }
  };

  const handleRazorpayTopup = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(topupAmount);
    if (!amountNum || amountNum < 10) {
      setNotification('Minimum top-up amount is ₹10');
      return;
    }

    setTopupLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/orders/wallet/create-topup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: amountNum }),
      });

      const orderData = await res.json();
      if (!orderData.success || !orderData.data) {
        throw new Error(orderData.message || 'Failed to initialize wallet deposit');
      }

      await openRazorpayCheckout({
        key: orderData.data.keyId,
        amount: orderData.data.amountPaise,
        currency: 'INR',
        orderId: orderData.data.razorpayOrderId,
        name: 'Karya Saarthi Wallet',
        description: `Escrow Balance Deposit (₹${amountNum})`,
        customer: {
          name: user?.name,
          email: user?.email,
          phone: '9876543210',
        },
        onSuccess: async (rzpRes) => {
          try {
            const verifyRes = await fetch('http://localhost:5000/api/orders/wallet/verify-topup', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                razorpayOrderId: rzpRes.razorpay_order_id || orderData.data.razorpayOrderId,
                razorpayPaymentId: rzpRes.razorpay_payment_id,
                razorpaySignature: rzpRes.razorpay_signature,
                amount: amountNum,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              setNotification(`✓ Successfully added ₹${amountNum} to your wallet!`);
              setShowTopupModal(false);
              loadData();
            } else {
              setNotification(verifyData.message || 'Top-up signature verification failed');
            }
          } catch (err: any) {
            setNotification(err.message || 'Verification failed');
          } finally {
            setTopupLoading(false);
          }
        },
        onFailure: (err) => {
          setNotification(err?.description || 'Top-up payment cancelled or declined');
          setTopupLoading(false);
        },
        onDismiss: () => {
          setTopupLoading(false);
        },
      });
    } catch (err: any) {
      setNotification(err.message || 'Payment failed');
      setTopupLoading(false);
    }
  };

  if (!isLoggedIn || !user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div
          className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg"
          style={{ background: '#0D9488' }}
        >
          <User size={30} />
        </div>
        <h2 className="text-2xl font-extrabold text-[#0B2545] dark:text-white mb-2">Access Your KS Hub Dashboard</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
          Log in to view purchased source files, check creator earnings, or manage your wallet.
        </p>
        <Link
          href="/login?redirect=/dashboard"
          className="px-8 py-3.5 rounded-full font-bold text-white text-xs shadow-lg inline-block hover:opacity-95"
          style={{ background: '#0E9E83' }}
        >
          Sign In to Account
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-12">
      {/* Profile Header Bar */}
      <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-white text-xl shadow dark:shadow-xl"
            style={{ background: '#0D9488' }}
          >
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-[#0B2545] dark:text-white">{user.name}</h1>
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{
                  background:
                    user.role === 'SELLER' || user.role === 'BOTH'
                      ? 'rgba(217,166,46,0.15)'
                      : 'rgba(14,158,131,0.15)',
                  color: user.role === 'SELLER' || user.role === 'BOTH' ? '#D9A62E' : '#0E9E83',
                }}
              >
                {user.role}
              </span>
              {user.kycStatus === 'VERIFIED' && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-50 text-[#0E9E83] dark:bg-teal-900/30 dark:text-teal-400 flex items-center gap-1">
                  <BadgeCheck size={12} /> KYC Verified
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-400 mt-0.5">{user.email}</p>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 font-medium">
              {user.headline || 'Karya Saarthi Knowledge Platform Contributor'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/post-project"
            className="px-5 py-2.5 rounded-full text-xs font-bold text-white flex items-center gap-1.5 shadow hover:opacity-95 transition-opacity"
            style={{ background: '#0E9E83' }}
          >
            <PlusCircle size={15} />
            Post New Project
          </Link>
          {user.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="px-4 py-2.5 rounded-full text-xs font-bold text-white flex items-center gap-1.5 shadow"
              style={{ background: '#0D9488' }}
            >
              <ShieldCheck size={14} />
              Admin Portal
            </Link>
          )}
          <button
            onClick={logout}
            className="px-4 py-2.5 rounded-full text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors flex items-center gap-1.5 border border-gray-200 dark:border-gray-700 dark:hover:bg-red-900/20"
          >
            <LogOut size={14} />
            Log Out
          </button>
        </div>
      </div>

      {notification && (
        <div className="mb-6 p-4 rounded-2xl bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-500/30 text-xs font-bold text-teal-800 dark:text-teal-400 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 size={16} className="text-[#0E9E83]" />
          <span>{notification}</span>
        </div>
      )}

      {/* Stats Cards (Creator & Buyer Hybrid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-[#081E37] rounded-2xl border border-gray-100 dark:border-white/10 p-6 shadow-sm dark:shadow-xl">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Wallet Balance</span>
            <Wallet size={18} className="text-[#0E9E83]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B2545] dark:text-white">
            ₹{(user.walletBalance || 0).toLocaleString('en-IN')}
          </p>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 dark:border-white/10 pt-2.5">
            <button
              onClick={() => setShowTopupModal(true)}
              className="text-[11px] font-bold text-white px-3 py-1 rounded-full shadow-sm flex items-center gap-1 hover:opacity-95"
              style={{ background: '#0E9E83' }}
            >
              <Zap size={11} /> Top Up
            </button>
            {(user.walletBalance || 0) > 0 && (
              <button
                onClick={() => setShowPayoutModal(true)}
                className="text-[11px] font-bold text-[#0B2545] dark:text-cyan-400 hover:text-[#0E9E83] underline"
              >
                Withdraw →
              </button>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-[#081E37] rounded-2xl border border-gray-100 dark:border-white/10 p-6 shadow-sm dark:shadow-xl">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Total Sales</span>
            <DollarSign size={18} className="text-[#D9A62E]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B2545] dark:text-white">
            {sellerStats?.totalSales || 0}
          </p>
          <span className="text-[11px] text-gray-400 dark:text-gray-400 font-medium mt-1 inline-block">
            Gross Earnings: ₹{(sellerStats?.totalEarnings || 0).toLocaleString('en-IN')}
          </span>
        </div>

        <div className="bg-white dark:bg-[#081E37] rounded-2xl border border-gray-100 dark:border-white/10 p-6 shadow-sm dark:shadow-xl">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-400 uppercase tracking-wider">My Listings</span>
            <FileText size={18} className="text-[#0B2545] dark:text-cyan-400" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B2545] dark:text-white">{myListings.length}</p>
          <span className="text-[11px] text-gray-400 dark:text-gray-400 font-medium mt-1 inline-block">
            {sellerStats?.pendingReviewCount || 0} In Review • {sellerStats?.activeCount || 0} Published
          </span>
        </div>

        <div className="bg-white dark:bg-[#081E37] rounded-2xl border border-gray-100 dark:border-white/10 p-6 shadow-sm dark:shadow-xl">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Purchased Works</span>
            <ShoppingBag size={18} className="text-[#0E9E83]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B2545] dark:text-white">{purchases.length}</p>
          <span className="text-[11px] text-gray-400 dark:text-gray-400 font-medium mt-1 inline-block">
            Lifetime Access &amp; Licenses
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto gap-4">
        <button
          onClick={() => setActiveTab('purchases')}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'purchases'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <ShoppingBag size={15} />
          <span>Purchased Files &amp; Escrow ({purchases.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('listings')}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'listings'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <FileText size={15} />
          <span>Seller Studio &amp; My Listings ({myListings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('wallet')}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'wallet'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <Receipt size={15} />
          <span>Orders &amp; Invoices ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('kyc')}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'kyc'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <CreditCard size={15} />
          <span>KYC &amp; Payout Setup</span>
        </button>
      </div>

      {/* TAB 1: PURCHASES & EXPIRING SECURE DOWNLOADS */}
      {activeTab === 'purchases' && (
        <div>
          {purchases.length === 0 ? (
            <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-dashed border-gray-200 dark:border-white/15 p-12 text-center max-w-lg mx-auto">
              <Download size={36} className="mx-auto text-gray-300 dark:text-white mb-3" />
              <h3 className="text-base font-bold text-gray-800 dark:text-white">No purchases yet</h3>
              <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 mb-6">
                Explore the marketplace to acquire and download academic projects or code repositories.
              </p>
              <Link
                href="/explore"
                className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow inline-block hover:opacity-95"
                style={{ background: '#0E9E83' }}
              >
                Explore Resources
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {purchases.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm dark:shadow-xl"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-[#0B2545] dark:bg-blue-900/30 dark:text-blue-400">
                        {item.category?.name || 'Academic Project'}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-400">• {item.fileType || 'ZIP Archive'}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-400">• Order: {item.orderNumber}</span>
                      <span
                         className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                           item.escrowStatus === 'HELD'
                             ? 'bg-amber-50 text-[#D9A62E] border border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900'
                             : 'bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-900/20 dark:text-teal-400 dark:border-teal-900'
                         }`}
                      >
                        {item.escrowStatus === 'HELD' ? '🛡️ HELD IN ESCROW' : '✓ ESCROW RELEASED'}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#0B2545] dark:text-white text-base leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{item.shortDescription}</p>

                    <div className="pt-1 flex items-center gap-4 text-[11px] text-gray-400 dark:text-gray-400">
                      <span>Purchased on: {new Date(item.purchasedAt).toLocaleDateString()}</span>
                      <span>License: <strong>{item.licenseType || 'PERSONAL'}</strong></span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleDownload(item.orderId, item.id, item.title)}
                      className="px-4 py-2.5 rounded-full text-xs font-bold text-white flex items-center gap-1.5 shadow hover:opacity-95"
                      style={{ background: '#0E9E83' }}
                    >
                      <Download size={14} />
                      Download Files (Expiring Link)
                    </button>

                    {item.escrowStatus === 'HELD' && (
                      <button
                        onClick={() => handleConfirmDelivery(item.orderId)}
                        className="px-4 py-2.5 rounded-full text-xs font-bold text-white flex items-center gap-1.5 shadow"
                        style={{ background: '#0D9488' }}
                      >
                        <ShieldCheck size={14} />
                        Confirm Download &amp; Release Escrow
                      </button>
                    )}

                      <Link
                      href={`/invoice/${item.orderId}`}
                      className="px-3.5 py-2.5 rounded-full text-xs font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center gap-1 transition-colors"
                    >
                      <Receipt size={14} /> Invoice
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SELLER STUDIO & MY LISTINGS */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B2545] dark:text-white">My Uploaded Listings</h2>
            <Link
              href="/post-project"
              className="px-4 py-2 rounded-full text-xs font-bold text-white shadow hover:opacity-95"
              style={{ background: '#0E9E83' }}
            >
              + Create New Listing
            </Link>
          </div>

          {myListings.length === 0 ? (
            <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-dashed border-gray-200 dark:border-white/15 p-12 text-center max-w-lg mx-auto">
              <FileText size={36} className="mx-auto text-gray-300 dark:text-white mb-3" />
              <h3 className="text-base font-bold text-gray-800 dark:text-white">No project listings yet</h3>
              <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 mb-6">
                Turn your thesis, design files, or code repositories into recurring income.
              </p>
              <Link
                href="/post-project"
                className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow inline-block"
                style={{ background: '#0E9E83' }}
              >
                Publish First Project
              </Link>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm dark:shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 dark:bg-gray-800/80 border-b border-gray-100 dark:border-gray-700 text-gray-400 dark:text-gray-400 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Title &amp; Category</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4">Sales / Downloads</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {myListings.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-[#0B2545] dark:text-white">{p.title}</div>
                          <div className="text-[11px] text-gray-400 dark:text-gray-400">
                            {p.category?.name} • {p.licenseType || 'PERSONAL'} • {p.fileType}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-gray-800 dark:text-white">
                          {p.isFree ? 'FREE' : `₹${p.price}`}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-gray-600 dark:text-gray-300">
                          {p.downloadsCount || 0} sales
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              p.status === 'PUBLISHED'
                                ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400'
                                : p.status === 'PENDING_REVIEW'
                                ? 'bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
                                : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                            }`}
                          >
                            {p.status}
                          </span>
                          {p.status === 'REJECTED' && p.rejectionReason && (
                            <p className="text-[10px] text-red-500 dark:text-red-400 mt-1 max-w-xs">{p.rejectionReason}</p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          <Link
                            href={`/project/${p.slug}`}
                            className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 inline-block"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => handleDeleteListing(p.id, p.title)}
                            className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ORDER HISTORY & INVOICES */}
      {activeTab === 'wallet' && (
        <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm dark:shadow-xl">
          <div className="p-6 border-b border-gray-100 dark:border-white/10 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0B2545] dark:text-white">Verified Transactions</h3>
              <p className="text-xs text-gray-400 dark:text-gray-400">Complete transaction history with downloadable tax invoices</p>
            </div>
          </div>
          {orders.length === 0 ? (
            <p className="p-8 text-center text-xs text-gray-400 dark:text-gray-400">No transactions recorded yet.</p>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#0B2545] dark:text-white">{order.orderNumber}</span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-teal-50 text-[#0E9E83] dark:bg-teal-900/30 dark:text-teal-400">
                        {order.status}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                          order.escrowStatus === 'HELD'
                            ? 'bg-amber-50 text-[#D9A62E] dark:bg-amber-900/20 dark:text-amber-400'
                            : 'bg-blue-50 text-[#0B2545] dark:bg-blue-900/30 dark:text-blue-400'
                        }`}
                      >
                        Escrow: {order.escrowStatus}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-400 mt-1">
                      {new Date(order.createdAt).toLocaleDateString()} • {order.items?.length || 1} project item(s)
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-base font-extrabold text-[#0B2545] dark:text-white">₹{order.totalAmount}</span>
                      <p className="text-[11px] text-gray-400 dark:text-gray-400">via {order.paymentMethod}</p>
                    </div>
                    <Link
                      href={`/invoice/${order.id}`}
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow hover:opacity-95 flex items-center gap-1"
                      style={{ background: '#0D9488' }}
                    >
                      <Receipt size={13} /> View Invoice
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: KYC & PAYOUT SETUP */}
      {activeTab === 'kyc' && (
        <div className="max-w-3xl bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 shadow-sm dark:shadow-xl space-y-6">
          <div className="border-b border-gray-100 dark:border-white/10 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0B2545] dark:text-white">Creator KYC &amp; Payout Settings</h2>
              <p className="text-xs text-gray-400 dark:text-gray-400">Add your PAN and payout destination to receive seller earnings.</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                user.kycStatus === 'VERIFIED'
                  ? 'bg-teal-50 text-[#0E9E83] dark:bg-teal-900/20 dark:text-teal-400'
                  : user.kycStatus === 'PENDING'
                  ? 'bg-amber-50 text-[#D9A62E] dark:bg-amber-900/20 dark:text-amber-400'
                  : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-500'
              }`}
            >
              Status: {user.kycStatus || 'UNVERIFIED'}
            </span>
          </div>

          <form onSubmit={handleSaveKyc} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
                PAN Card Number (Required for Tax Compliance)
              </label>
              <input
                type="text"
                maxLength={10}
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm uppercase text-[#0B2545] dark:text-white bg-white dark:bg-white/5 focus:outline-none focus:border-[#0E9E83] font-mono"
              />
            </div>

             <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
              <h3 className="text-sm font-bold text-[#0B2545] dark:text-white mb-3 flex items-center gap-1.5">
                <CreditCard size={16} className="text-[#0E9E83]" /> UPI Payout (Instant)
              </h3>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
                  UPI ID (VPA)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="username@okhdfcbank or 9876543210@paytm"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm text-[#0B2545] dark:text-white bg-white dark:bg-white/5 focus:outline-none focus:border-[#0E9E83]"
                />
              </div>
            </div>

             <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-4">
              <h3 className="text-sm font-bold text-[#0B2545] dark:text-white flex items-center gap-1.5">
                <Building size={16} className="text-[#0B2545] dark:text-cyan-400" /> Direct Bank Account Details (NEFT/RTGS)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Account Holder Name
                  </label>
                  <input
                    type="text"
                    value={bankAccountName}
                    onChange={(e) => setBankAccountName(e.target.value)}
                    placeholder="Name as registered with bank"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm text-[#0B2545] dark:text-white bg-white dark:bg-white/5 focus:outline-none focus:border-[#0E9E83]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Bank IFSC Code
                  </label>
                  <input
                    type="text"
                    maxLength={11}
                    value={bankIfsc}
                    onChange={(e) => setBankIfsc(e.target.value.toUpperCase())}
                    placeholder="HDFC0001234"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm uppercase text-[#0B2545] dark:text-white bg-white dark:bg-white/5 focus:outline-none focus:border-[#0E9E83] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                  Bank Account Number
                </label>
                <input
                  type="text"
                  value={bankAccountNumber}
                  onChange={(e) => setBankAccountNumber(e.target.value)}
                  placeholder="50100234567890"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm text-[#0B2545] dark:text-white bg-white dark:bg-white/5 focus:outline-none focus:border-[#0E9E83] font-mono"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-end">
              <button
                type="submit"
                disabled={savingKyc}
                className="px-6 py-3 rounded-full text-xs font-bold text-white shadow hover:opacity-95 disabled:opacity-50"
                style={{ background: '#0E9E83' }}
              >
                {savingKyc ? 'Saving Details...' : 'Save & Submit for Verification'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Razorpay Wallet Top-up Modal */}
      {showTopupModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#081E37] rounded-3xl max-w-md w-full p-6 shadow-2xl dark:shadow-xl space-y-4 animate-in fade-in zoom-in-95 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
              <h3 className="text-base font-bold text-[#0B2545] dark:text-white flex items-center gap-2">
                <Zap size={16} className="text-[#0E9E83]" />
                Top Up Escrow Balance
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-50 text-[#0E9E83]">
                Instant UPI &amp; Card
              </span>
            </div>

            <p className="text-xs text-gray-500">
              Add real funds instantly via <strong>UPI (GPay, PhonePe, Paytm, QR)</strong>, Cards, or NetBanking to fund projects and escrow deposits.
            </p>

            <form onSubmit={handleRazorpayTopup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                  Select or Enter Amount (INR)
                </label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {['200', '500', '1000', '2500'].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setTopupAmount(amt)}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-colors ${
                        topupAmount === amt
                          ? 'border-[#0E9E83] bg-teal-50 text-[#0E9E83]'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={10}
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm font-semibold focus:outline-none focus:border-[#0E9E83]"
                  placeholder="Custom amount"
                  required
                />
              </div>

              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-[11px] text-gray-500 space-y-1">
                <div className="flex items-center gap-1.5 text-gray-800 font-semibold">
                  <ShieldCheck size={14} className="text-[#0E9E83]" />
                  <span>256-Bit Bank-Grade Protected</span>
                </div>
                <p>100% credited to your wallet balance upon successful payment authorization.</p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowTopupModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-gray-500 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={topupLoading}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white shadow hover:opacity-95 disabled:opacity-50 flex items-center gap-1.5"
                  style={{ background: '#0E9E83' }}
                >
                  <Zap size={13} />
                  <span>{topupLoading ? 'Opening Secure Payment...' : `Add ₹${topupAmount} • Instant Pay`}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payout Request Modal */}
      {showPayoutModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-[#0B2545]">Request Wallet Payout</h3>
            <p className="text-xs text-gray-500">
              Available balance: <strong className="text-[#0E9E83]">₹{(user?.walletBalance || 0).toFixed(2)}</strong>. Funds are transferred to your saved UPI or Bank account.
            </p>

            <form onSubmit={handleRequestPayout} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Withdrawal Amount (INR)
                </label>
                <input
                  type="number"
                  min={100}
                  max={user?.walletBalance || 0}
                  value={payoutAmount}
                  onChange={(e) => setPayoutAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm text-[#0B2545] dark:text-white bg-white dark:bg-white/5 focus:outline-none focus:border-[#0E9E83]"
                  required
                />
              </div>

              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-600">
                Transfer to:{' '}
                <strong>{user?.upiId ? `UPI (${user.upiId})` : user?.bankAccountNumber || 'No details set'}</strong>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPayoutModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-gray-500 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={requestingPayout}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white shadow"
                  style={{ background: '#0E9E83' }}
                >
                  {requestingPayout ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-400">Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
