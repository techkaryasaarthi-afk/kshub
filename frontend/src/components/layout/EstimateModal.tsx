'use client';

import React, { useEffect, useState } from 'react';
import { X, Calculator, ArrowRight, CheckCircle2, Sparkles, MessageCircle, Mail } from 'lucide-react';
import { useCountry } from '@/context/CountryContext';

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EstimateModal({ isOpen, onClose }: EstimateModalProps) {
  const { formatPrice } = useCountry();

  const [projectType, setProjectType] = useState('fullstack');
  const [urgency, setUrgency] = useState('standard');
  const [pagesOrModules, setPagesOrModules] = useState(5);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Real-time calculation logic
  const basePrices: Record<string, number> = {
    academic: 2500,
    fullstack: 6500,
    aiml: 8500,
    research: 4500,
    uiux: 3500,
  };

  const urgencyMultiplier: Record<string, number> = {
    express: 1.4,
    standard: 1.0,
    relaxed: 0.9,
  };

  const basePrice = basePrices[projectType] || 5000;
  const multiplier = urgencyMultiplier[urgency] || 1.0;
  const estimatedTotal = Math.round((basePrice + (pagesOrModules - 1) * 450) * multiplier);

  const whatsappMessage = encodeURIComponent(
    `Hello KS Hub (Karya Saarthi) Team! I would like to request a resource: ${projectType} (${urgency} delivery, ~${pagesOrModules} units). Estimated around ${formatPrice(estimatedTotal)}.`
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="request-resource-title" className="relative w-full max-w-lg bg-white dark:bg-[#081E37] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 pb-4 border-b border-gray-100 flex items-center justify-between" style={{ background: '#0D9488' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0E9E83] text-white flex items-center justify-center shadow-md font-bold">
              <Calculator size={22} />
            </div>
            <div>
              <h3 id="request-resource-title" className="text-base font-bold text-white">Request a Resource</h3>
              <p className="text-[11px] text-teal-300">KS Hub — A product by Karya Saarthi</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close resource request"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Project Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
              Resource Category:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'fullstack', label: '💻 Codebase' },
                { id: 'aiml', label: '🤖 ML Model' },
                { id: 'academic', label: '📚 Thesis' },
                { id: 'research', label: '🔬 Research Paper' },
                { id: 'uiux', label: '🎨 Template / UI Kit' },
                { id: 'enterprise', label: '📊 Business Plan' },
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProjectType(opt.id)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${
                    projectType === opt.id
                      ? 'border-[#0E9E83] bg-teal-50 dark:bg-teal-500/10 text-[#0E9E83] dark:text-teal-400 shadow-sm'
                      : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Timeline */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
              Turnaround Speed:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'express', label: '⚡ Saarthi Xpress (24-48h)' },
                { id: 'standard', label: '⏱️ Standard (3-5d)' },
                { id: 'relaxed', label: '📅 Flexible (7-14d)' },
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setUrgency(opt.id)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all text-center ${
                    urgency === opt.id
                      ? 'border-[#D9A62E] bg-amber-50 dark:bg-amber-500/10 text-amber-900 dark:text-amber-300 shadow-sm'
                      : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scale Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
              <span>Scope / Complexity Scale:</span>
              <span className="text-[#0E9E83] font-mono">{pagesOrModules} units</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              value={pagesOrModules}
              onChange={e => setPagesOrModules(Number(e.target.value))}
              className="w-full accent-[#0E9E83] cursor-pointer"
            />
          </div>

          {/* Estimate Display Box */}
          <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-500/20 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B2545] dark:text-teal-300 block">
                Estimated Resource Price:
              </span>
              <div className="text-2xl font-black text-[#0B2545] dark:text-white">
                {formatPrice(estimatedTotal)}
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 ml-1.5 font-sans">(inc. escrow protection)</span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#0E9E83] text-white">
              Instant Quote
            </span>
          </div>

          {/* Action Button: Email */}
          <div className="grid grid-cols-1 gap-2 pt-2">
            <a
              href={`mailto:support@karyasaarthi.com?subject=Resource%20Request&body=${whatsappMessage}`}
              className="py-2.5 px-3 rounded-full font-bold text-xs text-white shadow flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
              style={{ background: '#0D9488' }}
            >
              <Mail size={15} />
              <span>Email Request</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
