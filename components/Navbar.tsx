
import React from 'react';
import { Menu } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        <a href="#" className="font-syncopate font-bold text-2xl tracking-tighter hover:opacity-70 transition-opacity">
          DGO.
        </a>
      </div>
      
      <div className="hidden md:flex gap-12 pointer-events-auto font-space text-[10px] uppercase tracking-[0.3em] items-center">
        <a href="#" className="hover:text-indigo-400 transition-colors">Curriculum</a>
        <a href="#" className="hover:text-indigo-400 transition-colors">Vision</a>
        <a href="#" className="hover:text-indigo-400 transition-colors">Contact</a>
        <button className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full hover:bg-white/10 transition-all">
          Join Access List
        </button>
      </div>

      <div className="md:hidden pointer-events-auto">
        <button className="p-2">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};
