import Link from 'next/link';
import { DollarSign, Shield, Zap, CheckCircle2, TrendingUp, Users, ArrowRight } from 'lucide-react';

export default function BecomeASellerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span
          className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4 inline-block"
          style={{ background: 'rgba(217,166,46,0.15)', color: '#D9A62E', border: '1px solid rgba(217,166,46,0.3)' }}
        >
          Creator Program
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0B2545] dark:text-white tracking-tight leading-tight mb-4">
          Turn Your Knowledge Into a <span style={{ color: '#0E9E83' }}>Global Business</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8">
          Sell your research papers, university project source code, Figma design kits, and business models to an international community of buyers.
        </p>
        <Link
          href="/post-project"
          className="px-8 py-4 rounded-full font-bold text-white text-base shadow-xl inline-flex items-center gap-2 hover:opacity-95 transition-transform hover:-translate-y-0.5"
          style={{ background: '#0E9E83' }}
        >
          <span>Start Selling Today</span>
          <ArrowRight size={18} />
        </Link>
      </div>

      {/* Value Proposition Cards */}
      <div id="fees" className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 shadow-sm hover:shadow-lg transition-all">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold mb-6 bg-teal-50 dark:bg-white/5"
            style={{ color: '#0E9E83' }}
          >
            <DollarSign size={28} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">90% Creator Revenue Share</h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
            We believe creators should keep what they earn. Our 10% platform fee covers payment processing, cloud hosting, and security — you keep the rest.
          </p>
        </div>

        <div id="guidelines" className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 shadow-sm hover:shadow-lg transition-all">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold mb-6 bg-amber-50 dark:bg-white/5"
            style={{ color: '#D9A62E' }}
          >
            <Shield size={28} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Plagiarism &amp; IP Protection</h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
            All submitted projects are scanned and indexed with permanent authorship watermarking to protect your intellectual rights from piracy.
          </p>
        </div>

        <div id="payouts" className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 shadow-sm hover:shadow-lg transition-all">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold mb-6 bg-blue-50 dark:bg-white/5 text-[#0B2545] dark:text-cyan-400"
          >
            <Zap size={28} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Instant Automated Payouts</h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed">
            Funds credit directly into your KS Hub Wallet immediately upon each verified sale. Request direct bank deposits anytime with transparent reporting.
          </p>
        </div>
      </div>

      {/* Creator FAQ Section */}
      <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 sm:p-12 shadow-sm mb-20 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-[#0B2545] dark:text-white mb-8 text-center">Frequently Asked Creator Questions</h2>
        <div className="space-y-6">
          <div className="border-b border-gray-100 dark:border-white/10 pb-4">
            <h4 className="text-sm font-bold text-gray-800 dark:text-white mb-1">What can I sell on Karya Saarthi?</h4>
            <p className="text-xs text-gray-500 dark:text-gray-300 leading-relaxed">
              Academic coursework, complete college theses, full-stack software repositories (Next.js, Python, Flutter), Excel financial valuation models, research preprints, and UI design kits.
            </p>
          </div>
          <div className="border-b border-gray-100 dark:border-white/10 pb-4">
            <h4 className="text-sm font-bold text-gray-800 dark:text-white mb-1">How much does it cost to list a resource?</h4>
            <p className="text-xs text-gray-500 dark:text-gray-300 leading-relaxed">
              Listing on KS Hub is 100% free with no monthly subscription or upfront listing fees.
            </p>
          </div>
          <div className="border-b border-gray-100 pb-4">
            <h4 className="text-sm font-bold text-gray-800 mb-1">When do I receive my earnings?</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Sales credit immediately to your Wallet. Payouts can be transferred directly to your bank account via UPI or NEFT.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
