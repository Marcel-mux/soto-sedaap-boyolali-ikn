import { useRef, useState } from 'react';
import { ArrowDown, Flame, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { SteamCanvas } from './SteamCanvas';
import { useIknOpenStatus } from './Navbar';

export function Hero25D() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const { isOpen } = useIknOpenStatus();

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 12,
      ry: nx * 14,
      px: nx * 28,
      py: ny * 22,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <section
      id="top"
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative min-h-[92vh] overflow-hidden bg-[radial-gradient(circle_at_72%_38%,#ef4444_0%,#b91111_48%,#7f0909_100%)] pt-28 pb-20 text-white"
    >
      {/* Colorful Dotted Pattern + Golden Radial Aura */}
      <div className="bg-dots-gold pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#facc15]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#fb923c]/25 blur-3xl"
      />

      {/* Rising Broth Steam + Spice Sparkles Canvas */}
      <SteamCanvas />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#451a03] shadow-[0_3px_0_#b45309]">
              <Sparkles className="h-3.5 w-3.5" />
              KINI HADIR DI IKN • SEPAKU
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fde68a]/40 bg-[#450a0a]/60 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#fde68a]">
              <span
                className={`h-2 w-2 rounded-full ${
                  isOpen ? 'bg-[#4ade80] animate-pulse' : 'bg-[#fca5a5]'
                }`}
              />
              {OUTLET_INFO.hoursLabel}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.03] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-white drop-shadow-[0_4px_0_rgba(69,10,10,0.7)]">
              Soto Sedaap Boyolali
            </span>
            <span className="mt-1 inline-block rounded-2xl bg-[#facc15] px-4 py-1 text-[#7f0909] shadow-[0_6px_0_#b45309] -rotate-1">
              Ibu Widodo
            </span>{' '}
            <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl text-[#fef08a] font-semibold">
              Kuah Bening Hangat, Rasa Nomor Satu!
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#fff1f2]/92">
            Soto Daging Sapi & Ayam Kampung khas Boyolali dengan racikan kaldu rempah bening yang segar,
            lengkap dengan <strong>Tengkleng</strong>, <strong>Sate Paru</strong>, <strong>Sate Otak</strong>,
            dan gorengan hangat di jalur utama <strong>Jl. Negara, Bukit Raya, Sepaku (IKN)</strong>.
          </p>

          {/* Colorful Highlights Bar */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="rounded-xl border border-[#facc15]/50 bg-[#5c0606]/70 px-3.5 py-2 text-xs font-bold text-[#fde047]">
              🔥 Soto Mulai Rp 17.000
            </div>
            <div className="rounded-xl border border-[#bef264]/50 bg-[#365314]/80 px-3.5 py-2 text-xs font-bold text-[#ecfccb]">
              🧊 FREE Es Teh Manis (Tiap Jumat!)
            </div>
            <div className="rounded-xl border border-white/25 bg-[#7f0909]/80 px-3.5 py-2 text-xs font-bold text-white">
              🍱 Menerima Catering IKN
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#daftar-menu"
              className="btn-3d-gold inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-base font-bold"
            >
              <UtensilsCrossed className="h-5 w-5" />
              Lihat Menu & Pesan
            </a>
            <a
              href="#lokasi"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#fde68a]/65 bg-[#5c0606]/60 px-5 py-3.5 font-display text-base font-bold text-white backdrop-blur-sm transition hover:bg-[#5c0606]/90 hover:border-[#facc15]"
            >
              <MapPin className="h-5 w-5 text-[#facc15]" />
              Rute Maps IKN
            </a>
          </div>
        </div>

        {/* Right 2.5D Multi-Layer Interactive Dish Stage */}
        <div className="lg:col-span-6 stage-3d flex items-center justify-center py-6 sm:py-10">
          <div
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="preserve-3d relative h-[360px] w-[340px] sm:h-[460px] sm:w-[460px]"
          >
            {/* Layer -1: Rotating Golden Sunburst Ring (inspired by poster sun motif) */}
            <div
              style={{
                transform: `translateZ(-55px) translate(${tilt.px * -0.4}px, ${tilt.py * -0.4}px)`,
              }}
              className="pointer-events-none absolute inset-4 rounded-full border-4 border-dashed border-[#facc15]/60 animate-spin-slow"
            />
            <div
              style={{
                transform: `translateZ(-35px) translate(${tilt.px * -0.25}px, ${tilt.py * -0.25}px)`,
              }}
              className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,#fde047_0%,#f59e0b_48%,rgba(185,17,17,0)_74%)] opacity-90 shadow-[0_0_80px_rgba(250,204,21,0.45)]"
            />

            {/* Layer 1: Secondary Floating Bowl - Soto Ayam Kampung (Top Left) */}
            <div
              style={{
                transform: `translateZ(30px) translate(${tilt.px * 0.45}px, ${tilt.py * 0.45}px)`,
              }}
              className="absolute -left-2 top-2 sm:-left-6 sm:top-4 w-32 sm:w-44 animate-float-reverse"
            >
              <img
                src="/images/dishes/soto-ayam.png"
                alt="Soto Ayam Kampung Boyolali"
                className="w-full rounded-full drop-shadow-[0_18px_24px_rgba(40,5,5,0.55)] ring-4 ring-[#fff8ec]/70"
              />
              <span className="mt-1 inline-block rounded-full bg-[#fff8ec] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7f0909] shadow-md">
                Soto Ayam
              </span>
            </div>

            {/* Layer 2: Centerpiece Hero Bowl - Soto Sapi */}
            <div
              style={{
                transform: `translateZ(72px) translate(${tilt.px * 0.75}px, ${tilt.py * 0.75}px)`,
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-72 animate-float-slow"
            >
              <img
                src="/images/dishes/soto-sapi.png"
                alt="Soto Sapi Spesial Boyolali Ibu Widodo"
                className="w-full rounded-full drop-shadow-[0_28px_36px_rgba(40,5,5,0.65)] ring-4 ring-[#facc15]"
              />
            </div>

            {/* Layer 3: Sate Paru Floating (Top Right) */}
            <div
              style={{
                transform: `translateZ(52px) translate(${tilt.px * 0.6}px, ${tilt.py * 0.6}px)`,
              }}
              className="absolute -right-2 top-8 sm:-right-4 sm:top-10 w-24 sm:w-32 animate-float-slow"
            >
              <img
                src="/images/dishes/sate-paru.png"
                alt="Sate Paru Sapi"
                className="w-full rounded-full drop-shadow-[0_16px_22px_rgba(40,5,5,0.55)] ring-3 ring-[#facc15]/80"
              />
            </div>

            {/* Layer 4: Sate Telur Puyuh & Gorengan Floating (Bottom Corners) */}
            <div
              style={{
                transform: `translateZ(88px) translate(${tilt.px * 0.9}px, ${tilt.py * 0.9}px)`,
              }}
              className="absolute bottom-4 left-2 sm:bottom-6 sm:left-2 w-24 sm:w-30 animate-float-reverse"
            >
              <img
                src="/images/dishes/sate-puyuh.png"
                alt="Sate Telur Puyuh"
                className="w-full rounded-full drop-shadow-[0_16px_20px_rgba(40,5,5,0.55)] ring-3 ring-[#bef264]"
              />
            </div>

            <div
              style={{
                transform: `translateZ(96px) translate(${tilt.px * 1.05}px, ${tilt.py * 1.05}px)`,
              }}
              className="absolute bottom-2 right-2 sm:bottom-4 sm:right-2 w-24 sm:w-30 animate-float-slow"
            >
              <img
                src="/images/dishes/gorengan.png"
                alt="Gorengan Hangat"
                className="w-full rounded-full drop-shadow-[0_16px_20px_rgba(40,5,5,0.55)] ring-3 ring-[#fdba74]"
              />
            </div>

            {/* Layer 5: Pop-Out Floating Price Badge */}
            <div
              style={{
                transform: `translateZ(116px) translate(${tilt.px * 1.2}px, ${tilt.py * 1.2}px) rotate(-5deg)`,
              }}
              className="absolute left-1/2 -bottom-2 -translate-x-1/2 rounded-2xl border-2 border-[#fff8ec] bg-gradient-to-r from-[#facc15] to-[#fb923c] px-4 py-2 text-center shadow-[0_8px_0_#7f0909,0_16px_28px_rgba(0,0,0,0.35)]"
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

      {/* Scroll indicator */}
      <a
        href="#unggulan"
        aria-label="Gulir ke menu unggulan"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#450a0a]/60 px-3.5 py-1.5 text-xs font-semibold text-[#fde68a] backdrop-blur-sm hover:bg-[#450a0a]"
      >
        <span>Jelajahi Menu</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
