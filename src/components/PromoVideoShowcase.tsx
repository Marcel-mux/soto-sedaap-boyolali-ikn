import { useRef, useState } from 'react';
import { Film, MessageCircle, Music2, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { OUTLET_INFO } from '../data/outlet';
import { Tilt25DCard } from './Tilt25DCard';

export function PromoVideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = isMuted;
      void v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (v) v.muted = next;
  };

  const waHref = `https://wa.me/${OUTLET_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Soto Sedaap Boyolali Ibu Widodo (IKN Sepaku), saya baru lihat video promosinya dan mau pesan.'
  )}`;

  return (
    <section
      id="video-promo"
      className="relative overflow-hidden bg-gradient-to-br from-[#b91111] via-[#991b1b] to-[#7f0909] py-20 sm:py-24 text-white border-t-4 border-[#facc15]"
    >
      <div className="bg-dots-gold pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#facc15]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Copy Column */}
        <div className="lg:col-span-7 space-y-6">
          <span
            data-reveal-text
            className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-4 py-1 text-xs font-extrabold tracking-wider text-[#451a03] uppercase shadow-[0_3px_0_#b45309]"
          >
            <Film className="h-3.5 w-3.5" />
            Video Promosi Outlet
          </span>

          <h2
            data-reveal-text
            className="font-display text-3xl font-bold leading-tight sm:text-5xl"
          >
            Intip Kesegaran{' '}
            <span className="inline-block rounded-2xl bg-[#facc15] px-3 py-0.5 text-[#7f0909] shadow-[0_5px_0_#b45309]">
              Kuah Panas
            </span>{' '}
            Langsung dari Dapur Kami
          </h2>

          <p
            data-reveal-text
            className="max-w-xl text-sm sm:text-base leading-relaxed text-[#fff1f2]/90"
          >
            Dari neon sign hangat di tepi jalan, deretan sate & gorengan segar di etalase,
            hingga momen siraman kuah kaldu bening berempah ke atas mangkuk soto — lihat langsung
            kenapa Soto Sedaap Boyolali Ibu Widodo jadi favorit di kawasan Sepaku IKN.
          </p>

          <div data-reveal-text className="flex flex-wrap gap-2.5">
            <span className="rounded-xl border border-[#fde68a]/40 bg-black/25 px-3.5 py-2 text-xs font-bold text-[#fde047]">
              🍲 Siraman Kuah Kaldu Segar
            </span>
            <span className="rounded-xl border border-[#fde68a]/40 bg-black/25 px-3.5 py-2 text-xs font-bold text-[#fde047]">
              🍢 Etalase Sate & Lauk Lengkap
            </span>
            <span className="rounded-xl border border-[#fde68a]/40 bg-black/25 px-3.5 py-2 text-xs font-bold text-[#fde047]">
              📍 Outlet Sepaku • IKN
            </span>
          </div>

          <div data-reveal-text className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={togglePlay}
              className="btn-3d-gold inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isPlaying ? 'Jeda Video' : 'Putar Video Promo'}</span>
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#fde68a]/65 bg-[#5c0606]/70 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5c0606] hover:border-[#facc15]"
            >
              <MessageCircle className="h-4 w-4 text-[#facc15]" />
              Pesan Sekarang
            </a>

            <a
              href={OUTLET_INFO.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-xs font-bold text-[#fde68a] transition hover:bg-white/20"
            >
              <Music2 className="h-4 w-4" />
              {OUTLET_INFO.tiktokHandle}
            </a>
          </div>
        </div>

        {/* 2.5D Vertical Reels Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[310px] sm:max-w-[330px]">
            {/* Decorative floating badge */}
            <div className="pointer-events-none absolute -top-4 -left-4 z-30 inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#fff8ec] bg-[#facc15] px-3 py-1.5 font-display text-xs font-bold text-[#7f0909] shadow-[0_5px_0_#b45309] -rotate-3">
              <Sparkles className="h-3.5 w-3.5" />
              Rasa Nomor Satu
            </div>

            <Tilt25DCard
              maxTilt={7}
              glowColor="rgba(250, 204, 21, 0.25)"
              className="rounded-[2.2rem] border-4 border-[#facc15] bg-[#2c0505] p-2.5 shadow-[0_14px_0_#5c0606,0_28px_50px_rgba(0,0,0,0.45)]"
            >
              <div
                onClick={togglePlay}
                className="preserve-3d relative aspect-[9/16] w-full overflow-hidden rounded-[1.6rem] bg-black cursor-pointer"
              >
                <video
                  ref={videoRef}
                  src="/videos/promo-ikn.mp4"
                  poster="/images/promo-poster.jpg"
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="h-full w-full object-cover"
                />

                {/* Top right mute button */}
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
                  className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
                >
                  {isMuted ? <VolumeX className="h-4 w-4 text-[#fca5a5]" /> : <Volume2 className="h-4 w-4 text-[#facc15]" />}
                </button>

                {/* Center Play Overlay when paused */}
                {!isPlaying && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#facc15] text-[#7f0909] shadow-[0_6px_0_#b45309,0_12px_24px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-110">
                      <Play className="h-7 w-7 fill-current translate-x-0.5" />
                    </div>
                    <span className="rounded-full bg-black/65 px-3.5 py-1 text-xs font-extrabold text-[#fde68a] backdrop-blur-sm">
                      Tonton Video Promo (20 dtk)
                    </span>
                  </div>
                )}

                {/* Bottom progress/status pill when playing */}
                {isPlaying && (
                  <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between rounded-xl bg-black/60 px-3 py-1.5 text-[11px] font-bold text-[#fde68a] backdrop-blur-sm">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#4ade80] animate-pulse" />
                      Sedang Diputar
                    </span>
                    <span>Ketuk untuk jeda</span>
                  </div>
                )}
              </div>
            </Tilt25DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
