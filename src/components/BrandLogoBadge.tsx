export function BrandLogoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex flex-col items-center select-none rounded-2xl bg-[#a50d0d] border-2 border-[#facc15]/85 shadow-[0_4px_0_#5c0606] ${
        compact ? 'px-2.5 py-1.5' : 'px-4 py-2.5'
      }`}
    >
      <div className="w-full rounded-xl border border-[#facc15]/75 px-2.5 py-1 text-center">
        <div
          className={`font-display font-bold leading-none tracking-tight text-[#facc15] drop-shadow-[0_2px_0_rgba(69,10,10,0.9)] ${
            compact ? 'text-sm' : 'text-lg sm:text-xl'
          }`}
        >
          Soto Sedaap
        </div>
        <div
          className={`mt-0.5 rounded-full border border-[#facc15]/70 bg-[#8b0808] px-2 py-0.5 font-display font-semibold text-[#facc15] ${
            compact ? 'text-[10px]' : 'text-xs'
          }`}
        >
          Boyolali • Ibu Widodo
        </div>
      </div>
      {!compact && (
        <div className="mt-1 rounded-full border border-[#facc15]/60 px-2.5 py-0.5 text-[9px] font-bold tracking-[0.2em] text-white uppercase">
          Rasa Nomor Satu
        </div>
      )}
    </div>
  );
}
