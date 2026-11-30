'use client';

import { useEffect, useRef } from 'react';

interface AnimatedHeroBackdropProps {
  variant?: 'default' | 'academic' | 'tech' | 'business' | 'design' | 'research';
  className?: string;
  children?: React.ReactNode;
}

const variantColors: Record<string, { primary: string; secondary: string; tertiary: string }> = {
  default: { primary: '#14B8A6', secondary: '#06B6D4', tertiary: '#6366F1' },
  academic: { primary: '#14B8A6', secondary: '#06B6D4', tertiary: '#F59E0B' },
  tech: { primary: '#06B6D4', secondary: '#6366F1', tertiary: '#14B8A6' },
  business: { primary: '#F59E0B', secondary: '#F97316', tertiary: '#14B8A6' },
  design: { primary: '#EC4899', secondary: '#F59E0B', tertiary: '#06B6D4' },
  research: { primary: '#6366F1', secondary: '#14B8A6', tertiary: '#06B6D4' },
};

export default function AnimatedHeroBackdrop({
  variant = 'default',
  className = '',
  children,
}: AnimatedHeroBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const timeRef = useRef(0);
  const mountedRef = useRef(false);

  const colors = variantColors[variant];

  useEffect(() => {
    mountedRef.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawGrid = (time: number) => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.max(width, height) * 0.7;

      ctx.clearRect(0, 0, width, height);

      // Draw flowing diagonal grid lines
      const gridSpacing = 60;
      const flowOffset = (time * 15) % gridSpacing;
      
      ctx.strokeStyle = 'rgba(20, 184, 166, 0.08)';
      ctx.lineWidth = 0.5;

      // Diagonal lines (top-left to bottom-right)
      for (let i = -height; i < width + height; i += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(i + flowOffset, 0);
        ctx.lineTo(i + flowOffset + height, height);
        ctx.stroke();
      }

      // Diagonal lines (top-right to bottom-left)
      for (let i = 0; i < width + height; i += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(i - flowOffset, height);
        ctx.lineTo(i - flowOffset + height, 0);
        ctx.stroke();
      }

      // Horizontal grid lines with subtle wave
      for (let y = 0; y < height; y += gridSpacing) {
        const waveOffset = Math.sin((y + time * 30) * 0.01) * 8;
        ctx.beginPath();
        ctx.moveTo(0, y + waveOffset);
        ctx.lineTo(width, y + waveOffset);
        ctx.stroke();
      }

      // Vertical grid lines with subtle wave
      for (let x = 0; x < width; x += gridSpacing) {
        const waveOffset = Math.cos((x + time * 30) * 0.01) * 8;
        ctx.beginPath();
        ctx.moveTo(x + waveOffset, 0);
        ctx.lineTo(x + waveOffset, height);
        ctx.stroke();
      }

      // Concentric circular rings (radar-like)
      const ringCount = 5;
      for (let r = 0; r < ringCount; r++) {
        const radius = (maxRadius / ringCount) * (r + 1) + (time * 20) % (maxRadius / ringCount);
        const opacity = 0.04 * (1 - r / ringCount);
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20, 184, 166, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Inner glow ring
        if (r === 0) {
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius * 0.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 1.5})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Rotating orbital rings
      for (let r = 0; r < 3; r++) {
        const angle = time * (0.3 + r * 0.15);
        const orbitRadius = maxRadius * (0.15 + r * 0.12);
        const x = centerX + Math.cos(angle) * orbitRadius;
        const y = centerY + Math.sin(angle) * orbitRadius;
        const pulseSize = 3 + Math.sin(time * 2 + r) * 1.5;

        // Pulsing intersection nodes
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, pulseSize * 3);
        gradient.addColorStop(0, `rgba(20, 184, 166, 0.3)`);
        gradient.addColorStop(1, 'rgba(20, 184, 166, 0)');
        
        ctx.beginPath();
        ctx.arc(x, y, pulseSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20, 184, 166, 0.6)`;
        ctx.fill();
      }

      // Central pulsing core
      const corePulse = 8 + Math.sin(time * 1.5) * 4;
      const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, corePulse * 2);
      coreGradient.addColorStop(0, `rgba(20, 184, 166, 0.15)`);
      coreGradient.addColorStop(1, 'rgba(20, 184, 166, 0)');
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, corePulse * 2, 0, Math.PI * 2);
      ctx.fillStyle = coreGradient;
      ctx.fill();
    };

    const animate = () => {
      if (!mountedRef.current) return;
      timeRef.current += 1 / 60;
      drawGrid(timeRef.current);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      mountedRef.current = false;
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [variant]);

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      {/* Canvas for animated grid */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full -z-10"
        style={{ opacity: 0.8 }}
      />

      {/* Color-shifting gradient aura orbs */}
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full blur-3xl opacity-30 dark:opacity-20 animate-color-shift-1" 
           style={{ background: colors.primary }} />
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full blur-3xl opacity-30 dark:opacity-20 animate-color-shift-2" 
           style={{ background: colors.secondary }} />
      <div className="absolute bottom-1/4 left-1/4 w-1/2 h-1/2 rounded-full blur-3xl opacity-25 dark:opacity-15 animate-color-shift-3" 
           style={{ background: colors.tertiary }} />
      <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 rounded-full blur-3xl opacity-25 dark:opacity-15 animate-color-shift-4" 
           style={{ background: '#F59E0B' }} />

      {/* Radial gradient mask overlay for natural edge fade */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/20 dark:to-white/10" />

      {/* Subtle vignette */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/5 via-transparent to-black/5 dark:from-white/5 dark:via-transparent dark:to-white/5" />

      {children}
    </div>
  );
}