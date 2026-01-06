
import React from 'react';
import { Instagram, Twitter, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-8 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex gap-8">
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Github size={20} /></a>
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Linkedin size={20} /></a>
        </div>
        
        <div className="font-space text-[10px] uppercase tracking-[0.4em] text-white/30 text-center md:text-right">
          © 2025 DGO Academy. <br className="md:hidden" /> Empowering the next generation of thinkers.
        </div>
      </div>
    </footer>
  );
};
