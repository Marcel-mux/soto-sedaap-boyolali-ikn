import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Instagram, MapPin, Music2, Navigation, Phone } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { useIknOpenStatus } from './Navbar';
import { Tilt25DCard } from './Tilt25DCard';

export function LocationAndHours() {
  const { isOpen, timeLabel } = useIknOpenStatus();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OUTLET_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="lokasi" className="relative bg-[#fff8ec] py-20 sm:py-24 border-t-4 border-[#facc15]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 max-w-2xl space-y-3">
          <span
            data-reveal-text
            className="inline-flex items-center gap-1.5 rounded-full bg-[#fee2e2] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#b91111] uppercase"
          >
            <MapPin className="h-3.5 w-3.5" />
            Lokasi Outlet IKN • Sepaku
          </span>
          <h2 data-reveal-text className="font-display text-3xl font-bold text-[#3b1a13] sm:text-5xl">
            Mampir Hangatkan Perut di{' '}
            <span className="text-[#b91111]">Bukit Raya, Sepaku</span>
          </h2>
          <p data-reveal-text className="text-sm sm:text-base text-[#785549]">
            Berada di jalur strategis Jl. Negara, akses mudah untuk pekerja kawasan inti IKN, warga Sepaku, dan pengunjung luar kota.
          </p>
        </div>

        <div data-reveal-grid className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Info Column */}
          <div data-reveal-card className="lg:col-span-5 flex flex-col gap-5">
            <Tilt25DCard
              maxTilt={6}
              className="rounded-3xl border-2 border-[#fde68a] bg-white p-6 card-25d"
            >
              <div className="preserve-3d space-y-5">
                {/* Status & Hours */}
                <div className="depth-mid flex items-center justify-between gap-3 rounded-2xl bg-[#fff8ec] p-4 border border-[#fde68a]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b91111] text-[#facc15]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#785549]">
                        Jam Operasional
                      </div>
                      <div className="font-display text-base font-bold text-[#3b1a13]">
                        {OUTLET_INFO.hoursLabel}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                        isOpen
                          ? 'bg-[#dcfce7] text-[#15803d]'
                          : 'bg-[#fee2e2] text-[#b91111]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isOpen ? 'bg-[#22c55e] animate-pulse' : 'bg-[#ef4444]'
                        }`}
                      />
                      {isOpen ? 'BUKA' : 'TUTUP'}
                    </span>
                    <div className="mt-1 font-mono-tech text-[11px] text-[#785549]">{timeLabel}</div>
                  </div>
                </div>

                {/* Address */}
                <div className="depth-front space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#b91111]">
                      Alamat Lengkap & Plus Code
                    </span>
                    <span className="font-mono-tech rounded-lg bg-[#fef08a] px-2 py-0.5 text-[11px] font-bold text-[#7f0909]">
                      {OUTLET_INFO.plusCode}
                    </span>
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-[#3b1a13]">
                    {OUTLET_INFO.address}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <a
                      href={OUTLET_INFO.mapsSearchUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-3d-red inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold"
                    >
                      <Navigation className="h-4 w-4" />
                      Buka Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#f3e4d0] bg-[#fff8ec] px-3.5 py-2.5 text-xs font-bold text-[#3b1a13] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#facc15] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#16a34a]" />
                          Alamat Tersalin!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#b91111]" />
                          Salin Alamat
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Contact, IG & TikTok */}
                <div className="depth-mid grid grid-cols-1 gap-2.5 border-t border-[#f3e4d0] pt-4">
                  <a
                    href={`https://wa.me/${OUTLET_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-2xl bg-[#ecfccb] p-3 text-xs font-bold text-[#365314] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d9f99d]"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase opacity-75">WhatsApp Outlet</div>
                      <div className="truncate font-mono-tech">{OUTLET_INFO.whatsappDisplay}</div>
                    </div>
                  </a>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={OUTLET_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 rounded-2xl bg-[#fce7f3] p-3 text-xs font-bold text-[#9d174d] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fbcfe8]"
                    >
                      <Instagram className="h-4 w-4 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase opacity-75">Instagram</div>
                        <div className="truncate">{OUTLET_INFO.instagramHandle}</div>
                      </div>
                    </a>
                    <a
                      href={OUTLET_INFO.tiktokUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 rounded-2xl bg-[#eef2ff] p-3 text-xs font-bold text-[#312e81] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e0e7ff]"
                    >
                      <Music2 className="h-4 w-4 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase opacity-75">TikTok</div>
                        <div className="truncate">{OUTLET_INFO.tiktokHandle}</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </Tilt25DCard>
          </div>

          {/* Map Frame Column */}
          <div data-reveal-card className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-[2rem] border-4 border-[#facc15] bg-white p-2 card-25d-strong transition-transform duration-500 hover:scale-[1.006]">
              <iframe
                title="Peta Lokasi Soto Sedaap Boyolali Ibu Widodo Sepaku IKN"
                src={OUTLET_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[320px] rounded-[1.4rem] border-0"
                allowFullScreen
              />
              <div className="pointer-events-none absolute bottom-5 left-5 rounded-xl bg-[#7f0909]/92 px-3.5 py-2 text-xs font-bold text-[#fde047] shadow-lg backdrop-blur-sm">
                📍 Jl. Negara, Bukit Raya • Sepaku (IKN)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
