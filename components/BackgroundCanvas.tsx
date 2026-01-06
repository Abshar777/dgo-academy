
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const BackgroundCanvas: React.FC = () => {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveBlob = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      gsap.to(blobRef.current, {
        x: clientX,
        y: clientY,
        duration: 2,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', moveBlob);
    return () => window.removeEventListener('mousemove', moveBlob);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Interactive Gradient Blob */}
      <div 
        ref={blobRef}
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] bg-indigo-500/10 pointer-events-none"
      />

      {/* Static Atmospheric Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black,transparent)] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
};
