import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Flame, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { SteamCanvas } from './SteamCanvas';
import { useIknOpenStatus } from './Navbar';

export function Hero25D() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageTiltRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { isOpen } = useIknOpenStatus();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-badge]', {
        y: 18,
        opacity: 0,
        scale: 0.92,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-hero-word]',
          {
            y: 42,
            opacity: 0,
            scale: 0.78,
            rotate: -6,
            duration: 0.72,
            stagger: 0.09,
            ease: 'back.out(2.1)',
            clearProps: 'transform,opacity',
          },
          '-=0.3'
        )
        .from(
          '[data-hero-stamp]',
          {
            y: 26,
            opacity: 0,
            scale: 0.65,
            rotate: -12,
            duration: 0.9,
            ease: 'elastic.out(1, 0.55)',
            clearProps: 'transform,opacity',
          },
          '-=0.38'
        )
        .from(
          '[data-hero-line]',
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '[data-hero-copy]',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '[data-hero-pill]',
          {
            y: 16,
            opacity: 0,
            scale: 0.9,
            duration: 0.5,
            stagger: 0.07,
            ease: 'back.out(1.6)',
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
        .from(
          '[data-hero-cta]',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '[data-hero-dish]',
          {
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'opacity',
          },
          '-=0.75'
        )
        .from(
          '[data-hero-dish-inner]',
          {
            scale: 0.74,
            duration: 0.78,
            stagger: 0.08,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
          },
          '<'
        );
    }, sectionRef);

    // Buttery rAF lerp parallax for the 2.5D hero stage
    const target = { rx: 0, ry: 0, px: 0, py: 0 };
    const current = { rx: 0, ry: 0, px: 0, py: 0 };
    let rafId: number | null = null;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const depths = [
      { z: -55, factor: -0.4, base: '' },
      { z: -35, factor: -0.25, base: '' },
      { z: 30, factor: 0.45, base: '' },
      { z: 72, factor: 0.75, base: 'translate(-50%, -50%) ' },
      { z: 52, factor: 0.6, base: '' },
      { z: 88, factor: 0.9, base: '' },
      { z: 96, factor: 1.05, base: '' },
      { z: 116, factor: 1.2, base: 'translateX(-50%) rotate(-5deg) ' },
    ];

    const animateStage = () => {
      current.rx = lerp(current.rx, target.rx, 0.1);
      current.ry = lerp(current.ry, target.ry, 0.1);
      current.px = lerp(current.px, target.px, 0.1);
      current.py = lerp(current.py, target.py, 0.1);

      if (stageTiltRef.current) {
        stageTiltRef.current.style.transform = `rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg)`;
      }

      depths.forEach((d, idx) => {
        const el = layerRefs.current[idx];
        if (!el) return;
        const tx = (current.px * d.factor).toFixed(2);
        const ty = (current.py * d.factor).toFixed(2);
        el.style.transform = `${d.base}translate3d(${tx}px, ${ty}px, ${d.z}px)`;
      });

      const settled =
        Math.abs(current.rx - target.rx) < 0.01 &&
        Math.abs(current.ry - target.ry) < 0.01 &&
        Math.abs(current.px - target.px) < 0.05 &&
        Math.abs(current.py - target.py) < 0.05;

      if (!settled) {
        rafId = requestAnimationFrame(animateStage);
      } else {
        rafId = null;
      }
    };

    const kick = () => {
      if (rafId === null) rafId = requestAnimationFrame(animateStage);
    };

    const sec = sectionRef.current;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !sec) return;
      const rect = sec.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.rx = -ny * 12;
      target.ry = nx * 14;
      target.px = nx * 28;
      target.py = ny * 22;
      kick();
    };

    const onLeave = () => {
      target.rx = 0;
      target.ry = 0;
      target.px = 0;
      target.py = 0;
      kick();
    };

    sec?.addEventListener('pointermove', onMove, { passive: true });
    sec?.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      ctx.revert();
      sec?.removeEventListener('pointermove', onMove);
      sec?.removeEventListener('pointerleave', onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleDishHop = (e: React.MouseEvent<HTMLDivElement>) => {
    const inner = e.currentTarget.firstElementChild;
    if (!inner) return;
    gsap.fromTo(
      inner,
      { scale: 0.88, rotate: -8 },
      { scale: 1, rotate: 0, duration: 0.65, ease: 'elastic.out(1.1, 0.45)', clearProps: 'transform' }
    );
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[92vh] overflow-hidden bg-[radial-gradient(circle_at_72%_38%,#ef4444_0%,#b91111_48%,#7f0909_100%)] pt-28 pb-20 text-white"
    >
      <div className="bg-dots-gold pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#facc15]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#fb923c]/25 blur-3xl"
      />

      <SteamCanvas />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              data-hero-badge
              className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#451a03] shadow-[0_3px_0_#b45309]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              KINI HADIR DI IKN • SEPAKU
            </span>
            <span
              data-hero-badge
              className="inline-flex items-center gap-1.5 rounded-full border border-[#fde68a]/40 bg-[#450a0a]/60 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#fde68a]"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isOpen ? 'bg-[#4ade80] animate-pulse' : 'bg-[#fca5a5]'
                }`}
              />
              {OUTLET_INFO.hoursLabel}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="flex flex-wrap gap-x-3 gap-y-1 text-white drop-shadow-[0_4px_0_rgba(69,10,10,0.72)]">
              {['Soto', 'Sedaap', 'Boyolali'].map((word) => (
                <span
                  key={word}
                  data-hero-word
                  className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-105 hover:text-[#fef08a] cursor-default"
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="relative mt-2.5 inline-block" data-hero-stamp>
              <span className="animate-cheerful-badge relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#fde047] via-[#facc15] to-[#fbbf24] px-4 py-1.5 text-[#7f0909] shadow-[0_6px_0_#b45309,0_14px_26px_rgba(69,10,10,0.35)]">
                <span
                  aria-hidden="true"
                  className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
                <span className="relative z-10">Ibu Widodo</span>
              </span>
              <Sparkles
                aria-hidden="true"
                className="animate-twinkle-star pointer-events-none absolute -right-4 -top-3 h-6 w-6 text-[#fef08a] drop-shadow-[0_2px_6px_rgba(250,204,21,0.8)]"
              />
              <Sparkles
                aria-hidden="true"
                style={{ animationDelay: '1.1s' }}
                className="animate-twinkle-star pointer-events-none absolute -left-3 -bottom-2 h-4 w-4 text-white drop-shadow-[0_2px_4px_rgba(255,255,255,0.7)]"
              />
            </span>
            <span
              data-hero-line
              className="block mt-3 text-2xl sm:text-3xl lg:text-4xl text-[#fef08a] font-semibold"
            >
              Kuah Bening Hangat,{' '}
              <span className="inline-block underline decoration-[#facc15] decoration-4 underline-offset-4">
                Rasa Nomor Satu!
              </span>
            </span>
          </h1>

          <p
            data-hero-copy
            className="max-w-xl text-base sm:text-lg leading-relaxed text-[#fff1f2]/92"
          >
            Soto Daging Sapi & Ayam Kampung khas Boyolali dengan racikan kaldu rempah bening yang segar,
            lengkap dengan <strong>Tengkleng</strong>, <strong>Sate Paru</strong>, <strong>Sate Otak</strong>,
            dan gorengan hangat di jalur utama <strong>Jl. Negara, Bukit Raya, Sepaku (IKN)</strong>.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <div
              data-hero-pill
              className="rounded-xl border border-[#facc15]/50 bg-[#5c0606]/70 px-3.5 py-2 text-xs font-bold text-[#fde047] transition-transform duration-300 hover:-translate-y-0.5"
            >
              🔥 Soto Mulai Rp 17.000
            </div>
            <div
              data-hero-pill
              className="rounded-xl border border-[#bef264]/50 bg-[#365314]/80 px-3.5 py-2 text-xs font-bold text-[#ecfccb] transition-transform duration-300 hover:-translate-y-0.5"
            >
              🧊 FREE Es Teh Manis (Tiap Jumat!)
            </div>
            <div
              data-hero-pill
              className="rounded-xl border border-white/25 bg-[#7f0909]/80 px-3.5 py-2 text-xs font-bold text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              🍱 Menerima Catering IKN
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              data-hero-cta
              href="#daftar-menu"
              className="btn-3d-gold inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-base font-bold"
            >
              <UtensilsCrossed className="h-5 w-5" />
              Lihat Menu & Pesan
            </a>
            <a
              data-hero-cta
              href="#lokasi"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#fde68a]/65 bg-[#5c0606]/60 px-5 py-3.5 font-display text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5c0606]/90 hover:border-[#facc15]"
            >
              <MapPin className="h-5 w-5 text-[#facc15]" />
              Rute Maps IKN
            </a>
          </div>
        </div>

        {/* Right 2.5D Multi-Layer Interactive Dish Stage */}
        <div className="lg:col-span-6 stage-3d flex items-center justify-center py-6 sm:py-10">
          <div
            ref={stageTiltRef}
            className="preserve-3d relative h-[360px] w-[340px] sm:h-[460px] sm:w-[460px] will-change-transform"
          >
            {/* Layer 0: Sunburst Ring */}
            <div
              ref={(el) => {
                layerRefs.current[0] = el;
              }}
              style={{ transform: 'translate3d(0,0,-55px)' }}
              className="pointer-events-none absolute inset-4 rounded-full border-4 border-dashed border-[#facc15]/60 animate-spin-slow"
            />
            <div
              ref={(el) => {
                layerRefs.current[1] = el;
              }}
              style={{ transform: 'translate3d(0,0,-35px)' }}
              className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,#fde047_0%,#f59e0b_48%,rgba(185,17,17,0)_74%)] opacity-90 shadow-[0_0_80px_rgba(250,204,21,0.45)]"
            />

            {/* Layer 2: Soto Ayam */}
            <div
              data-hero-dish
              onClick={handleDishHop}
              ref={(el) => {
                layerRefs.current[2] = el;
              }}
              style={{ transform: 'translate3d(0,0,30px)' }}
              className="absolute -left-2 top-2 sm:-left-6 sm:top-4 w-32 sm:w-44 cursor-pointer"
            >
              <div data-hero-dish-inner className="animate-float-reverse">
                <img
                  src="/images/dishes/soto-ayam.png"
                  alt="Soto Ayam Kampung Boyolali"
                  className="w-full rounded-full drop-shadow-[0_18px_24px_rgba(40,5,5,0.55)] ring-4 ring-[#fff8ec]/70"
                />
                <span className="mt-1 inline-block rounded-full bg-[#fff8ec] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7f0909] shadow-md">
                  Soto Ayam
                </span>
              </div>
            </div>

            {/* Layer 3: Centerpiece Soto Sapi */}
            <div
              data-hero-dish
              onClick={handleDishHop}
              ref={(el) => {
                layerRefs.current[3] = el;
              }}
              style={{ transform: 'translate(-50%, -50%) translate3d(0,0,72px)' }}
              className="absolute left-1/2 top-1/2 w-56 sm:w-72 cursor-pointer"
            >
              <div data-hero-dish-inner className="animate-float-slow">
                <img
                  src="/images/dishes/soto-sapi.png"
                  alt="Soto Sapi Spesial Boyolali Ibu Widodo"
                  className="w-full rounded-full drop-shadow-[0_28px_36px_rgba(40,5,5,0.65)] ring-4 ring-[#facc15]"
                />
              </div>
            </div>

            {/* Layer 4: Sate Paru */}
            <div
              data-hero-dish
              onClick={handleDishHop}
              ref={(el) => {
                layerRefs.current[4] = el;
              }}
              style={{ transform: 'translate3d(0,0,52px)' }}
              className="absolute -right-2 top-8 sm:-right-4 sm:top-10 w-24 sm:w-32 cursor-pointer"
            >
              <div data-hero-dish-inner className="animate-float-slow">
                <img
                  src="/images/dishes/sate-paru.png"
                  alt="Sate Paru Sapi"
                  className="w-full rounded-full drop-shadow-[0_16px_22px_rgba(40,5,5,0.55)] ring-3 ring-[#facc15]/80"
                />
              </div>
            </div>

            {/* Layer 5: Sate Telur Puyuh */}
            <div
              data-hero-dish
              onClick={handleDishHop}
              ref={(el) => {
                layerRefs.current[5] = el;
              }}
              style={{ transform: 'translate3d(0,0,88px)' }}
              className="absolute bottom-4 left-2 sm:bottom-6 sm:left-2 w-24 sm:w-30 cursor-pointer"
            >
              <div data-hero-dish-inner className="animate-float-reverse">
                <img
                  src="/images/dishes/sate-puyuh.png"
                  alt="Sate Telur Puyuh"
                  className="w-full rounded-full drop-shadow-[0_16px_20px_rgba(40,5,5,0.55)] ring-3 ring-[#bef264]"
                />
              </div>
            </div>

            {/* Layer 6: Gorengan */}
            <div
              data-hero-dish
              onClick={handleDishHop}
              ref={(el) => {
                layerRefs.current[6] = el;
              }}
              style={{ transform: 'translate3d(0,0,96px)' }}
              className="absolute bottom-2 right-2 sm:bottom-4 sm:right-2 w-24 sm:w-30 cursor-pointer"
            >
              <div data-hero-dish-inner className="animate-float-slow">
                <img
                  src="/images/dishes/gorengan.png"
                  alt="Gorengan Hangat"
                  className="w-full rounded-full drop-shadow-[0_16px_20px_rgba(40,5,5,0.55)] ring-3 ring-[#fdba74]"
                />
              </div>
            </div>

            {/* Layer 7: Pop-Out Price Badge */}
            <div
              data-hero-dish
              ref={(el) => {
                layerRefs.current[7] = el;
              }}
              style={{ transform: 'translateX(-50%) rotate(-5deg) translate3d(0,0,116px)' }}
              className="absolute left-1/2 -bottom-2"
            >
              <div
                data-hero-dish-inner
                className="rounded-2xl border-2 border-[#fff8ec] bg-gradient-to-r from-[#facc15] to-[#fb923c] px-4 py-2 text-center shadow-[0_8px_0_#7f0909,0_16px_28px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#451a03] uppercase tracking-wider">
                  <Flame className="h-3.5 w-3.5 text-[#b91111]" />
                  Rasa Nomor Satu
                </div>
                <div className="font-display text-lg font-bold text-[#7f0909]">
                  Soto Hangat Rp 17rb
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#unggulan"
        aria-label="Gulir ke menu unggulan"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#450a0a]/60 px-3.5 py-1.5 text-xs font-semibold text-[#fde68a] backdrop-blur-sm transition-colors hover:bg-[#450a0a]"
      >
        <span>Jelajahi Menu</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
