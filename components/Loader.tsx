
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => onComplete()
    });

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power4.out"
    })
    .to(progressRef.current, {
      width: "100%",
      duration: 2,
      ease: "expo.inOut"
    }, "-=0.5")
    .to(loaderRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "expo.inOut"
    })
    .to(textRef.current, {
      opacity: 0,
      duration: 0.3
    }, "-=1");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div 
      ref={loaderRef}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative overflow-hidden mb-4">
        <h1 
          ref={textRef}
          className="text-black font-syncopate text-4xl md:text-6xl font-bold translate-y-20 opacity-0"
        >
          DGO ACADEMY
        </h1>
      </div>
      <div className="w-64 h-[1px] bg-black/10 relative overflow-hidden">
        <div 
          ref={progressRef}
          className="absolute left-0 top-0 h-full w-0 bg-black"
        />
      </div>
      <div className="mt-4 text-black/50 font-space text-sm tracking-widest">
        ARCHITECTING THE FUTURE OF EDUCATION
      </div>
    </div>
  );
};
