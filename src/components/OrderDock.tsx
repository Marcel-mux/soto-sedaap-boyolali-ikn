import { useEffect, useMemo, useState } from 'react';
import { ChevronUp, MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { FULL_MENU, OUTLET_INFO, formatRupiah } from '../data/outlet';

interface OrderDockProps {
  quantities: Record<string, number>;
  isOpen: boolean;
  onSetOpen: (open: boolean) => void;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function OrderDock({
  quantities,
  isOpen,
  onSetOpen,
  onAdd,
  onRemove,
  onClear,
}: OrderDockProps) {
  const [diningType, setDiningType] = useState<'Dine-In' | 'Bungkus / Takeaway'>('Dine-In');
  const [customerNote, setCustomerNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onSetOpen]);

  const isFridayIkn = useMemo(() => {
    const weekday = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Makassar',
      weekday: 'short',
    }).format(new Date());
    return weekday === 'Fri';
  }, []);

  const items = useMemo(
    () =>
      FULL_MENU.filter((m) => (quantities[m.id] ?? 0) > 0).map((m) => ({
        ...m,
        qty: quantities[m.id],
        subtotal: m.price * quantities[m.id],
      })),
    [quantities]
  );

  const totalCount = items.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.subtotal, 0);

  if (totalCount === 0) return null;

  const buildWaUrl = () => {
    const lines = [
      'Halo *Soto Sedaap Boyolali Ibu Widodo (Outlet IKN Sepaku)*,',
      `Saya mau pesan (${diningType}):`,
      '',
      ...items.map((item) => `• ${item.qty}x ${item.name} — ${formatRupiah(item.subtotal)}`),
      '',
      `*Estimasi Total: ${formatRupiah(totalPrice)}*`,
      customerNote.trim() ? `Catatan: ${customerNote.trim()}` : '',
      '',
      'Mohon konfirmasi ketersediaannya ya, terima kasih!',
    ].filter(Boolean);

    return `https://wa.me/${OUTLET_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="fixed bottom-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-2xl pointer-events-auto animate-slide-dock">
        {isOpen && (
          <div className="mb-3 rounded-3xl border-2 border-[#facc15] bg-[#fffdf7] p-5 shadow-[0_20px_48px_rgba(59,26,19,0.28)] animate-pop-in">
            <div className="flex items-center justify-between border-b border-[#f3e4d0] pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#7f0909]">
                  Ringkasan Pesanan ({totalCount} item)
                </h3>
                <p className="text-xs text-[#785549]">
                  Outlet IKN • Jl. Negara, Bukit Raya, Sepaku
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#fee2e2] px-2.5 py-1.5 text-xs font-bold text-[#b91111] hover:bg-[#fecaca] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Kosongkan
                </button>
                <button
                  type="button"
                  aria-label="Tutup keranjang"
                  onClick={() => onSetOpen(false)}
                  className="rounded-xl bg-[#fff8ec] p-1.5 text-[#3b1a13] hover:bg-[#facc15]/40 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="my-3 max-h-56 space-y-2.5 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#fff8ec] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate font-bold text-sm text-[#3b1a13]">{item.name}</div>
                    <div className="font-mono-tech text-xs text-[#b91111]">
                      {formatRupiah(item.subtotal)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="h-7 w-7 rounded-lg bg-white border border-[#f3e4d0] text-sm font-bold text-[#3b1a13] cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-mono-tech text-xs font-bold">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdd(item.id)}
                      className="h-7 w-7 rounded-lg bg-[#facc15] text-sm font-bold text-[#451a03] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-[#f3e4d0] pt-3">
              <div className="flex gap-2">
                {(['Dine-In', 'Bungkus / Takeaway'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDiningType(opt)}
                    className={`flex-1 rounded-xl py-2 text-xs font-extrabold transition cursor-pointer ${
                      diningType === opt
                        ? 'bg-[#7f0909] text-[#facc15]'
                        : 'bg-[#fff8ec] text-[#785549] border border-[#f3e4d0]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Catatan tambahan (misal: sambal dipisah, tanpa seledri)..."
                className="w-full rounded-xl border border-[#f3e4d0] bg-white px-3.5 py-2 text-xs text-[#3b1a13] placeholder:text-[#a8897d] focus:border-[#b91111] focus:outline-none"
              />

              {isFridayIkn && diningType === 'Dine-In' && (
                <div className="rounded-xl bg-[#ecfccb] px-3 py-2 text-[11px] font-bold text-[#365314]">
                  🎉 Hari Jumat! Makan di tempat dapat FREE Es Teh Manis.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Sticky Bar */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#facc15] bg-[#7f0909] px-4 py-3 text-white shadow-[0_10px_30px_rgba(127,9,9,0.45)]">
          <button
            type="button"
            onClick={() => onSetOpen(!isOpen)}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#facc15] text-[#7f0909] font-bold">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1 text-xs font-semibold text-[#fde68a]">
                <span>{totalCount} Porsi / Item</span>
                <ChevronUp
                  className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </div>
              <div className="font-mono-tech text-base font-bold text-white">
                {formatRupiah(totalPrice)}
              </div>
            </div>
          </button>

          <a
            href={buildWaUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-3d-gold inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Pesan WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
