import { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { FULL_MENU, SIGNATURE_SHOWCASE } from '../data/outlet';
import { Tilt25DCard } from './Tilt25DCard';

interface SignatureShowcase25DProps {
  quantities: Record<string, number>;
  onAdd: (id: string) => void;
}

export function SignatureShowcase25D({ quantities, onAdd }: SignatureShowcase25DProps) {
  const [poppingIds, setPoppingIds] = useState<Record<string, boolean>>({});
  const [plusOneTick, setPlusOneTick] = useState<Record<string, number>>({});

  const triggerDishPop = (id: string) => {
    setPoppingIds((prev) => ({ ...prev, [id]: false }));
    requestAnimationFrame(() => {
      setPoppingIds((prev) => ({ ...prev, [id]: true }));
    });
  };

  const clearDishPop = (id: string) => {
    setPoppingIds((prev) => ({ ...prev, [id]: false }));
  };

  const handleAddWithEffect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(id);
    triggerDishPop(id);
    setPlusOneTick((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <section id="unggulan" className="relative bg-[#fff8ec] py-20 sm:py-24">
      <div className="bg-dots-warm pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <span
              data-reveal-text
              className="inline-flex items-center gap-1.5 rounded-full bg-[#fee2e2] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#b91111] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Menu Foto Asli & Unggulan
            </span>
            <h2
              data-reveal-text
              className="font-display text-3xl font-bold tracking-tight text-[#3b1a13] sm:text-5xl"
            >
              Racikan Klasik yang Bikin{' '}
              <span className="inline-block rounded-xl bg-[#facc15] px-3 py-0.5 text-[#7f0909] shadow-[0_4px_0_#b45309]">
                Balik Lagi
              </span>
            </h2>
          </div>
          <p data-reveal-text className="max-w-md text-sm sm:text-base text-[#785549]">
            Arahkan kursor atau klik tiap kartu untuk efek 2.5D. Tekan{' '}
            <strong className="text-[#b91111]">+ Tambah</strong> untuk langsung menyusun pesanan WhatsApp.
          </p>
        </div>

        <div
          data-reveal-grid
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {SIGNATURE_SHOWCASE.map((item) => {
            const menuEntry = FULL_MENU.find((m) => m.id === item.id);
            const qty = quantities[item.id] ?? 0;
            const isPopping = Boolean(poppingIds[item.id]);
            const plusKey = plusOneTick[item.id] ?? 0;

            return (
              <div key={item.id} data-reveal-card className="h-full">
                <Tilt25DCard
                  maxTilt={10}
                  onCardClick={() => triggerDishPop(item.id)}
                  className={`group cursor-pointer rounded-3xl bg-gradient-to-br ${item.bgGradient} p-5 text-white card-25d-strong border-2 border-white/20`}
                >
                  <div className="preserve-3d flex h-full flex-col justify-between gap-4">
                    {/* Top Badge + Price */}
                    <div className="depth-mid flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide shadow-sm transition-transform duration-300 group-hover:scale-105 ${item.pillColor}`}
                      >
                        {item.badge}
                      </span>
                      <span className="font-mono-tech rounded-full bg-black/30 px-2.5 py-1 text-xs font-semibold text-[#fde68a]">
                        {item.priceRange}
                      </span>
                    </div>

                    {/* Pop-out 2.5D Circular Dish Image */}
                    <div className="depth-pop relative mx-auto my-2 flex h-44 w-44 items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-2 rounded-full border-2 border-dashed border-[#facc15]/55 transition-transform duration-700 ease-out group-hover:rotate-45"
                      />
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        onAnimationEnd={() => clearDishPop(item.id)}
                        className={`h-40 w-40 rounded-full object-cover drop-shadow-[0_20px_24px_rgba(0,0,0,0.5)] ring-4 ring-[#fff8ec]/85 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-rotate-3 ${
                          isPopping ? 'animate-dish-pop' : ''
                        }`}
                      />
                      {plusKey > 0 && (
                        <span
                          key={`plus-${plusKey}`}
                          className="animate-float-plus pointer-events-none absolute -top-1 right-2 rounded-full bg-[#facc15] px-2.5 py-0.5 font-display text-xs font-extrabold text-[#7f0909] shadow-md"
                        >
                          +1 🍲
                        </span>
                      )}
                    </div>

                    {/* Title & Copy */}
                    <div className="depth-front space-y-1.5">
                      <h3 className="font-display text-2xl font-bold leading-tight text-white transition-transform duration-300 group-hover:translate-x-0.5">
                        {item.title}
                      </h3>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#fde047]">
                        {item.subtitle}
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-white/88">
                        {item.description}
                      </p>
                    </div>

                    {/* Action */}
                    <div className="depth-front pt-1">
                      {menuEntry && (
                        <button
                          type="button"
                          onClick={(e) => handleAddWithEffect(menuEntry.id, e)}
                          className="btn-3d-gold flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold cursor-pointer"
                        >
                          <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                          <span>{qty > 0 ? `Tambah Lagi (${qty})` : 'Tambah ke Pesanan'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </Tilt25DCard>
              </div>
            );
          })}

          {/* 8th Bonus Card: Tengkleng & Menu Lengkap CTA */}
          <div data-reveal-card className="h-full">
            <Tilt25DCard
              maxTilt={8}
              onCardClick={() => triggerDishPop('tengkleng-cta')}
              className="group cursor-pointer rounded-3xl bg-gradient-to-br from-[#facc15] via-[#fbbf24] to-[#f59e0b] p-5 text-[#3b1a13] card-25d-strong border-2 border-[#7f0909]/20"
            >
              <div className="preserve-3d flex h-full flex-col justify-between gap-4">
                <div className="depth-mid flex items-center justify-between">
                  <span className="rounded-full bg-[#7f0909] px-3 py-1 text-[11px] font-extrabold text-[#facc15] uppercase">
                    Menu Spesial
                  </span>
                  <span className="font-mono-tech rounded-full bg-[#7f0909]/15 px-2.5 py-1 text-xs font-bold text-[#7f0909]">
                    Rp 50.000
                  </span>
                </div>

                <div className="depth-pop relative mx-auto my-2 flex h-44 w-44 items-center justify-center">
                  <div
                    onAnimationEnd={() => clearDishPop('tengkleng-cta')}
                    className={`flex h-40 w-40 flex-col items-center justify-center rounded-full border-4 border-dashed border-[#7f0909]/50 bg-[#fff8ec] p-4 text-center shadow-[0_18px_28px_rgba(127,9,9,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-3 ${
                      poppingIds['tengkleng-cta'] ? 'animate-dish-pop' : ''
                    }`}
                  >
                    <span className="text-4xl">🍖</span>
                    <span className="mt-1 font-display text-lg font-bold text-[#7f0909]">
                      Tengkleng
                    </span>
                    <span className="text-[11px] font-semibold text-[#785549]">
                      Khas Boyolali
                    </span>
                  </div>
                </div>

                <div className="depth-front space-y-1.5">
                  <h3 className="font-display text-2xl font-bold text-[#7f0909]">
                    Tengkleng & 19 Menu Lain
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#451a03]/90">
                    Masih ada Tengkleng spesial, Sosis Solo, Tahu Bakso, Sate Cingur, Sate Ati Ampela, Sate Ayam, dan aneka minuman segar!
                  </p>
                </div>

                <div className="depth-front pt-1">
                  <a
                    href="#daftar-menu"
                    onClick={(e) => e.stopPropagation()}
                    className="btn-3d-red flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
                  >
                    Buka Daftar Lengkap ↓
                  </a>
                </div>
              </div>
            </Tilt25DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
