'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  UploadCloud, 
  CheckCircle2, 
  ArrowLeft, 
  AlertCircle, 
  GitBranch, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  Code2, 
  Scale, 
  DollarSign, 
  Layers
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import HeroOrbitalGrid from '@/components/ui/HeroOrbitalGrid';
import { fetchApi } from '@/lib/api';

type ProjectCategory = {
  id: string;
  name: string;
};

type ProjectSubmission = {
  title: string;
  categoryId: string;
  price: number;
  shortDescription: string;
  description: string;
  tags: string;
  techStack: string;
  licenseType: string;
  previewPages: string;
  fileType: string;
  fileSize: string;
  isFree: boolean;
  githubRepoUrl?: string;
};

export default function PostProjectPage() {
  const router = useRouter();
  const { isLoggedIn, token } = useAuth();

  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    price: '999',
    shortDescription: '',
    description: '',
    tags: '',
    techStack: 'Next.js, TypeScript, Tailwind CSS, Prisma',
    githubRepoUrl: '',
    licenseType: 'PERSONAL',
    previewPages: 'Page 1: Executive Summary & Abstract\nPage 2: System Architecture Diagram\nPage 3: Core Algorithm Specification',
    fileType: 'ZIP',
    fileSize: '15.4 MB',
    isFree: false,
  });

  useEffect(() => {
    let active = true;
    fetchApi<ProjectCategory[]>('/categories')
      .then((response) => {
        if (!active) return;
        if (!response.success || !Array.isArray(response.data)) {
          setError(response.message || 'Unable to load project categories. Please try again.');
          return;
        }
        setCategories(response.data);
        if (response.data.length > 0) {
          setFormData((prev) => ({ ...prev, categoryId: response.data[0].id }));
        }
      })
      .catch(() => {
        if (active) setError('Unable to load project categories. Please try again.');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleFileSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFileName(file.name);
      setFormData(prev => ({
        ...prev,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        fileType: file.name.split('.').pop()?.toUpperCase() || prev.fileType
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn || !token) {
      router.push('/login?redirect=/post-project');
      return;
    }

    if (!formData.title.trim() || !formData.categoryId || !formData.shortDescription.trim() || !formData.description.trim()) {
      setError('Please fill in all required project fields.');
      return;
    }
    if (!formData.isFree && (!Number.isFinite(Number(formData.price)) || Number(formData.price) < 0)) {
      setError('Enter a valid non-negative price, or select Free Resource.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload: ProjectSubmission = {
        title: formData.title,
        categoryId: formData.categoryId,
        price: formData.isFree ? 0 : parseFloat(formData.price || '0'),
        shortDescription: formData.shortDescription,
        description: formData.description,
        tags: formData.tags,
        techStack: formData.techStack,
        licenseType: formData.licenseType,
        previewPages: formData.previewPages,
        fileType: formData.fileType,
        fileSize: formData.fileSize,
        isFree: formData.isFree,
      };

      if (formData.githubRepoUrl && formData.githubRepoUrl.trim().length > 0) {
        payload.githubRepoUrl = formData.githubRepoUrl.trim();
      }

      const res = await fetchApi<{ id: string }>('/projects', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (res.success && res.data) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/dashboard');
        }, 1800);
      } else {
        setError(res.message || 'Failed to publish project.');
      }
    } catch {
      setError('Unable to reach server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <main className="relative isolate overflow-hidden">
      <HeroOrbitalGrid />
      <div className="relative z-10 max-w-xl mx-auto px-4 py-20 text-center">
        <div
          className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg"
          style={{ background: '#0D9488' }}
        >
          <UploadCloud size={30} />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white mb-3">Sign in to Publish</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
          You must be logged in as a creator to publish project resources, coursework, and research papers on Karya Saarthi.
        </p>
        <Link
          href="/login?redirect=/post-project"
          className="px-8 py-3.5 rounded-full font-bold text-white text-sm shadow-lg inline-block hover:opacity-95 transition-opacity"
          style={{ background: '#0E9E83' }}
        >
          Sign in to Creator Studio
        </Link>
      </div>
      </main>
    );
  }

  return (
    <main className="relative isolate overflow-hidden">
    <HeroOrbitalGrid />
    <div className="relative z-10 max-w-[1640px] mx-auto px-4 sm:px-8 py-12">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#0E9E83] mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Creator Dashboard
      </Link>

      <div className="bg-white dark:bg-[#081E37] rounded-3xl border border-gray-100 dark:border-white/10 p-8 sm:p-10 shadow-xl">
        <div className="border-b border-gray-100 dark:border-white/10 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md inline-block bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400"
              >
                KS Hub Creator Studio
              </span>
              <span
                className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md inline-block bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400"
              >
                90% Payout Guaranteed
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white">Publish a Digital Project</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              List your verified research, thesis code repository, MBA model, or UI kit for global distribution.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-blue-50/60 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-white/10 text-xs text-[#0B2545] dark:text-gray-200">
            <ShieldCheck size={18} className="text-[#0E9E83] dark:text-teal-400 shrink-0" />
            <span className="font-medium">Escrow Protected Payouts</span>
          </div>
        </div>

        {/* Quality & Moderation notice banner */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-500/20 flex items-start gap-3">
          <Sparkles size={20} className="text-[#D9A62E] shrink-0 mt-0.5" />
          <div className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
            <strong className="text-[#0B2545] dark:text-amber-300 font-semibold">Moderation &amp; Review Policy:</strong> All submissions enter the Karya Saarthi quality queue (            <span className="text-[#0E9E83] dark:text-teal-400 font-bold">Pending Review</span>) to verify academic integrity, code safety, and file validity. Once approved by our team, it goes live immediately on the marketplace.
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-900/30 text-xs text-teal-800 dark:text-teal-300 flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>Project submitted successfully! Queued for moderation review. Redirecting to dashboard...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
              Project Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Deep Learning Architecture for Real-Time Facial Emotion Recognition"
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83]"
              required
            />
          </div>

          {/* Category & Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
                Category *
              </label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:border-[#0E9E83]"
                required
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
                Price (INR) &amp; Access *
              </label>
              <div className="flex gap-4 items-center">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                  <input
                    type="number"
                    disabled={formData.isFree}
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="999"
                    className="w-full pl-8 pr-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83] disabled:bg-gray-100 dark:disabled:bg-slate-700/60"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isFree}
                    onChange={(e) => setFormData({ ...formData, isFree: e.target.checked })}
                    className="rounded text-[#0E9E83] dark:text-teal-400 focus:ring-0 w-4 h-4"
                  />
                  <span>Free Resource</span>
                </label>
              </div>
            </div>
          </div>

          {/* Tech Stack & GitHub Repo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2 flex items-center gap-1.5">
                <Code2 size={14} className="text-[#0E9E83]" />
                Tech Stack / Core Tools
              </label>
              <input
                type="text"
                value={formData.techStack}
                onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                placeholder="e.g., Python, PyTorch, React, OpenCV, Docker"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83]"
              />
              <span className="text-[11px] text-gray-400 dark:text-slate-400 mt-1 block">Specify frameworks, libraries, or methodologies used.</span>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2 flex items-center gap-1.5">
                <GitBranch size={14} className="text-gray-700 dark:text-slate-400" />
                GitHub Repository URL (Optional)
              </label>
              <input
                type="url"
                value={formData.githubRepoUrl}
                onChange={(e) => setFormData({ ...formData, githubRepoUrl: e.target.value })}
                placeholder="https://github.com/username/project-repo"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83]"
              />
              <span className="text-[11px] text-gray-400 dark:text-slate-400 mt-1 block">Link source repo for buyer reference or private invite grant.</span>
            </div>
          </div>

          {/* Licensing & Deliverable Format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2 flex items-center gap-1.5">
                <Scale size={14} className="text-[#D9A62E] dark:text-amber-400" />
                License Type *
              </label>
              <select
                value={formData.licenseType}
                onChange={(e) => setFormData({ ...formData, licenseType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:border-[#0E9E83]"
              >
                <option value="PERSONAL">Personal Use (Educational &amp; Non-commercial)</option>
                <option value="COMMERCIAL">Commercial License (Full Production &amp; Resale in Client Projects)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2 flex items-center gap-1.5">
                <Layers size={14} className="text-[#0E9E83] dark:text-teal-400" />
                Deliverable Format *
              </label>
              <select
                value={formData.fileType}
                onChange={(e) => setFormData({ ...formData, fileType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:border-[#0E9E83]"
              >
                <option value="ZIP">ZIP (Full Source Code &amp; Assets)</option>
                <option value="PDF">PDF (Thesis / Research Paper / Whitepaper)</option>
                <option value="FIG">Figma Design File (.fig / UI Kit)</option>
                <option value="XLSX">Excel Valuation Model (.xlsx)</option>
              </select>
            </div>
          </div>

          {/* Short Summary */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
              Short Summary * (Max 200 characters)
            </label>
            <input
              type="text"
              maxLength={200}
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Concise overview highlighting key methodology, outcome, and deliverables..."
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83]"
              required
            />
          </div>

          {/* Detailed Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
              Detailed Description &amp; Specifications *
            </label>
            <textarea
              rows={5}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide a comprehensive breakdown: problem statement, dataset sources, architecture diagram, installation commands, license information, and academic references..."
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83]"
              required
            />
          </div>

          {/* Sample Preview Pages / Watermarked Preview */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2 flex items-center gap-1.5">
              <FileText size={14} className="text-[#0E9E83]" />
              Sample Preview Pages / Watermark Content (Preview in Modal)
            </label>
            <textarea
              rows={3}
              value={formData.previewPages}
              onChange={(e) => setFormData({ ...formData, previewPages: e.target.value })}
              placeholder="Outline what appears in the watermarked sample preview (e.g. Table of Contents, Abstract, Chapter 1 snippet)..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#0E9E83] font-mono text-xs"
            />
            <span className="text-[11px] text-gray-400 dark:text-slate-400 mt-1 block">
              Buyers will see this watermarked preview in the Project Detail Page prior to purchasing.
            </span>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
              Search Tags (Comma separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="React, Machine Learning, Computer Vision, MBA Thesis, FinTech"
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-[#0E9E83]"
            />
          </div>

          {/* File Upload Zone */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white mb-2">
              Upload Project Deliverable File *
            </label>
            <div className="border-2 border-dashed border-gray-200 dark:border-slate-700/80 hover:border-[#0E9E83] dark:hover:border-teal-500 rounded-2xl p-6 text-center transition-colors bg-gray-50/50 dark:bg-slate-800/30">
              <UploadCloud size={32} className="mx-auto text-gray-400 dark:text-slate-400 mb-2" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {uploadedFileName ? (
                  <span className="text-[#0E9E83] dark:text-teal-400 font-bold">Selected: {uploadedFileName} ({formData.fileSize})</span>
                ) : (
                  <span>Drag and drop your deliverable or <span className="text-[#0E9E83] dark:text-teal-400 underline cursor-pointer">browse</span></span>
                )}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">Accepts ZIP, PDF, FIG, XLSX up to 100 MB. Encrypted &amp; delivered via expiring links.</p>
              <input
                type="file"
                onChange={handleFileSimulate}
                className="mt-3 block mx-auto text-xs text-gray-500 dark:text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-teal-50 dark:file:bg-teal-900/20 file:text-[#0E9E83] dark:file:text-teal-400 hover:file:bg-teal-100 dark:hover:file:bg-teal-900/30 cursor-pointer"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400">
              <DollarSign size={16} className="text-[#0E9E83] dark:text-teal-400" />
              <span>You receive <strong>90%</strong> of every sale after escrow release</span>
            </div>
            <div className="flex gap-4">
              <Link
                href="/dashboard"
                className="px-6 py-3 rounded-full text-xs font-bold text-gray-500 dark:text-slate-400 dark:bg-slate-800/30 dark:hover:bg-slate-700/80 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3.5 rounded-full font-bold text-white text-sm shadow-lg disabled:opacity-50 hover:opacity-95 transition-all"
                style={{ background: '#0E9E83' }}
              >
                {loading ? 'Submitting to Moderation...' : 'Submit for Review'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
    </main>
  );
}
