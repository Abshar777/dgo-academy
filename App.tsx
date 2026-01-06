
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Loader } from './components/Loader';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { GeminiStatus } from './components/GeminiStatus';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smooth entry after loading
    if (!isLoading) {
      const ctx = gsap.context(() => {
        gsap.to('.app-content', {
          opacity: 1,
          duration: 1.5,
          ease: 'power4.out',
        });
      }, mainRef);
      return () => ctx.revert();
    }
  }, [isLoading]);

  return (
    <div ref={mainRef} className="relative min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          <BackgroundCanvas />
          <div className="app-content opacity-0">
            <Navbar />
            <main>
              <Hero />
              <ContactSection />
            </main>
            <Footer />
          </div>
        </>
      )}
    </div>
  );
};

export default App;
