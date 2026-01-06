
import React, { useEffect, useState, useRef } from 'react';
import { getProjectPulse, getAIExcuse } from '../services/geminiService';
import { gsap } from 'gsap';
import { Sparkles, Terminal, ArrowRight } from 'lucide-react';

export const GeminiStatus: React.FC = () => {
  const [pulse, setPulse] = useState<string>("Scanning neural pathways...");
  const [userQuery, setUserQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchPulse = async () => {
      const msg = await getProjectPulse();
      setPulse(msg);
    };
    fetchPulse();

    // Intersection observer for animation
    const ctx = gsap.context(() => {
      gsap.from(".gemini-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim() || isTyping) return;
    
    setIsTyping(true);
    const response = await getAIExcuse(userQuery);
    setAiResponse(response);
    setIsTyping(false);
    setUserQuery("");
  };

  return (
    <section ref={sectionRef} className="py-24 px-6 relative max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="flex items-center gap-3 text-indigo-400 font-space tracking-widest uppercase text-xs">
            <Sparkles size={16} />
            AI Project Sentinel
          </div>
          <h2 className="text-4xl md:text-5xl font-syncopate font-bold leading-tight">
            THE PULSE OF <br />CREATION
          </h2>
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
            <div className="text-white/40 font-mono text-[10px] mb-4 uppercase tracking-widest">Live Status Feed</div>
            <p className="text-xl md:text-2xl font-space text-indigo-100 italic leading-relaxed">
              "{pulse}"
            </p>
          </div>
        </div>

        <div className="gemini-card bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-3 mb-6 text-white/60 font-mono text-sm">
            <Terminal size={18} />
            <span>query_architect.sh</span>
          </div>
          <p className="text-white/70 mb-8 font-space">
            Ask the Ethereal AI architect about our progress, or request a cosmic status update.
          </p>
          
          <form onSubmit={handleAsk} className="relative mb-6">
            <input 
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="Why is it taking so long?"
              className="w-full bg-black/50 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-indigo-500 transition-colors text-white font-space pr-16"
            />
            <button 
              type="submit"
              disabled={isTyping}
              className="absolute right-2 top-2 bottom-2 bg-indigo-500 hover:bg-indigo-600 px-4 rounded-full transition-colors flex items-center justify-center disabled:opacity-50"
            >
              <ArrowRight size={20} />
            </button>
          </form>

          {aiResponse && (
            <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-500">
              <span className="block text-[10px] uppercase tracking-tighter text-indigo-400 mb-2 font-bold">Response Received</span>
              <p className="text-indigo-100 font-space text-sm leading-relaxed">
                {aiResponse}
              </p>
            </div>
          )}
          
          {isTyping && (
             <div className="flex gap-1 items-center mt-2 px-4">
                <div className="w-1 h-1 bg-indigo-500 animate-bounce" />
                <div className="w-1 h-1 bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-indigo-500 animate-bounce [animation-delay:0.4s]" />
             </div>
          )}
        </div>
      </div>
    </section>
  );
};
