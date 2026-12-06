import { ReactNode, useEffect, useRef } from 'react';

interface Tilt25DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function Tilt25DCard({
  children,
  className = '',
  maxTilt = 9,
  glowColor = 'rgba(250, 204, 21, 0.28)',
}: Tilt25DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ rx: 0, ry: 0, scale: 1, sx: 50, sy: 50, opacity: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, scale: 1, sx: 50, sy: 50, opacity: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const step = () => {
      const t = targetRef.current;
      const c = currentRef.current;
      c.rx = lerp(c.rx, t.rx, 0.14);
      c.ry = lerp(c.ry, t.ry, 0.14);
      c.scale = lerp(c.scale, t.scale, 0.14);
      c.sx = lerp(c.sx, t.sx, 0.18);
      c.sy = lerp(c.sy, t.sy, 0.18);
      c.opacity = lerp(c.opacity, t.opacity, 0.14);

      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${c.rx.toFixed(3)}deg) rotateY(${c.ry.toFixed(3)}deg) scale3d(${c.scale.toFixed(4)},${c.scale.toFixed(4)},1)`;
      }
      if (spotRef.current) {
        spotRef.current.style.opacity = c.opacity.toFixed(3);
        spotRef.current.style.background = `radial-gradient(circle 240px at ${c.sx.toFixed(1)}% ${c.sy.toFixed(1)}%, ${glowColor}, transparent 72%)`;
      }

      const settled =
        Math.abs(c.rx - t.rx) < 0.01 &&
        Math.abs(c.ry - t.ry) < 0.01 &&
        Math.abs(c.scale - t.scale) < 0.001 &&
        Math.abs(c.opacity - t.opacity) < 0.005;

      if (!settled) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    const kick = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const node = cardRef.current;
    if (!node) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = node.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetRef.current = {
        rx: (0.5 - py) * maxTilt * 2,
        ry: (px - 0.5) * maxTilt * 2,
        scale: 1.025,
        sx: px * 100,
        sy: py * 100,
        opacity: 1,
      };
      kick();
    };

    const onLeave = () => {
      targetRef.current = {
        ...targetRef.current,
        rx: 0,
        ry: 0,
        scale: 1,
        opacity: 0,
      };
      kick();
    };

    node.addEventListener('pointermove', onMove, { passive: true });
    node.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [glowColor, maxTilt]);

  return (
    <div className="stage-3d h-full">
      <div
        ref={cardRef}
        className={`preserve-3d relative h-full will-change-transform transition-[box-shadow,border-color] duration-300 ease-out ${className}`}
      >
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
        />
        {children}
      </div>
    </div>
  );
}
