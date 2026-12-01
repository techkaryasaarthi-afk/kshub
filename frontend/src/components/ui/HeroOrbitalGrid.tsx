'use client';

// KS Hub Production Sync: Unified Orbital Grid, Footer & Legal Pages Backdrop

interface HeroOrbitalGridProps {
  className?: string;
}

export default function HeroOrbitalGrid({ className = '' }: HeroOrbitalGridProps) {
  return (
    <div
      className={`absolute inset-0 z-0 pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Architectural Grid — crisp lines with radial fade mask */}
      <div
        className="absolute inset-0 opacity-70 dark:opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right,#0d948818 1px,transparent 1px),linear-gradient(to bottom,#0d948818 1px,transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 78%)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(248,250,252,0.72)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(7,13,25,0.72)_100%)]" />

      {/* Outer ring — slow rotating teal */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] max-w-[90vw] max-h-[90vw] rounded-full border border-dashed border-teal-500/35 dark:border-teal-400/30 animate-[spin_40s_linear_infinite] motion-reduce:animate-none"
      />
      {/* Outer ring glowing dots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] max-w-[90vw] max-h-[90vw] rounded-full animate-[spin_40s_linear_infinite] motion-reduce:animate-none flex items-center justify-center">
        <div className="absolute w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] top-0 left-1/2 -translate-x-1/2" />
        <div className="absolute w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] bottom-0 right-1/2 -translate-x-1/2" />
      </div>

      {/* Middle tilted ring — amber, counter-rotating */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ perspective: '1200px' }}>
        <div className="relative w-[440px] h-[440px] max-w-[75vw] max-h-[75vw] animate-[spin_28s_linear_infinite_reverse] motion-reduce:animate-none">
          <div
            className="absolute inset-0 rounded-full border border-amber-500/30 dark:border-amber-400/25"
            style={{ transform: 'rotateX(55deg) rotateZ(15deg)', transformStyle: 'preserve-3d' }}
          />
          <div className="absolute left-1/4 top-1/4 w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_16px_#fbbf24]" />
        </div>
      </div>

      {/* Inner soft ambient radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-teal-500/10 dark:bg-teal-400/10 blur-3xl"
      />
    </div>
  );
}
