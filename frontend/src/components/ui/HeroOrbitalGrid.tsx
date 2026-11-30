'use client';

interface HeroOrbitalGridProps {
  className?: string;
}

export default function HeroOrbitalGrid({ className = '' }: HeroOrbitalGridProps) {
  return (
    <div
      className={`absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Architectural Grid — crisp lines with radial fade mask */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right,#0d948818 1px,transparent 1px),linear-gradient(to bottom,#0d948818 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.35)_80%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(255,255,255,0.45)_80%)]" />

      {/* Outer ring — slow rotating teal */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-dashed border-teal-500/30 dark:border-teal-400/25 animate-[spin_40s_linear_infinite]"
      />
      {/* Outer ring glowing dots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full animate-[spin_40s_linear_infinite] flex items-center justify-center">
        <div className="absolute w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] top-0 left-1/2 -translate-x-1/2" />
        <div className="absolute w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] bottom-0 right-1/2 -translate-x-1/2" />
      </div>

      {/* Middle tilted ring — amber, counter-rotating */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full border border-amber-500/25 dark:border-amber-400/20 animate-[spin_28s_linear_infinite_reverse]"
        style={{ transform: 'rotateX(55deg) rotateZ(15deg)', transformStyle: 'preserve-3d', perspective: '1200px' }}
      />
      {/* Middle glowing amber node */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full animate-[spin_28s_linear_infinite_reverse] flex items-center justify-center">
        <div className="absolute w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_16px_#fbbf24] top-1/4 left-1/4" />
      </div>

      {/* Inner soft ambient radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-teal-500/10 dark:bg-teal-400/10 blur-3xl"
      />
    </div>
  );
}
