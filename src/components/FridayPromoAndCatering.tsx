import { useEffect, useState } from 'react';
import { CalendarHeart, Gift, MessageCircle, PartyPopper, ReceiptText, Users, X } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { Tilt25DCard } from './Tilt25DCard';

export function FridayPromoAndCatering() {
  const [showBoardModal, setShowBoardModal] = useState(false);

  useEffect(() => {
    if (!showBoardModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBoardModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showBoardModal]);

  const cateringWaUrl = `https://wa.me/${OUTLET_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Soto Sedaap Boyolali Ibu Widodo (IKN Sepaku), saya ingin konsultasi/pesan Catering untuk acara di area IKN.'
  )}`;

  return (
    <section
      id="promo-catering"
      className="relative overflow-hidden bg-gradient-to-b from-[#fff8ec] via-[#fef2f2] to-[#fff8ec] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div data-reveal-grid className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Card 1: FREE Es Teh Manis Setiap Hari Jumat */}
          <div data-reveal-card className="lg:col-span-6">
            <Tilt25DCard
              maxTilt={8}
              glowColor="rgba(255, 255, 255, 0.35)"
              className="group rounded-[2rem] border-4 border-[#65a30d] bg-gradient-to-br from-[#facc15] via-[#fde047] to-[#bef264] p-7 sm:p-9 text-[#3b1a13] card-25d-strong"
            >
              <div className="preserve-3d flex h-full flex-col justify-between gap-6">
                <div className="depth-mid flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#365314] px-3.5 py-1 text-xs font-extrabold text-[#ecfccb] uppercase tracking-wider">
                    <CalendarHeart className="h-4 w-4" />
                    Promo Spesial Jumat
                  </span>
                  <span className="rounded-full bg-white/80 px-3 py-1 font-mono-tech text-xs font-bold text-[#365314]">
                    Rp 0 / Gratis
                  </span>
                </div>

                <div className="depth-front space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-[#b91111] px-4 py-1.5 font-display text-sm font-bold text-[#facc15] shadow-[0_4px_0_#7f0909] -rotate-1 transition-transform duration-300 group-hover:rotate-0">
                    <Gift className="h-4 w-4" />
                    FREE
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl font-bold leading-none text-[#7f0909]">
                    Es Teh Manis
                    <span className="block mt-2 text-2xl sm:text-3xl text-[#365314]">
                      Setiap Hari Jumat!
                    </span>
                  </h2>
                  <p className="max-w-md text-sm sm:text-base font-medium leading-relaxed text-[#3b1a13]/90">
                    Makan siang hari Jumat di Outlet Soto Sedaap Boyolali Ibu Widodo (Sepaku IKN) langsung dapat{' '}
                    <strong>Es Teh Manis Gratis</strong>. Ajak rekan kerja & keluarga!
                  </p>
                </div>

                <div className="depth-pop flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/75 p-4 backdrop-blur-sm border border-white transition-transform duration-300 group-hover:scale-[1.01]">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl transition-transform duration-500 group-hover:rotate-12">🧋</span>
                    <div className="text-xs leading-snug text-[#3b1a13]">
                      <div className="font-extrabold">Berlaku Setiap Jumat</div>
                      <div className="text-[#785549]">Khusus makan di tempat (selama persediaan ada)</div>
                    </div>
                  </div>
                  <a
                    href="#lokasi"
                    className="btn-3d-red rounded-xl px-4 py-2 text-xs font-extrabold"
                  >
                    Cek Lokasi Outlet
                  </a>
                </div>
              </div>
            </Tilt25DCard>
          </div>

          {/* Card 2: Menerima Catering IKN */}
          <div data-reveal-card className="lg:col-span-6">
            <Tilt25DCard
              maxTilt={8}
              glowColor="rgba(250, 204, 21, 0.28)"
              className="group rounded-[2rem] border-4 border-[#facc15] bg-gradient-to-br from-[#b91111] via-[#991b1b] to-[#7f0909] p-7 sm:p-9 text-white card-25d-strong"
            >
              <div className="preserve-3d flex h-full flex-col justify-between gap-6">
                <div className="depth-mid flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3.5 py-1 text-xs font-extrabold text-[#451a03] uppercase tracking-wider">
                    <PartyPopper className="h-4 w-4" />
                    Menerima Catering
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#fde68a]">
                    <Users className="h-3.5 w-3.5" />
                    Rombongan & Kantor
                  </span>
                </div>

                <div className="depth-front space-y-3">
                  <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-white">
                    Butuh Konsumsi Acara di{' '}
                    <span className="text-[#facc15]">IKN & Sepaku?</span>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-white/90">
                    Kami siap melayani pesanan skala kecil hingga besar untuk rapat kantor, proyek pembangunan IKN, pengajian, ulang tahun, dan acara keluarga.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs font-bold text-[#fde68a]">
                    <div className="rounded-xl bg-black/20 px-3 py-2 transition-colors duration-300 hover:bg-black/30">
                      🍲 Paket Soto Box / Prasmanan
                    </div>
                    <div className="rounded-xl bg-black/20 px-3 py-2 transition-colors duration-300 hover:bg-black/30">
                      🍖 Paket Tengkleng & Sate
                    </div>
                    <div className="rounded-xl bg-black/20 px-3 py-2 transition-colors duration-300 hover:bg-black/30">
                      🥟 Snack Sosis Solo & Tahu Bakso
                    </div>
                    <div className="rounded-xl bg-black/20 px-3 py-2 transition-colors duration-300 hover:bg-black/30">
                      ⏱️ Siap Antar Area Sepaku
                    </div>
                  </div>
                </div>

                <div className="depth-pop flex flex-wrap items-center gap-3">
                  <a
                    href={cateringWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d-gold inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Booking Catering via WA
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowBoardModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-white/35 bg-white/10 px-4 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 cursor-pointer"
                  >
                    <ReceiptText className="h-4 w-4 text-[#facc15]" />
                    Lihat Foto Papan Menu Asli
                  </button>
                </div>
              </div>
            </Tilt25DCard>
          </div>
        </div>
      </div>

      {/* Modal Foto Papan Menu Asli */}
      {showBoardModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto Papan Menu Asli"
          onClick={() => setShowBoardModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-3xl border-4 border-[#facc15] bg-[#7f0909] p-3 shadow-2xl animate-pop-in"
          >
            <button
              type="button"
              onClick={() => setShowBoardModal(false)}
              aria-label="Tutup foto menu"
              className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#facc15] text-[#7f0909] shadow-lg transition-transform duration-200 hover:scale-110 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/images/menu-board.jpg"
              alt="Daftar Menu Asli Soto Sedaap Boyolali Ibu Widodo"
              className="w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
