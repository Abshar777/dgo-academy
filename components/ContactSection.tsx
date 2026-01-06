
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 flex flex-col items-center justify-center text-center bg-zinc-950">
      <div className="max-w-3xl space-y-8">
        <h2 className="reveal-up text-5xl md:text-7xl font-syncopate font-bold leading-none tracking-tight">
          DON'T MISS <br /> THE AWAKENING.
        </h2>
        <p className="reveal-up text-white/40 font-space text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
          Be among the first to step into the Ethereal dimension. 
          Enter your frequency to receive the launch invitation.
        </p>
        
        <div className="reveal-up pt-8 w-full">
          <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="your@email.com"
              className="flex-1 bg-transparent border-b border-white/20 px-4 py-4 text-xl font-space outline-none focus:border-white transition-colors"
              required
            />
            <button 
              type="submit"
              className="bg-white text-black font-syncopate font-bold px-10 py-4 hover:bg-zinc-200 transition-all active:scale-95 uppercase tracking-widest text-sm"
            >
              Connect
            </button>
          </form>
          <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-white/20">
            Zero noise. Pure signal. High-frequency updates only.
          </p>
        </div>
      </div>
    </section>
  );
};
