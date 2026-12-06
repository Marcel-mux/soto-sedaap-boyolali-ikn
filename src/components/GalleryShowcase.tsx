import { useEffect, useState } from 'react';
import { Award, Camera, ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/outlet';
import { Tilt25DCard } from './Tilt25DCard';

export function GalleryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = GALLERY_PHOTOS[activeIndex];
  const beltHalf = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];
  const beltItems = [...beltHalf, ...beltHalf];

  // Auto-cycle spotlight every 4.5s unless paused or lightbox is open
  useEffect(() => {
    if (isPaused || lightboxOpen) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, lightboxOpen]);

  // Escape & arrow keys for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const handleSelectPhoto = (id: string) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === id);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  const handleStep = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  };

  return (
    <section
      id="galeri"
      className="relative overflow-hidden bg-gradient-to-b from-[#fff8ec] via-[#fff2d6] to-[#fff8ec] py-20 sm:py-24 border-t-4 border-[#facc15]/50"
    >
      <div className="bg-dots-warm pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <span
              data-reveal-text
              className="inline-flex items-center gap-1.5 rounded-full bg-[#fee2e2] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#b91111] uppercase"
            >
              <Camera className="h-3.5 w-3.5" />
              Galeri Outlet IKN • Sepaku
            </span>
            <h2
              data-reveal-text
              className="font-display text-3xl font-bold tracking-tight text-[#3b1a13] sm:text-5xl"
            >
              Suasana Ramai &{' '}
              <span className="inline-block rounded-xl bg-[#facc15] px-3 py-0.5 text-[#7f0909] shadow-[0_4px_0_#b45309]">
                Momen Spesial
              </span>
            </h2>
          </div>

          <div data-reveal-text className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#f3e4d0] bg-white px-3.5 py-2 text-xs font-bold text-[#3b1a13] transition hover:border-[#facc15] cursor-pointer"
            >
              {isPaused ? <Play className="h-3.5 w-3.5 text-[#16a34a]" /> : <Pause className="h-3.5 w-3.5 text-[#b91111]" />}
              <span>{isPaused ? 'Lanjut Otomatis' : 'Jeda Galeri'}</span>
            </button>
            <button
              type="button"
              aria-label="Foto sebelumnya"
              onClick={() => handleStep(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#f3e4d0] bg-white text-[#3b1a13] transition hover:border-[#facc15] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Foto berikutnya"
              onClick={() => handleStep(1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#f3e4d0] bg-white text-[#3b1a13] transition hover:border-[#facc15] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Rising Spotlight Card (Bergantian Naik ke Atas) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mx-auto max-w-5xl"
        >
          <Tilt25DCard
            maxTilt={5}
            glowColor="rgba(250, 204, 21, 0.28)"
            onCardClick={() => setLightboxOpen(true)}
            className="cursor-pointer rounded-[2rem] border-4 border-[#facc15] bg-gradient-to-br from-[#991b1b] via-[#7f0909] to-[#450a0a] p-4 sm:p-6 text-white card-25d-strong"
          >
            <div
              key={activePhoto.id}
              className="animate-gallery-rise preserve-3d grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
            >
              {/* Spotlight Image with blurred ambient fill so portrait & landscape never crop heads */}
              <div className="depth-front lg:col-span-7 relative h-72 sm:h-96 overflow-hidden rounded-2xl border-2 border-[#facc15]/60 bg-[#2c0505]">
                <img
                  src={activePhoto.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
                />
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="relative z-10 h-full w-full object-contain"
                />

                <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                  {activePhoto.featured ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#fde047] to-[#f59e0b] px-3 py-1 text-[11px] font-extrabold text-[#451a03] shadow-md">
                      <Award className="h-3.5 w-3.5" />
                      {activePhoto.tag}
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#facc15] px-3 py-1 text-[11px] font-extrabold text-[#7f0909] shadow-md">
                      {activePhoto.tag}
                    </span>
                  )}
                </div>

                <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <Expand className="h-3 w-3 text-[#facc15]" />
                  Perbesar
                </span>
              </div>

              {/* Spotlight Story & Quick Selector */}
              <div className="depth-mid lg:col-span-5 flex flex-col justify-between gap-4 px-1 sm:px-2">
                <div className="space-y-3">
                  <div className="font-mono-tech text-xs font-bold text-[#fde047]">
                    DOKUMENTASI #{String(activePhoto.number).padStart(2, '0')} • {activeIndex + 1} / {GALLERY_PHOTOS.length}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#fff1f2]/90">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="space-y-2 border-t border-white/15 pt-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#fde68a]/80">
                    Pilih Foto di Sabuk Bawah:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {GALLERY_PHOTOS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(idx);
                        }}
                        className={`rounded-xl px-2.5 py-1 font-mono-tech text-xs font-bold transition-all cursor-pointer ${
                          idx === activeIndex
                            ? 'bg-[#facc15] text-[#7f0909] scale-105 shadow-md'
                            : 'bg-white/10 text-white/80 hover:bg-white/20'
                        }`}
                      >
                        #{p.number} {p.featured ? '★' : ''}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Tilt25DCard>
        </div>
      </div>

      {/* Moving Conveyor Belt Feeding Upward */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative z-10 mt-10 border-y-4 border-[#7f0909] bg-[#991b1b] py-7 shadow-[0_12px_30px_rgba(127,9,9,0.22)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-28 bg-gradient-to-r from-[#7f0909] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-28 bg-gradient-to-l from-[#7f0909] to-transparent"
        />

        <div
          style={{ animationPlayState: isPaused ? 'paused' : undefined }}
          className="flex w-max animate-marquee-gallery items-end gap-5 sm:gap-6 px-4 will-change-transform"
        >
          {beltItems.map((photo, idx) => {
            const isActive = photo.id === activePhoto.id;

            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => handleSelectPhoto(photo.id)}
                className={`group relative flex w-52 sm:w-64 shrink-0 flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  isActive
                    ? '-translate-y-4 scale-105 border-[#facc15] ring-4 ring-[#facc15]/60 shadow-[0_18px_32px_rgba(0,0,0,0.45)]'
                    : 'border-white/70 opacity-90 shadow-[0_6px_0_#5c0606] hover:-translate-y-3 hover:opacity-100 hover:border-[#facc15]'
                }`}
              >
                <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#2c0505]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${photo.objectPosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-108`}
                  />
                  {photo.featured && (
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-[#7f0909] shadow">
                      <Award className="h-3 w-3" />
                      Kepala Otorita IKN
                    </span>
                  )}
                  <span className="absolute bottom-2 right-2 rounded-lg bg-black/65 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#fde047]">
                    #{photo.number}
                  </span>
                </div>
                <div className="p-3">
                  <div className="truncate font-display text-sm font-bold text-[#3b1a13]">
                    {photo.title}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] font-semibold text-[#b91111]">
                    {isActive ? '▲ Sedang Ditampilkan' : 'Klik untuk naikkan ke atas'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl border-4 border-[#facc15] bg-[#450a0a] p-4 shadow-2xl animate-pop-in"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Tutup galeri"
              className="absolute -right-3 -top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#facc15] text-[#7f0909] shadow-lg transition-transform hover:scale-110 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative overflow-hidden rounded-2xl bg-black/60">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-full object-contain mx-auto"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-white">
              <div>
                <div className="font-display text-lg font-bold text-[#facc15]">
                  {activePhoto.title}
                </div>
                <p className="text-xs sm:text-sm text-white/85">{activePhoto.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="rounded-xl bg-white/15 p-2 hover:bg-white/25 cursor-pointer"
                  aria-label="Sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="rounded-xl bg-[#facc15] p-2 text-[#7f0909] hover:bg-[#fde047] cursor-pointer"
                  aria-label="Berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
