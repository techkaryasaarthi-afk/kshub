'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Users,
  CreditCard,
  BarChart3,
  Search,
  ExternalLink,
  Lock,
  RefreshCw,
  Clock,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Ban,
  UserCheck,
  ChevronRight,
  Sparkles,
  Building,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

function AdminDashboardContent() {
  const router = useRouter();
  const { user, isLoggedIn, token, login } = useAuth();

  const [activeTab, setActiveTab] = useState<'moderation' | 'users' | 'escrow' | 'analytics'>('moderation');
  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState('');

  // Moderation state
  const [pendingProjects, setPendingProjects] = useState<any[]>([]);
  const [rejectModalProject, setRejectModalProject] = useState<any | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Users state
  const [usersList, setUsersList] = useState<any[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  // Escrow & Payout state
  const [escrowOrders, setEscrowOrders] = useState<any[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<any[]>([]);
  const [payoutProcessModal, setPayoutProcessModal] = useState<any | null>(null);
  const [transactionRef, setTransactionRef] = useState('');

  // Analytics state
  const [analytics, setAnalytics] = useState<any | null>(null);

  const fetchModeration = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/admin/projects/pending', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setPendingProjects(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    if (!token) return;
    try {
      const query = new URLSearchParams();
      if (userSearch) query.append('search', userSearch);
      if (roleFilter !== 'ALL') query.append('role', roleFilter);
      const res = await fetch(`http://localhost:5000/api/admin/users?${query.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setUsersList(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEscrowAndPayouts = async () => {
    if (!token) return;
    try {
      const [resEscrow, resPayouts] = await Promise.all([
        fetch('http://localhost:5000/api/admin/escrow/orders', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/admin/payouts', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      const dataEscrow = await resEscrow.json();
      const dataPayouts = await resPayouts.json();
      if (dataEscrow.success) setEscrowOrders(dataEscrow.data || []);
      if (dataPayouts.success) setPayoutRequests(dataPayouts.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAnalytics = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/admin/analytics', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setAnalytics(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const refreshCurrentTab = () => {
    if (activeTab === 'moderation') fetchModeration();
    else if (activeTab === 'users') fetchUsers();
    else if (activeTab === 'escrow') fetchEscrowAndPayouts();
    else if (activeTab === 'analytics') fetchAnalytics();
  };

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      refreshCurrentTab();
    }
  }, [user, token, activeTab]);

  const handleApproveProject = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/admin/projects/${id}/approve`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage('Listing approved and published to marketplace!');
        fetchModeration();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setTimeout(() => setActionMessage(''), 3000);
    }
  };

  const handleRejectProject = async () => {
    if (!rejectModalProject) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/admin/projects/${rejectModalProject.id}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reason: rejectionReason }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage('Listing rejected with feedback sent to author.');
        setRejectModalProject(null);
        setRejectionReason('');
        fetchModeration();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setTimeout(() => setActionMessage(''), 3000);
    }
  };

  const handleToggleUserStatus = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${userId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage(`User status changed to ${nextStatus}`);
        fetchUsers();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setActionMessage(''), 3000);
    }
  };

  const handleUpdateKycStatus = async (userId: string, kycStatus: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${userId}/kyc`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ kycStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage(`Seller KYC updated to ${kycStatus}`);
        fetchUsers();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setActionMessage(''), 3000);
    }
  };

  const handleForceReleaseEscrow = async (orderId: string) => {
    if (!confirm('Force release escrow? This will instantly credit 90% to the seller wallet.')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/escrow/${orderId}/release`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage('Escrow released and seller wallet credited!');
        fetchEscrowAndPayouts();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setActionMessage(''), 3000);
    }
  };

  const handleProcessPayout = async () => {
    if (!payoutProcessModal) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/admin/payouts/${payoutProcessModal.id}/process`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: 'PROCESSED',
          notes: `Payout transferred. Reference: ${transactionRef || 'NEFT-' + Date.now().toString(36).toUpperCase()}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage('Payout request marked as processed!');
        setPayoutProcessModal(null);
        setTransactionRef('');
        fetchEscrowAndPayouts();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setTimeout(() => setActionMessage(''), 3000);
    }
  };

  const handleDemoAdminLogin = async () => {
    await login('admin@kshub.in', 'password123');
  };

  if (!isLoggedIn || user?.role !== 'ADMIN') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div
          className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg"
          style={{ background: '#0D9488' }}
        >
          <Lock size={32} />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white mb-2">
          Karya Saarthi Management Portal
        </h1>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Access restricted to Karya Saarthi platform administrators. Please sign in with an administrator account to view the moderation queue and escrow controls.
        </p>

        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-left mb-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E9E83]">
            <Sparkles size={14} /> 1-Click Platform Demo Login
          </div>
          <p className="text-xs text-gray-600">
            Sign in as <strong>admin@kshub.in</strong> to review pending projects, approve KYC, manage escrow releases, and view platform metrics.
          </p>
          <button
            onClick={handleDemoAdminLogin}
            className="w-full py-3 rounded-full text-xs font-bold text-[#0F172A] shadow hover:opacity-95 transition-opacity"
            style={{ background: '#0D9488' }}
          >
            Sign in as Platform Admin (admin@kshub.in)
          </button>
        </div>

        <Link href="/" className="text-xs text-gray-400 hover:text-[#0E9E83]">
          ← Return to KS Hub Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-10">
      {/* Header Banner */}
      <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-3xl p-8 text-[#0F172A] shadow-sm mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded"
              style={{ background: 'rgba(217,166,46,0.2)', color: '#D9A62E' }}
            >
              Enterprise Admin System
            </span>
            <span className="text-xs text-blue-200">Karya Saarthi Core Ops</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Control &amp; Moderation Center</h1>
          <p className="text-xs text-[#475569] mt-1 max-w-xl">
            Audit user listings, verify seller KYC documents, manage platform escrow custody, and track ecosystem revenue.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={refreshCurrentTab}
            className="px-4 py-2.5 rounded-full text-xs font-semibold bg-white hover:bg-slate-50 text-[#0F172A] flex items-center gap-2 transition-colors border border-[#CBD5E1]"
          >
            <RefreshCw size={14} /> Refresh
          </button>
          <div className="text-right">
            <span className="text-xs text-[#475569] block">Logged in as</span>
            <span className="text-xs font-bold text-[#0F172A]">{user?.name} ({user?.email})</span>
          </div>
        </div>
      </div>

      {actionMessage && (
        <div className="mb-6 p-4 rounded-2xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-800 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 size={16} className="text-[#0E9E83]" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto gap-2">
        <button
          onClick={() => setActiveTab('moderation')}
          className={`pb-4 px-4 text-xs font-bold flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors ${
            activeTab === 'moderation'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <ShieldAlert size={16} />
          <span>Moderation Queue</span>
          {pendingProjects.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-100 text-[#D9A62E] font-extrabold">
              {pendingProjects.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`pb-4 px-4 text-xs font-bold flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors ${
            activeTab === 'users'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Users size={16} />
          <span>User &amp; KYC Management</span>
        </button>

        <button
          onClick={() => setActiveTab('escrow')}
          className={`pb-4 px-4 text-xs font-bold flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors ${
            activeTab === 'escrow'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <CreditCard size={16} />
          <span>Escrow &amp; Payouts</span>
          {escrowOrders.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-blue-100 text-[#0B2545] font-extrabold">
              {escrowOrders.length} Held
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`pb-4 px-4 text-xs font-bold flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors ${
            activeTab === 'analytics'
              ? 'border-[#0E9E83] text-[#0E9E83]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <BarChart3 size={16} />
          <span>Platform Analytics</span>
        </button>
      </div>

      {/* TAB 1: MODERATION QUEUE */}
      {activeTab === 'moderation' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B2545] dark:text-white">Pending Projects for Quality &amp; Plagiarism Audit</h2>
            <span className="text-xs text-gray-500">Every project must be approved before going live.</span>
          </div>

          {pendingProjects.length === 0 ? (
            <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-12 text-center shadow-sm">
              <CheckCircle2 size={40} className="mx-auto text-[#0E9E83] mb-3" />
              <h3 className="text-base font-bold text-[#0B2545] dark:text-white">Moderation Queue Clean!</h3>
              <p className="text-xs text-gray-500 mt-1">All creator submissions have been audited and resolved.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingProjects.map((p) => (
                <div
                  key={p.id}
                  className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                            p.status === 'PENDING_REVIEW'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {p.status}
                        </span>
                        <span className="text-xs font-bold text-[#0E9E83]">{p.category?.name}</span>
                        <span className="text-xs text-gray-400">• {p.fileType} ({p.fileSize || '12 MB'})</span>
                        <span className="text-xs font-semibold text-[#D9A62E]">• {p.licenseType || 'PERSONAL'}</span>
                      </div>

                      <h3 className="text-base font-bold text-[#0B2545]">{p.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-2">{p.shortDescription}</p>

                      {p.techStack && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {p.techStack.split(',').map((t: string, i: number) => (
                            <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                              {t.trim()}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-2 flex items-center gap-4 text-xs text-gray-500">
                        <span>
                          Author: <strong>{p.creator?.name}</strong> ({p.creator?.email})
                        </span>
                        <span>
                          KYC Status: <strong className="text-[#0E9E83]">{p.creator?.kycStatus}</strong>
                        </span>
                        <span>
                          Price: <strong>{p.isFree ? 'FREE' : `₹${p.price}`}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col gap-2 shrink-0 justify-end">
                      <button
                        onClick={() => handleApproveProject(p.id)}
                        disabled={loading}
                        className="px-5 py-2 rounded-full text-xs font-bold text-[#0F172A] shadow flex items-center justify-center gap-1.5 hover:opacity-95 disabled:opacity-50"
                        style={{ background: '#0E9E83' }}
                      >
                        <CheckCircle2 size={14} /> Approve &amp; Publish
                      </button>

                      <button
                        onClick={() => {
                          setRejectModalProject(p);
                          setRejectionReason('Project documentation or files need additional clarification.');
                        }}
                        className="px-5 py-2 rounded-full text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 flex items-center justify-center gap-1.5"
                      >
                        <XCircle size={14} /> Reject
                      </button>

                      <Link
                        href={`/project/${p.slug}`}
                        target="_blank"
                        className="px-5 py-2 rounded-full text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink size={13} /> View Live Preview
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: USER & KYC MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100">
            <div className="relative flex-1 w-full sm:w-auto">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchUsers()}
                placeholder="Search user by name or email..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#0E9E83]"
              />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white text-gray-700"
              >
                <option value="ALL">All Roles</option>
                <option value="BUYER">Buyers</option>
                <option value="SELLER">Sellers</option>
                <option value="BOTH">Buyer &amp; Seller</option>
                <option value="ADMIN">Admins</option>
              </select>
              <button
                onClick={fetchUsers}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#0F172A] shadow"
                style={{ background: '#0E9E83' }}
              >
                Search
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Account Status</th>
                    <th className="py-3 px-4">KYC Details</th>
                    <th className="py-3 px-4">Wallet Balance</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/50">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#0B2545]">{u.name}</div>
                        <div className="text-[11px] text-gray-400">{u.email}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-gray-700">{u.role}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                            u.status === 'ACTIVE'
                              ? 'bg-teal-50 text-teal-700 border border-teal-200'
                              : 'bg-red-50 text-red-600 border border-red-200'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              u.kycStatus === 'VERIFIED'
                                ? 'bg-teal-50 text-teal-700'
                                : u.kycStatus === 'PENDING'
                                ? 'bg-amber-50 text-amber-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {u.kycStatus}
                          </span>
                        </div>
                        {u.panNumber && (
                          <div className="text-[10px] text-gray-500 mt-0.5 font-mono">PAN: {u.panNumber}</div>
                        )}
                        {u.upiId && (
                          <div className="text-[10px] text-gray-500 font-mono">UPI: {u.upiId}</div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#0B2545]">
                        ₹{u.walletBalance?.toFixed(2) || '0.00'}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        {u.role !== 'ADMIN' && (
                          <button
                            onClick={() => handleToggleUserStatus(u.id, u.status)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                              u.status === 'ACTIVE'
                                ? 'border-red-200 text-red-600 hover:bg-red-50'
                                : 'border-teal-200 text-teal-700 hover:bg-teal-50'
                            }`}
                          >
                            {u.status === 'ACTIVE' ? 'Suspend' : 'Reinstate'}
                          </button>
                        )}
                        {u.kycStatus !== 'VERIFIED' ? (
                          <button
                            onClick={() => handleUpdateKycStatus(u.id, 'VERIFIED')}
                            className="px-2.5 py-1 rounded-md text-[11px] font-bold text-white shadow"
                            style={{ background: '#0E9E83' }}
                          >
                            Approve KYC
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpdateKycStatus(u.id, 'UNVERIFIED')}
                            className="px-2.5 py-1 rounded-md text-[11px] font-bold text-gray-500 hover:bg-gray-100"
                          >
                            Revoke KYC
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ESCROW & PAYOUTS */}
      {activeTab === 'escrow' && (
        <div className="space-y-8">
          {/* Section: Escrow Held Orders */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0B2545] dark:text-white">Buyer Orders in Escrow Custody</h2>
                <p className="text-xs text-gray-500">
                  Payments are locked until the buyer confirms delivery, or admin overrides after the escrow holding period.
                </p>
              </div>
              <span className="text-xs font-bold text-[#0B2545]">{escrowOrders.length} Orders Held</span>
            </div>

            {escrowOrders.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 p-8 text-center shadow-sm">
                <CheckCircle2 size={32} className="mx-auto text-[#0E9E83] mb-2" />
                <p className="text-xs text-gray-500">No transactions currently held in escrow.</p>
              </div>
            ) : (
              <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Order #</th>
                        <th className="py-3 px-4">Buyer</th>
                        <th className="py-3 px-4">Items / Creator</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Escrow Status</th>
                        <th className="py-3 px-4 text-right">Admin Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {escrowOrders.map((o) => (
                        <tr key={o.id} className="hover:bg-gray-50/50">
                          <td className="py-3.5 px-4 font-mono font-bold text-[#0B2545]">{o.orderNumber}</td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold">{o.user?.name}</div>
                            <div className="text-[10px] text-gray-400">{o.user?.email}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            {o.items?.map((item: any) => (
                              <div key={item.id} className="text-[11px]">
                                <span className="font-semibold text-gray-700">{item.project?.title}</span>
                                <span className="text-gray-400"> (Seller: {item.project?.creator?.name})</span>
                              </div>
                            ))}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-[#0B2545]">₹{o.totalAmount}</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-[#D9A62E] border border-amber-200">
                              HELD IN ESCROW
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleForceReleaseEscrow(o.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#0F172A] shadow hover:opacity-95"
                              style={{ background: '#0E9E83' }}
                            >
                              Force Release (90%)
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

          {/* Section: Creator Payout Requests */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0B2545] dark:text-white">Seller Payout Requests</h2>
                <p className="text-xs text-gray-500">
                  Transfers from seller wallet balances to their verified UPI / Bank accounts.
                </p>
              </div>
              <span className="text-xs font-bold text-[#0B2545]">{payoutRequests.length} Requests</span>
            </div>

            {payoutRequests.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 p-8 text-center shadow-sm">
                <CheckCircle2 size={32} className="mx-auto text-[#0E9E83] mb-2" />
                <p className="text-xs text-gray-500">No creator payout requests currently pending.</p>
              </div>
            ) : (
              <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Creator</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Payout Method &amp; Details</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {payoutRequests.map((pr) => (
                        <tr key={pr.id} className="hover:bg-gray-50/50">
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-[#0B2545]">{pr.user?.name}</div>
                            <div className="text-[10px] text-gray-400">Balance: ₹{pr.user?.walletBalance}</div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-base text-[#0E9E83]">₹{pr.amount}</td>
                          <td className="py-3.5 px-4 font-mono">
                            <div className="font-bold text-gray-700">{pr.payoutMethod}</div>
                            <div className="text-[11px] text-gray-500">{pr.payoutDetails}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                pr.status === 'PROCESSED'
                                  ? 'bg-teal-50 text-teal-700'
                                  : pr.status === 'PENDING'
                                  ? 'bg-amber-50 text-amber-800'
                                  : 'bg-red-50 text-red-600'
                              }`}
                            >
                              {pr.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {pr.status === 'PENDING' && (
                              <button
                                onClick={() => setPayoutProcessModal(pr)}
                                className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#0F172A] shadow"
                                style={{ background: '#0D9488' }}
                              >
                                Process Transfer
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: PLATFORM ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          {analytics ? (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                    Gross Merchandise Value (GMV)
                  </span>
                  <div className="text-3xl font-extrabold text-[#0B2545]">
                    ₹{analytics.overview?.totalGMV?.toLocaleString('en-IN') || '0'}
                  </div>
                  <span className="text-[11px] text-[#0E9E83] font-bold mt-2 block">
                    Total marketplace transactions
                  </span>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                    Platform Revenue (10% Fee)
                  </span>
                  <div className="text-3xl font-extrabold text-[#0E9E83]">
                    ₹{analytics.overview?.platformRevenue?.toLocaleString('en-IN') || '0'}
                  </div>
                  <span className="text-[11px] text-gray-400 mt-2 block">
                    Karya Saarthi Net Commission
                  </span>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                    Escrow Funds in Custody
                  </span>
                  <div className="text-3xl font-extrabold text-[#D9A62E]">
                    ₹{analytics.overview?.heldEscrow?.toLocaleString('en-IN') || '0'}
                  </div>
                  <span className="text-[11px] text-gray-400 mt-2 block">
                    Pending buyer confirmation
                  </span>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                    Registered Users
                  </span>
                  <div className="text-3xl font-extrabold text-[#0B2545]">
                    {analytics.overview?.totalUsers || 0}
                  </div>
                  <span className="text-[11px] text-gray-400 mt-2 block">
                    {analytics.overview?.totalProjects || 0} Active Listings Published
                  </span>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm">
                <h3 className="text-base font-bold text-[#0B2545] mb-4">Marketplace Volume by Category</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Listings</th>
                        <th className="py-3 px-4">Downloads</th>
                        <th className="py-3 px-4 text-right">Gross Sales Volume</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {analytics.categoryStats?.map((c: any) => (
                        <tr key={c.id}>
                          <td className="py-3.5 px-4 font-bold text-[#0B2545]">{c.name}</td>
                          <td className="py-3.5 px-4 font-semibold text-gray-600">{c.projectCount}</td>
                          <td className="py-3.5 px-4 font-semibold text-gray-600">{c.totalDownloads}</td>
                          <td className="py-3.5 px-4 text-right font-bold text-[#0E9E83]">
                            ₹{c.volume?.toLocaleString('en-IN') || '0'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-gray-400">Loading analytics...</div>
          )}
        </div>
      )}

      {/* Reject Reason Modal */}
      {rejectModalProject && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-[#0B2545]">Reject Submission</h3>
            <p className="text-xs text-gray-500">
              Provide actionable feedback to <strong>{rejectModalProject.creator?.name}</strong> so they can revise and resubmit.
            </p>
            <textarea
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-red-500"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRejectModalProject(null)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-gray-500 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleRejectProject}
                disabled={loading}
                className="px-5 py-2 rounded-full text-xs font-bold text-[#0F172A] bg-red-600 hover:bg-red-700 shadow"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Process Payout Modal */}
      {payoutProcessModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-[#0B2545]">Complete Creator Transfer</h3>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-1">
              <div>Creator: <strong>{payoutProcessModal.user?.name}</strong></div>
              <div>Amount: <strong className="text-[#0E9E83]">₹{payoutProcessModal.amount}</strong></div>
              <div>Destination: <strong>{payoutProcessModal.payoutDetails}</strong></div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Bank / UPI Transaction Reference (UTR / Txn ID)
              </label>
              <input
                type="text"
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
                placeholder="e.g., UTR-98234821034"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#0E9E83]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setPayoutProcessModal(null)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-gray-500 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleProcessPayout}
                disabled={loading}
                className="px-5 py-2 rounded-full text-xs font-bold text-[#0F172A] shadow"
                style={{ background: '#0E9E83' }}
              >
                Mark as Transferred
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-400">Loading admin portal...</div>}>
      <AdminDashboardContent />
    </Suspense>
  );
}
