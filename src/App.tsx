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
import { LocationAndHours } from './components/LocationAndHours';
import { Footer } from './components/Footer';
import { OrderDock } from './components/OrderDock';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section:not(#top)').forEach((sec) => {
        gsap.from(sec, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => {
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
