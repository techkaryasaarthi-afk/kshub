'use client';

import { useState, useEffect, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Printer,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Building,
  FileText,
  Mail,
  Scale,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/api';

function InvoiceContent() {
  const params = useParams();
  const router = useRouter();
  const orderId = params?.orderId as string;
  const { isLoggedIn, token } = useAuth();

  const [invoice, setInvoice] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderId || !token) return;

    fetch(`${API_BASE_URL}/orders/${orderId}/invoice`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setInvoice(data.data);
        } else {
          setError(data.message || 'Invoice not found.');
        }
      })
      .catch(() => setError('Failed to load invoice details.'))
      .finally(() => setLoading(false));
  }, [orderId, token]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#0E9E83] border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-400 text-xs">Generating official tax invoice...</p>
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <FileText size={36} className="mx-auto text-gray-400 mb-3" />
        <h2 className="text-xl font-bold text-[#0B2545] mb-2">Invoice Unavailable</h2>
        <p className="text-xs text-gray-500 mb-6">{error || 'Could not find the requested invoice.'}</p>
        <Link
          href="/dashboard"
          className="px-6 py-2.5 rounded-full text-white text-xs font-bold inline-block"
          style={{ background: '#0E9E83' }}
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-10">
      {/* Action Bar (Hidden in Print) */}
      <div className="print:hidden flex items-center justify-between mb-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#0E9E83] transition-colors"
        >
          <ArrowLeft size={14} /> Back to dashboard
        </Link>

        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-full text-xs font-bold text-white shadow flex items-center gap-2 hover:opacity-95 transition-opacity"
          style={{ background: '#0D9488' }}
        >
          <Printer size={15} /> Print / Save as PDF
        </button>
      </div>

      {/* Official Printable Invoice Card */}
      <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-200 dark:border-white/10 p-8 sm:p-12 shadow-lg print:shadow-none print:border-none print:p-0 print:bg-white print:text-black">
        {/* Invoice Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between pb-8 border-b border-gray-200 dark:border-white/10 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 shadow-sm border border-gray-100">
                <Image
                  src="/images/karya-saarthi-logo.jpg"
                  alt="Karya Saarthi"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0B2545] dark:text-white leading-none">KARYA SAARTHI</h2>
                <span className="text-[10px] text-gray-400 font-medium">Your Trusted Work Companion</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 pt-1">
              Project Initiative: <strong className="text-[#0E9E83]">KS Hub Marketplace</strong>
            </p>
            <p className="text-[11px] text-gray-400">GSTIN: {invoice.platform?.gstNumber}</p>
            <p className="text-[11px] text-gray-400">{invoice.platform?.address}</p>
          </div>

          <div className="sm:text-right space-y-1">
            <span
              className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md inline-block mb-1"
              style={{ background: 'rgba(14,158,131,0.1)', color: '#0E9E83' }}
            >
              Tax Invoice (Digital Deliverables)
            </span>
            <div className="font-mono text-sm font-bold text-[#0B2545]">{invoice.invoiceNumber}</div>
            <div className="text-xs text-gray-500">Order Ref: {invoice.orderNumber}</div>
            <div className="text-xs text-gray-400">
              Date: {new Date(invoice.invoiceDate).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </div>
          </div>
        </div>

        {/* Bill To & Payment Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-6 border-b border-gray-200 text-xs">
          <div>
            <span className="font-bold uppercase tracking-wider text-gray-400 block mb-1">Billed To (Customer)</span>
            <div className="font-bold text-sm text-[#0B2545]">{invoice.buyer?.name}</div>
            <div className="text-gray-500 mt-0.5">{invoice.buyer?.email}</div>
            <div className="text-[11px] text-gray-400 mt-1">Verified Digital Purchaser</div>
          </div>

          <div className="sm:text-right">
            <span className="font-bold uppercase tracking-wider text-gray-400 block mb-1">Payment Confirmation</span>
            <div className="text-gray-700">
              Method: <strong>{invoice.payment?.method}</strong>
            </div>
            <div className="text-gray-500 font-mono text-[11px]">
              Payment ID: {invoice.payment?.transactionId || 'ONLINE-GATEWAY'}
            </div>
            <div className="mt-1 flex sm:justify-end items-center gap-1.5">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-[#0E9E83]">
                {invoice.payment?.status}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-[#D9A62E]">
                Escrow: {invoice.payment?.escrowStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="py-6">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider">
                <th className="pb-3">Description / Project</th>
                <th className="pb-3">License Granted</th>
                <th className="pb-3">Seller / Author</th>
                <th className="pb-3 text-right">Amount (INR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {invoice.items?.map((item: any) => (
                <tr key={item.id}>
                  <td className="py-4">
                    <div className="font-bold text-[#0B2545]">{item.title}</div>
                    <div className="text-[10px] text-gray-400">Digital Source Code &amp; Academic Deliverables</div>
                  </td>
                  <td className="py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700">
                      {item.licenseType}
                    </span>
                  </td>
                  <td className="py-4 text-gray-600">{item.sellerName}</td>
                  <td className="py-4 text-right font-bold text-[#0B2545]">
                    ₹{item.price?.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calculation Breakdown */}
        <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-start gap-6">
          <div className="max-w-xs space-y-2 text-[11px] text-gray-500">
            <div className="flex items-center gap-1 text-[#0E9E83] font-bold">
              <ShieldCheck size={14} /> Karya Saarthi Escrow Guarantee
            </div>
            <p className="leading-relaxed">
              Payment is held under escrow custody. The seller receives net proceeds only after download validation.
            </p>
          </div>

          <div className="w-full sm:w-64 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Item Subtotal:</span>
              <span>₹{invoice.pricing?.subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400 text-[11px]">
              <span>Marketplace Technology Fee (incl.):</span>
              <span>₹{invoice.pricing?.platformFee?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400 text-[11px]">
              <span>GST (18% on fee):</span>
              <span>₹{invoice.pricing?.gstOnFee?.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-gray-200 flex justify-between font-extrabold text-sm text-[#0B2545]">
              <span>Total Paid:</span>
              <span className="text-base text-[#0E9E83]">₹{invoice.pricing?.total?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Invoice Footer */}
        <div className="mt-12 pt-6 border-t border-gray-100 text-center text-[11px] text-gray-400 space-y-1">
          <p>This is a computer-generated digital invoice and requires no physical signature.</p>
          <p>
            Karya Saarthi Platform Help &amp; Grievance Redressal:{' '}
            <a href="mailto:support@kshub.in" className="text-[#0E9E83] underline">
              support@kshub.in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function InvoicePage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-400">Loading invoice...</div>}>
      <InvoiceContent />
    </Suspense>
  );
}
