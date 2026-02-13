"use client";

import { useState, useEffect } from "react";
import { fetchWorkshops, fetchUserProfile } from "../../services/api.js";
import Link from "next/link";

export default function UpcomingPage() {
  const [workshops, setWorkshops] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [wsData, profile] = await Promise.all([
          fetchWorkshops(),
          fetchUserProfile().catch(() => null)
        ]);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const enhanced = wsData
          .filter((w: any) => {
            const workshopDate = new Date(w.date);
            workshopDate.setHours(0, 0, 0, 0);
            return workshopDate >= today;
          })
          .map((w: any) => ({
            ...w,
            difficulty: ["Beginner", "Intermediate", "Advanced"][Math.floor(Math.random() * 3)],
            duration: "4 Weeks",
            outcomes: ["Certified Badge", "Project Portfolio", "Expert Network"],
            highlights: "Intensive hands-on training with industry leaders."
          }));
        
        setWorkshops(enhanced);
        setUserProfile(profile);
      } catch (err) {
        setError("Failed to load upcoming workshops");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-50">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-blue-500/30">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-purple-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Editorial Header */}
        <header className="mb-20 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Happening Soon
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Journalism</span> starts here.
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            Reserved for the ambitious. Our upcoming workshops are designed to push the boundaries of modern media and storytelling.
          </p>
        </header>

        {/* Custom Editorial Cards */}
        <div className="grid grid-cols-1 gap-12">
          {workshops.map((workshop, idx) => (
            <div 
              key={workshop._id || idx} 
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-0 bg-slate-900/40 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-500 shadow-2xl backdrop-blur-xl"
            >
              {/* Image Column */}
              <div className="lg:col-span-5 relative h-[300px] lg:h-auto overflow-hidden">
                <img 
                  src={workshop.image} 
                  alt={workshop.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-transparent to-transparent hidden lg:block"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent lg:hidden"></div>
                
                {/* Float Badge */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="px-4 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase tracking-tighter shadow-xl">
                    {workshop.category || "General"}
                  </span>
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-blue-400 font-mono text-sm">
                    <span className="w-8 h-px bg-blue-400/30"></span>
                    {workshop.date}
                  </div>
                  <div className="h-1 w-1 rounded-full bg-slate-700"></div>
                  <div className="text-slate-400 text-sm">{workshop.time}</div>
                  <div className={`ml-auto px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                    workshop.difficulty === 'Advanced' ? 'border-red-500/30 text-red-400' : 
                    workshop.difficulty === 'Intermediate' ? 'border-amber-500/30 text-amber-400' : 
                    'border-emerald-500/30 text-emerald-400'
                  }`}>
                    {workshop.difficulty}
                  </div>
                </div>

                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors">
                  {workshop.title}
                </h2>

                <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                  {workshop.description}
                </p>

                {/* Rich Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10 border-y border-white/5 py-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Duration</p>
                    <p className="text-white font-semibold">{workshop.duration}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Location</p>
                    <p className="text-white font-semibold truncate">{workshop.location}</p>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Mentor</p>
                    <p className="text-white font-semibold">
                      {workshop.trainer || workshop.instructor || "Sarah Johnson"}
                    </p>
                  </div>
                </div>

                {/* Outcomes */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {workshop.outcomes.map((outcome: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-slate-800/50 rounded-lg text-xs text-slate-300 border border-white/5">
                      ✦ {outcome}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <Link 
                    href={`/register?id=${workshop._id}`}
                    className="flex-1 lg:flex-none px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-blue-500 hover:text-white transition-all transform active:scale-95 text-center"
                  >
                    Reserve Spot
                  </Link>
                  <button className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {workshops.length === 0 && (
          <div className="py-20 text-center">
            <div className="text-8xl mb-8 opacity-20">📡</div>
            <h3 className="text-3xl font-bold text-white mb-4">No frequencies detected.</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Our scouting team is currently preparing the next wave of masterclasses. Check back shortly.
            </p>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
