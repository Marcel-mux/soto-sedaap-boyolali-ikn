import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero25D } from './components/Hero25D';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { SignatureShowcase25D } from './components/SignatureShowcase25D';
import { FullMenuSection } from './components/FullMenuSection';
import { FridayPromoAndCatering } from './components/FridayPromoAndCatering';
import { ClientMarquee } from './components/ClientMarquee';
import { GalleryShowcase } from './components/GalleryShowcase';
import { PromoVideoShowcase } from './components/PromoVideoShowcase';
import { LocationAndHours } from './components/LocationAndHours';
import { Footer } from './components/Footer';
import { OrderDock } from './components/OrderDock';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation through Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -72, duration: 1.1 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    const ctx = gsap.context(() => {
      // Staggered text reveals per section
      gsap.utils.toArray<HTMLElement>('section:not(#top)').forEach((sec) => {
        const textNodes = sec.querySelectorAll('[data-reveal-text]');
        if (textNodes.length) {
          gsap.from(textNodes, {
            opacity: 0,
            y: 26,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sec,
              start: 'top 84%',
              once: true,
            },
          });
        }
      });

      // Staggered 2.5D card grid pop-in
      gsap.utils.toArray<HTMLElement>('[data-reveal-grid]').forEach((grid) => {
        const cards = grid.querySelectorAll('[data-reveal-card]');
        if (!cards.length) return;
        gsap.from(cards, {
          opacity: 0,
          y: 34,
          scale: 0.94,
          duration: 0.65,
          stagger: 0.06,
          ease: 'back.out(1.25)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => {
      document.removeEventListener('click', onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleAdd = (id: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  const handleRemove = (id: string) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const handleClear = () => {
    setQuantities({});
    setCartOpen(false);
  };

  const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-[#fff8ec] text-[#3b1a13]">
      <Navbar totalItems={totalItems} onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero25D />
        <MarqueeRibbon />
        <SignatureShowcase25D quantities={quantities} onAdd={handleAdd} />
        <FullMenuSection
          quantities={quantities}
          onAdd={handleAdd}
          onRemove={handleRemove}
        />
        <FridayPromoAndCatering />
        <ClientMarquee />
        <GalleryShowcase />
        <PromoVideoShowcase />
        <LocationAndHours />
      </main>
      <Footer />
      <OrderDock
        quantities={quantities}
        isOpen={cartOpen}
        onSetOpen={setCartOpen}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </div>
  );
}

export default App;
