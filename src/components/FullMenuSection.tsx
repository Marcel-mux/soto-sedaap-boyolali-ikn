import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Coffee, Flame, Minus, Plus, Search, Soup, Utensils } from 'lucide-react';
import { FULL_MENU, MenuCategory, MenuItem, formatRupiah } from '../data/outlet';
import { Tilt25DCard } from './Tilt25DCard';

interface FullMenuSectionProps {
  quantities: Record<string, number>;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
}

type FilterTab = 'all' | MenuCategory;

const TABS: { id: FilterTab; label: string; color: string; icon: typeof Soup }[] = [
  { id: 'all', label: 'Semua Menu (26)', color: 'bg-[#7f0909] text-[#facc15]', icon: Utensils },
  { id: 'soto', label: 'Soto & Nasi', color: 'bg-[#dc2626] text-white', icon: Soup },
  { id: 'lauk', label: 'Tengkleng & Lauk', color: 'bg-[#ea580c] text-white', icon: Flame },
  { id: 'sate', label: 'Aneka Sate', color: 'bg-[#d97706] text-white', icon: Utensils },
  { id: 'minuman', label: 'Minuman Segar', color: 'bg-[#0d9488] text-white', icon: Coffee },
];

const ACCENT_MAP: Record<MenuItem['accentColor'], { badge: string; border: string; iconBg: string }> = {
  red: {
    badge: 'bg-[#fee2e2] text-[#b91111]',
    border: 'border-[#fecaca] hover:border-[#ef4444]',
    iconBg: 'from-[#fee2e2] to-[#fecaca] text-[#b91111]',
  },
  amber: {
    badge: 'bg-[#fef3c7] text-[#b45309]',
    border: 'border-[#fde68a] hover:border-[#f59e0b]',
    iconBg: 'from-[#fef3c7] to-[#fde68a] text-[#b45309]',
  },
  orange: {
    badge: 'bg-[#ffedd5] text-[#c2410c]',
    border: 'border-[#fed7aa] hover:border-[#ea580c]',
    iconBg: 'from-[#ffedd5] to-[#fed7aa] text-[#c2410c]',
  },
  lime: {
    badge: 'bg-[#ecfccb] text-[#4d7c0f]',
    border: 'border-[#d9f99d] hover:border-[#65a30d]',
    iconBg: 'from-[#ecfccb] to-[#d9f99d] text-[#4d7c0f]',
  },
  teal: {
    badge: 'bg-[#ccfbf1] text-[#0f766e]',
    border: 'border-[#99f6e4] hover:border-[#0d9488]',
    iconBg: 'from-[#ccfbf1] to-[#99f6e4] text-[#0f766e]',
  },
};

function CategoryEmoji({ item }: { item: MenuItem }) {
  if (item.id === 'tengkleng') return <span>🍖</span>;
  if (item.category === 'soto') return <span>🍲</span>;
  if (item.category === 'sate') return <span>🍢</span>;
  if (item.category === 'minuman') return <span>🧊</span>;
  return <span>🥟</span>;
}

