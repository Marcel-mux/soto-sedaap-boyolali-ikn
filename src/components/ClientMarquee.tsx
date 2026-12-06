import { Building2 } from 'lucide-react';
import { CLIENT_PARTNERS } from '../data/outlet';

export function ClientMarquee() {
  // Repeat enough times per half-track so wide viewports have a seamless infinite loop
  const trackHalf = [...CLIENT_PARTNERS, ...CLIENT_PARTNERS, ...CLIENT_PARTNERS];
  const trackItems = [...trackHalf, ...trackHalf];

  return (
    <section
      id="client-kami"
      className="relative overflow-hidden bg-[#fff8ec] py-14 sm:py-18 border-t-4 border-[#facc15]/45"
    >
      <div className="bg-dots-warm pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 text-center">
        <span
          data-reveal-text
          className="inline-flex items-center gap-1.5 rounded-full bg-[#fee2e2] px-4 py-1 text-xs font-extrabold tracking-wider text-[#b91111] uppercase"
        >
          <Building2 className="h-3.5 w-3.5" />
          Dipercaya Mitra & Proyek IKN
        </span>
        <h2
          data-reveal-text
          className="mt-3 font-display text-2xl font-bold text-[#3b1a13] sm:text-4xl"
        >
          Client Kami
        </h2>
        <p data-reveal-text className="mt-2 mx-auto max-w-xl text-xs sm:text-sm text-[#785549]">
          Dipercaya melayani makan siang & kebutuhan catering tim proyek konstruksi di kawasan Ibu Kota Nusantara (IKN), Sepaku.
        </p>
      </div>

      {/* 2.5D Sabuk Berjalan (Conveyor Belt) */}
      <div className="relative z-10 mt-9 border-y-4 border-[#7f0909] bg-gradient-to-r from-[#b91111] via-[#dc2626] to-[#b91111] py-6 shadow-[0_12px_28px_rgba(127,9,9,0.22)]">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-28 bg-gradient-to-r from-[#7f0909] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-28 bg-gradient-to-l from-[#7f0909] to-transparent"
        />

        <div className="flex w-max animate-marquee-clients items-center gap-6 sm:gap-8 px-4 will-change-transform">
          {trackItems.map((client, idx) => (
            <div key={`${client.id}-${idx}`} className="flex items-center gap-6 sm:gap-8">
              <div
                title={client.name}
                className={`group flex h-24 sm:h-28 w-44 sm:w-52 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-[#facc15] bg-white px-5 py-3 shadow-[0_6px_0_#7f0909,0_12px_22px_rgba(0,0,0,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-105 active:scale-95 ${client.accentBorder}`}
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-13 sm:max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="mt-1.5 text-[10px] font-extrabold tracking-wider text-[#785549] uppercase">
                  {client.shortName}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0 rotate-45 rounded-xs bg-[#facc15]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
