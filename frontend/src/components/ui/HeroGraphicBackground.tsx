'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

interface HeroGraphicBackgroundProps {
  className?: string;
}

export default function HeroGraphicBackground({ className = '' }: HeroGraphicBackgroundProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const cssVars: CSSProperties = {
    '--mouse-x': `${mousePos.x}%`,
    '--mouse-y': `${mousePos.y}%`,
  } as CSSProperties;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden -z-10 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* ============================================================ */}
      {/* Slow Rotating 3D Orbital Rings (Wireframe)                    */}
      {/* ============================================================ */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25 dark:opacity-30" style={cssVars}>
        {/* Outer counter-rotating ring */}
        <div
          className="w-96 h-96 rounded-full border border-[#14B8A6]/40 dark:border-[#14B8A6]/60 animate-[spin_35s_linear_inverse]"
          style={{ transform: 'rotateX(65deg)', transformStyle: 'preserve-3d', perspective: '1000px' } as CSSProperties}
        />
        {/* Inner rotating ring */}
        <div
          className="w-72 h-72 rounded-full border border-[#F59E0B]/40 dark:border-[#F59E0B]/60 animate-[spin_25s_linear_infinite]"
          style={{ transform: 'rotateX(-55deg)', transformStyle: 'preserve-3d', perspective: '1000px' } as CSSProperties}
        />
        {/* Tilted isometric wireframe ring */}
        <div
          className="w-80 h-80 rounded-full border border-[#14B8A6]/30 dark:border-[#14B8A6]/50 animate-[spin_20s_linear_infinite]"
          style={{ transform: 'rotateX(45deg) rotateY(25deg)', transformStyle: 'preserve-3d', perspective: '1000px' } as CSSProperties}
        />
        {/* Orbital nodes */}
        <div
          className="absolute w-4 h-4 rounded-full bg-[#14B8A6]/60 dark:bg-[#14B8A6]/80 shadow-[0_0_20px_#14B8A6] animate-[orbit_12s_linear_infinite]"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', transformStyle: 'preserve-3d' } as CSSProperties}
        />
        <div
          className="absolute w-3 h-3 rounded-full bg-[#F59E0B]/60 dark:bg-[#F59E0B]/80 shadow-[0_0_15px_#F59E0B] animate-[orbit_18s_linear_infinite_reverse]"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', transformStyle: 'preserve-3d' } as CSSProperties}
        />
      </div>

      {/* ============================================================ */}
      {/* Architectural Grid with Cursor Spotlight                       */}
      {/* ============================================================ */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(20, 184, 166, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(20, 184, 166, 0.06) 1px, transparent 1px),
            radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(20, 184, 166, 0.15) 0%, transparent 45%)
          `,
          backgroundSize: '40px 40px, 40px 40px, 600px 600px',
        }}
      />
    </div>
  );
}
