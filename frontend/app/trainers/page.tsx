"use client";

import React, { useState, useEffect } from "react";
import { fetchTrainers } from "../../services/api.js";

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrainers = async () => {
      try {
        setLoading(true);
        const data = await fetchTrainers();
        setTrainers(data);
      } catch (err) {
        console.error("Failed to load trainers:", err);
      } finally {
        setLoading(false);
      }
    };
    loadTrainers();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#020617]">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-emerald-900 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-emerald-500 rounded-full animate-spin border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 selection:bg-emerald-500/30 font-sans">
      {/* Immersive Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-emerald-600/10 blur-[110px] rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Editorial Header */}
        <header className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            The Faculty
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight">
            Guided by <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Excellence.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Meet the visionaries, veterans, and innovators who are shaping the next generation of professional journalism.
          </p>
        </header>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {trainers.map((trainer, index) => (
            <div 
              key={index}
              className="group relative bg-slate-900/40 rounded-[3rem] p-8 md:p-12 border border-white/5 hover:border-blue-500/30 transition-all duration-500 backdrop-blur-xl flex flex-col md:flex-row gap-8 items-center md:items-start shadow-2xl"
            >
              {/* Profile Image */}
              <div className="relative w-48 h-48 md:w-56 md:h-56 shrink-0 rounded-[2rem] overflow-hidden border-2 border-white/10 group-hover:border-blue-500/50 transition-colors">
                 <img 
                   src={trainer.image} 
                   alt={trainer.name}
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                 />
                 <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-transparent transition-colors"></div>
              </div>

              {/* Info */}
              <div className="flex-grow text-center md:text-left">
                <div className="mb-4">
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-500/20">
                    {trainer.specialty}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {trainer.name}
                </h2>
                <p className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-6 opacity-80">
                  {trainer.role}
                </p>
                <p className="text-slate-400 leading-relaxed text-lg">
                  {trainer.bio}
                </p>
                
                {/* Social Placeholder */}
                <div className="mt-8 flex justify-center md:justify-start gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                      <span className="text-white text-xs">𝕏</span>
                   </div>
                   <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                      <span className="text-white text-xs">in</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <section className="mt-32 text-center p-16 rounded-[4rem] bg-gradient-to-br from-blue-600/20 via-slate-900/40 to-emerald-600/20 border border-white/10 backdrop-blur-2xl">
           <h3 className="text-4xl font-black text-white mb-6 italic">Ready to learn from the best?</h3>
           <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
             Explore our curriculum and find a masterclass led by these industry leaders.
           </p>
           <a 
             href="/#workshops"
             className="inline-block px-12 py-5 bg-white text-black font-black rounded-[2rem] hover:bg-blue-500 hover:text-white transition-all transform hover:-translate-y-1 shadow-2xl"
           >
             View Workshops
           </a>
        </section>
      </div>
    </div>
  );
}