export function FullMenuSection({ quantities, onAdd, onRemove }: FullMenuSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [poppingIds, setPoppingIds] = useState<Record<string, boolean>>({});
  const [plusTick, setPlusTick] = useState<Record<string, number>>({});
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasSwitchedTabRef = useRef(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_MENU.filter((item) => {
      const matchCat = activeTab === 'all' || item.category === activeTab;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeTab, query]);

  // Animate grid only on explicit tab change so search typing stays instantaneous
  useEffect(() => {
    if (!hasSwitchedTabRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('[data-menu-card]');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 16, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.36,
          stagger: 0.022,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab]);

  const triggerPop = (id: string) => {
    setPoppingIds((prev) => ({ ...prev, [id]: false }));
    requestAnimationFrame(() => {
      setPoppingIds((prev) => ({ ...prev, [id]: true }));
    });
  };

  const clearPop = (id: string) => {
    setPoppingIds((prev) => ({ ...prev, [id]: false }));
  };

  const handleAddItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(id);
    triggerPop(id);
    setPlusTick((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const handleRemoveItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(id);
    triggerPop(id);
  };

  return (
    <section id="daftar-menu" className="relative bg-[#fffdf7] py-20 sm:py-24 border-t-4 border-[#facc15]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-10 text-center max-w-3xl mx-auto space-y-3">
          <span
            data-reveal-text
            className="inline-flex items-center gap-1.5 rounded-full bg-[#fef08a] px-4 py-1 text-xs font-extrabold tracking-wider text-[#7f0909] uppercase shadow-[0_3px_0_#eab308]"
          >
            Daftar Menu & Harga Resmi Outlet
          </span>
          <h2 data-reveal-text className="font-display text-3xl font-bold text-[#3b1a13] sm:text-5xl">
            Pilih Soto, Sate & Minuman Favoritmu
          </h2>
          <p data-reveal-text className="text-sm sm:text-base text-[#785549]">
            Harga sesuai papan menu resmi Soto Sedaap Boyolali Ibu Widodo. Klik kartu atau tombol tambah untuk langsung menyusun pesanan WhatsApp.
          </p>
        </div>

        {/* Interactive Filter Tabs + Search */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    hasSwitchedTabRef.current = true;
                    setActiveTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 cursor-pointer ${
                    isActive
                      ? `${tab.color} shadow-[0_4px_0_rgba(59,26,19,0.28)] -translate-y-0.5 scale-[1.02]`
                      : 'border-2 border-[#f3e4d0] bg-white text-[#3b1a13] hover:border-[#facc15] hover:-translate-y-0.5'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#785549]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari soto, sate, es teh..."
              aria-label="Cari menu"
              className="w-full rounded-2xl border-2 border-[#f3e4d0] bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#3b1a13] placeholder:text-[#a8897d] transition-colors duration-200 focus:border-[#b91111] focus:outline-none"
            />
          </div>
        </div>

        {/* Menu Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#facc15] bg-[#fff8ec] p-12 text-center animate-pop-in">
            <p className="font-display text-xl font-bold text-[#7f0909]">
              Menu &ldquo;{query}&rdquo; tidak ditemukan
            </p>
            <button
              type="button"
              onClick={() => {
                hasSwitchedTabRef.current = true;
                setQuery('');
                setActiveTab('all');
              }}
              className="mt-3 rounded-xl bg-[#b91111] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            data-reveal-grid
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item) => {
              const accent = ACCENT_MAP[item.accentColor];
              const qty = quantities[item.id] ?? 0;
              const isPopping = Boolean(poppingIds[item.id]);
              const plusKey = plusTick[item.id] ?? 0;

              return (
                <div key={item.id} data-reveal-card data-menu-card className="h-full">
                  <Tilt25DCard
                    maxTilt={6}
                    glowColor="rgba(250, 204, 21, 0.24)"
                    onCardClick={() => {
                      onAdd(item.id);
                      triggerPop(item.id);
                      setPlusTick((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }));
                    }}
                    className={`group cursor-pointer rounded-3xl border-2 bg-white p-4 sm:p-5 card-25d ${accent.border} ${
                      qty > 0 ? 'ring-2 ring-[#facc15]/80' : ''
                    }`}
                  >
                    <div className="preserve-3d relative flex h-full items-center gap-4">
                      {plusKey > 0 && (
                        <span
                          key={`float-${plusKey}`}
                          className="animate-float-plus pointer-events-none absolute -top-2 right-2 z-20 rounded-full bg-[#facc15] px-2.5 py-0.5 font-display text-xs font-extrabold text-[#7f0909] shadow-md"
                        >
                          +1!
                        </span>
                      )}

                      {/* Dish Thumbnail or Colorful Emblem */}
                      <div
                        onAnimationEnd={() => clearPop(item.id)}
                        className={`depth-front shrink-0 ${isPopping ? 'animate-dish-pop' : ''}`}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="h-20 w-20 rounded-2xl object-cover shadow-[0_8px_16px_rgba(59,26,19,0.18)] ring-2 ring-[#facc15]/70 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.iconBg} text-3xl shadow-inner transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-3`}
                          >
                            <CategoryEmoji item={item} />
                          </div>
                        )}
                      </div>

                      {/* Details & Quantity */}
                      <div className="depth-mid flex min-w-0 flex-1 flex-col justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="font-display text-lg font-bold text-[#3b1a13] leading-snug">
                              {item.name}
                            </h3>
                            {item.badge && (
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${accent.badge}`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#785549]">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="font-mono-tech text-sm sm:text-base font-bold text-[#b91111]">
                            {formatRupiah(item.price)}
                          </span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={(e) => handleAddItem(item.id, e)}
                              className="inline-flex items-center gap-1 rounded-xl bg-[#fff8ec] border-2 border-[#facc15] px-3 py-1.5 text-xs font-extrabold text-[#7f0909] transition-all duration-200 hover:bg-[#facc15] hover:scale-105 active:scale-95 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Tambah
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#7f0909] p-1 text-white shadow-sm animate-pop-in">
                              <button
                                type="button"
                                aria-label={`Kurangi ${item.name}`}
                                onClick={(e) => handleRemoveItem(item.id, e)}
                                className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/15 transition-transform active:scale-90 hover:bg-white/25 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[1.25rem] text-center font-mono-tech text-xs font-bold">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Tambah ${item.name}`}
                                onClick={(e) => handleAddItem(item.id, e)}
                                className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#facc15] text-[#451a03] transition-transform active:scale-90 hover:bg-[#fde047] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Tilt25DCard>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
