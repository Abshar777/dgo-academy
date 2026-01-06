
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-char', {
        y: 200,
        stagger: 0.05,
        duration: 1.5,
        ease: 'expo.out',
        delay: 0.2
      });

      gsap.from('.hero-sub', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out',
        delay: 1.2
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="hero-char inline-block whitespace-pre">
        {char}
      </span>
    ));
  };

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
    >
      <div className="z-10 text-center">
        <div className="hero-sub mb-4 text-white/50 tracking-[0.3em] font-space uppercase text-sm">
          A new era is loading
        </div>
        <h1 
          ref={headlineRef}
          className="text-[12vw] md:text-[10vw] font-syncopate font-bold leading-none tracking-tighter uppercase overflow-hidden"
        >
          {splitText("COMING")}
          <br />
          <span className="text-transparent border-text stroke-white hover:text-white transition-colors duration-700 ease-in-out" 
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
            {splitText("SOON")}
          </span>
        </h1>
        
        <div className="hero-sub mt-12 max-w-xl mx-auto text-white/40 font-space leading-relaxed text-lg md:text-xl">
          We are building a digital experience that defies traditional boundaries. 
          The intersection of art and intelligence.
        </div>

        <div className="hero-sub mt-8 flex justify-center gap-12">
           <div className="group cursor-pointer">
              <span className="block text-xs uppercase tracking-widest text-white/30 group-hover:text-white transition-colors">Launch Date</span>
              <span className="block text-2xl font-syncopate mt-1">Q2 2025</span>
           </div>
           <div className="w-[1px] h-12 bg-white/10" />
           <div className="group cursor-pointer">
              <span className="block text-xs uppercase tracking-widest text-white/30 group-hover:text-white transition-colors">Phase</span>
              <span className="block text-2xl font-syncopate mt-1">Beta 0.8</span>
           </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hero-sub flex flex-col items-center opacity-30">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent animate-bounce" />
        <span className="text-[10px] uppercase tracking-widest mt-4">Scroll to explore</span>
      </div>
    </section>
  );
};
