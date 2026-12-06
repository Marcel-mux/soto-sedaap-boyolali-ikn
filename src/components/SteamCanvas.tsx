import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  kind: 'steam' | 'spice';
  phase: number;
}

export function SteamCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Pre-render soft radial steam sprite once to avoid per-frame gradient allocations
    const sprite = document.createElement('canvas');
    sprite.width = 64;
    sprite.height = 64;
    const sCtx = sprite.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 248, 236, 1)');
      grad.addColorStop(1, 'rgba(255, 248, 236, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }

    let rafId: number | null = null;
    let width = 0;
    let height = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      const count = width < 768 ? 18 : 34;
      for (let i = 0; i < count; i++) {
        const isSpice = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isSpice ? 0.35 : 0.2),
          vy: -(isSpice ? 0.35 + Math.random() * 0.45 : 0.25 + Math.random() * 0.35),
          radius: isSpice ? 1.5 + Math.random() * 2.5 : 16 + Math.random() * 26,
          alpha: isSpice ? 0.25 + Math.random() * 0.45 : 0.035 + Math.random() * 0.055,
          kind: isSpice ? 'spice' : 'steam',
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    seed();

    let time = 0;
    const tick = () => {
      if (!isVisible || !isTabVisible) {
        rafId = null;
        return;
      }

      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(time + p.phase) * (p.kind === 'steam' ? 0.22 : 0.12);
        p.y += p.vy;

        if (p.y < -p.radius * 2) {
          p.y = height + p.radius * 2;
          p.x = Math.random() * width;
        }
        if (p.x < -50) p.x = width + 50;
        if (p.x > width + 50) p.x = -50;

        if (p.kind === 'steam') {
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprite, p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2);
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    const startIfReady = () => {
      if (isVisible && isTabVisible && rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        startIfReady();
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      startIfReady();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize, { passive: true });
    startIfReady();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
