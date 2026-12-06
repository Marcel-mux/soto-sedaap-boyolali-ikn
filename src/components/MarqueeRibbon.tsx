const ITEMS = [
  'RASA NOMOR SATU',
  'SOTO SEDAAP BOYOLALI IBU WIDODO',
  'HADIR DI IKN • SEPAKU',
  'GRATIS ES TEH MANIS SETIAP HARI JUMAT',
  'MENERIMA PESANAN CATERING',
  'SOTO SAPI & AYAM KAMPUNG MULAI 17RB',
];

export function MarqueeRibbon() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="relative z-20 -my-3 overflow-hidden border-y-4 border-[#7f0909] bg-[#facc15] py-3 shadow-[0_10px_25px_rgba(127,9,9,0.2)]">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-display text-sm sm:text-base font-bold tracking-wider text-[#7f0909]">
              {text}
            </span>
            <span className="inline-block h-2.5 w-2.5 rotate-45 rounded-xs bg-[#b91111]" />
          </div>
        ))}
      </div>
    </div>
  );
}
