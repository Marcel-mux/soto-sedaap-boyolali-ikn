import { Instagram, MapPin, MessageCircle, Music2 } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { BrandLogoBadge } from './BrandLogoBadge';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#7f0909] pt-14 pb-24 text-white">
      <div className="bg-dots-gold pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#facc15]/25 pb-10 md:flex-row md:items-center">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <BrandLogoBadge />
            <div className="max-w-sm space-y-1">
              <div className="font-display text-lg font-bold text-[#facc15]">
                {OUTLET_INFO.outletLabel}
              </div>
              <p className="text-xs leading-relaxed text-[#fff1f2]/80">
                {OUTLET_INFO.address}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${OUTLET_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn-3d-gold inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold"
            >
              <MessageCircle className="h-4 w-4" />
              {OUTLET_INFO.whatsappDisplay}
            </a>
            <a
              href={OUTLET_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#facc15]/50 bg-[#5c0606] px-4 py-2.5 text-xs font-bold text-[#fde68a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#450a0a]"
            >
              <Instagram className="h-4 w-4" />
              {OUTLET_INFO.instagramHandle}
            </a>
            <a
              href={OUTLET_INFO.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#facc15]/50 bg-[#5c0606] px-4 py-2.5 text-xs font-bold text-[#fde68a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#450a0a]"
            >
              <Music2 className="h-4 w-4" />
              {OUTLET_INFO.tiktokHandle}
            </a>
            <a
              href={OUTLET_INFO.mapsSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
            >
              <MapPin className="h-4 w-4 text-[#facc15]" />
              Google Maps
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#fde68a]/75 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {OUTLET_INFO.brandName} {OUTLET_INFO.subBrand} • Outlet IKN Sepaku
          </span>
          <a
            href={OUTLET_INFO.websiteUrl}
            className="hover:text-[#facc15] transition-colors"
          >
            {OUTLET_INFO.websiteLabel} • Rasa Nomor Satu
          </a>
        </div>
      </div>
    </footer>
  );
}
