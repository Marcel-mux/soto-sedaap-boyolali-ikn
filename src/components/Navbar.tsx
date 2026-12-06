import { useEffect, useState } from 'react';
import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { BrandLogoBadge } from './BrandLogoBadge';

interface NavbarProps {
  totalItems: number;
  onOpenCart: () => void;
}

export function useIknOpenStatus() {
  const [status, setStatus] = useState({ isOpen: true, timeLabel: '' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Makassar',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(now);

      const h = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
      const m = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
      const dec = h + m / 60;
      const isOpen = dec >= OUTLET_INFO.openHour && dec < OUTLET_INFO.closeHour;
      setStatus({
        isOpen,
        timeLabel: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} WITA`,
      });
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return status;
}

export function Navbar({ totalItems, onOpenCart }: NavbarProps) {
  const { isOpen, timeLabel } = useIknOpenStatus();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = `https://wa.me/${OUTLET_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Soto Sedaap Boyolali Ibu Widodo (IKN Sepaku), saya ingin pesan / tanya menu.'
  )}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5 px-3 sm:px-6' : 'py-4 px-3 sm:px-8'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-3.5 py-2 transition-all duration-300 ${
          scrolled
            ? 'bg-[#fffdf7]/95 backdrop-blur-md border-2 border-[#facc15]/80 shadow-[0_8px_24px_rgba(59,26,19,0.14)]'
            : 'bg-[#7f0909]/55 backdrop-blur-md border border-[#facc15]/40'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 group">
          <BrandLogoBadge compact />
          <div className="hidden md:flex flex-col">
            <span
              className={`font-display text-sm font-bold ${
                scrolled ? 'text-[#7f0909]' : 'text-white'
              }`}
            >
              Outlet IKN • Sepaku
            </span>
            <span
              className={`flex items-center gap-1.5 text-[11px] font-medium ${
                scrolled ? 'text-[#785549]' : 'text-[#fde68a]'
              }`}
            >
              <span
                className={`inline-block h-2 w-2 rounded-full ${
                  isOpen ? 'bg-[#4ade80] animate-pulse' : 'bg-[#f87171]'
                }`}
              />
              {isOpen ? 'Buka Sekarang' : 'Tutup'} • {timeLabel}
            </span>
          </div>
        </a>

        <nav
          className={`hidden lg:flex items-center gap-6 text-sm font-bold ${
            scrolled ? 'text-[#3b1a13]' : 'text-white'
          }`}
        >
          <a href="#unggulan" className="hover:text-[#facc15] transition-colors">
            Menu Andalan
          </a>
          <a href="#daftar-menu" className="hover:text-[#facc15] transition-colors">
            Daftar Harga
          </a>
          <a href="#promo-catering" className="hover:text-[#facc15] transition-colors">
            Promo & Catering
          </a>
          <a href="#galeri" className="hover:text-[#facc15] transition-colors">
            Galeri
          </a>
          <a href="#lokasi" className="inline-flex items-center gap-1 hover:text-[#facc15] transition-colors">
            <MapPin className="h-3.5 w-3.5" />
            Lokasi IKN
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {totalItems > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-3d-gold inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{totalItems}</span>
            </button>
          )}
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn-3d-gold inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Pesan WA</span>
            <span className="sm:hidden">WA</span>
          </a>
        </div>
      </div>
    </header>
  );
}
