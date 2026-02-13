"use client";

import { useState, useEffect } from "react";
import { fetchWorkshops, fetchUserProfile } from "../services/api.js";
import WorkshopCard from "./components/WorkshopCard";
import Sidebar from "./components/Sidebar";
import Link from "next/link";

export default function HomePage() {
  const [workshops, setWorkshops] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [registeredWorkshops, setRegisteredWorkshops] = useState(new Set<string>());
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [wsData, profile] = await Promise.all([
          fetchWorkshops(),
          fetchUserProfile().catch(() => null)
        ]);
        
        setWorkshops(wsData);
        setUserProfile(profile);

        if (profile?.registeredWorkshops) {
          setRegisteredWorkshops(new Set(profile.registeredWorkshops.map((id: any) => id.toString())));
        }
      } catch (err) {
        setError("Unable to sync with the Hub. Please check your connection.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleRegistrationSuccess = (workshopId: any) => {
    setRegisteredWorkshops(prev => new Set([...prev, workshopId.toString()]));
  };

  const handleCancellationSuccess = (workshopId: any) => {
    setRegisteredWorkshops(prev => {
      const next = new Set(prev);
      next.delete(workshopId.toString());
      return next;
    });
  };

  const filteredWorkshops = workshops.filter((workshop: any) => {
    const matchesSearch = 
      workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      workshop.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const category = workshop.category || "General";
    const matchesCategory = filterCategory === "All" || category.toLowerCase().includes(filterCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  // If "Workshop Withdrawal" doesn't exist in the data, provide it as the sole item
  const finalWorkshops = filteredWorkshops.length > 0 ? filteredWorkshops : [{
    id: "withdrawal-card",
    title: "Workshop Withdrawal",
    description: "Official procedure for withdrawing from active workshops. Understanding the terms, deadlines, and impact on your certification path.",
    date: "Available Anytime",
    time: "Self-Service",
    location: "Online Portal",
    instructor: "Administration",
    trainer: "Administration",
    category: "Policy",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800&h=400",
    isActive: true
  }];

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
    <div className="min-h-screen bg-[#020617] text-slate-300 selection:bg-emerald-500/30">
      {/* Immersive Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[110px] rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-32">
        {/* Editorial Hero */}
        <section className="mb-24 text-center md:text-left">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8">
            Digital Learning Hub
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.9]">
            SLPI Workshops <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">   Hub.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed mb-12">
            Elevating journalism through expert-led workshops and professional certification. Join the next generation of storytellers.
          </p>

          {/* Premium Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] shadow-2xl shadow-emerald-500/5 transition-all focus-within:border-emerald-500/50">
             <div className="flex-grow relative overflow-hidden flex items-center">
                <span className="pl-6 text-2xl opacity-40">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search masterclasses..." 
                  className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 py-5 px-4 text-lg font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <select 
               className="bg-slate-900/50 border border-white/10 text-white rounded-2xl px-8 py-4 focus:ring-emerald-500 focus:border-emerald-500 font-bold m-1"
               value={filterCategory}
               onChange={(e) => setFilterCategory(e.target.value)}
             >
                <option value="All">All Disciplines</option>
                <option value="Investigative">Investigative</option>
                <option value="Digital">Digital</option>
                <option value="Ethics">Ethics</option>
                <option value="Video">Video</option>
             </select>
          </div>
        </section>

        {/* Main Workspace Layout */}
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Workshops Grid */}
          <div id="workshops" className="flex-grow scroll-mt-32">
             <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-black text-white">Study Plan</h2>
                <div className="h-px bg-slate-800 flex-grow"></div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                  {finalWorkshops.length} Modules Found
                </div>
             </div>
 
             {finalWorkshops.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 {finalWorkshops.map((workshop, index) => {
                   const workshopId = workshop.id?.toString() || workshop._id?.toString() || `ws-${index}`;
                   return (
                     <div key={workshopId} className="transform hover:scale-[1.01] transition-transform duration-500">
                       <WorkshopCard
                         workshop={workshop}
                         isRegistered={registeredWorkshops.has(workshopId)}
                         userProfile={userProfile}
                         onRegistrationSuccess={() => handleRegistrationSuccess(workshopId)}
                         onCancellationSuccess={() => handleCancellationSuccess(workshopId)}
                         onError={(msg) => console.error(msg)}
                         onLoginRequired={() => window.location.href = '/login'}
                       />
                     </div>
                   );
                 })}
               </div>
             ) : (
               <div className="py-24 text-center bg-slate-900/40 rounded-[3rem] border border-white/5 border-dashed">
                 <div className="text-7xl mb-6 opacity-20">🌫️</div>
                 <h3 className="text-2xl font-bold text-white mb-2">No results matching your query.</h3>
                 <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
               </div>
             )}
          </div>

          {/* Editorial Sidebar */}
          <div className="lg:w-1/3 space-y-12">
             {/* User Profile Glass Card */}
             {userProfile && (
               <div className="relative group overflow-hidden bg-gradient-to-br from-emerald-600 to-blue-700 p-8 rounded-[2.5rem] shadow-2xl">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
                 <div className="relative z-10 flex items-center gap-6 mb-8">
                   <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center text-3xl font-black border border-white/30 text-white shadow-xl">
                      {userProfile.name?.split(" ").map((n: string) => n[0]).join("")}
                   </div>
                   <div>
                     <h3 className="text-2xl font-black text-white leading-tight">{userProfile.name}</h3>
                     <p className="text-emerald-100 text-sm font-bold uppercase tracking-widest opacity-80">{userProfile.role || "Citizen Journalist"}</p>
                   </div>
                 </div>
                 <div className="relative z-10 space-y-4">
                   <div className="flex justify-between items-center p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10">
                      <span className="text-sm font-bold text-white/70">Your Enrollments</span>
                      <span className="text-xl font-black text-white">{registeredWorkshops.size}</span>
                   </div>
                   <Link href="/profile" className="block w-full py-4 text-center bg-white text-emerald-900 font-black rounded-2xl hover:bg-emerald-50 transition-all shadow-xl">
                      Access Portal
                   </Link>
                 </div>
               </div>
             )}

             {/* Dynamic Sidebar Container */}
             <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-xl">
                <Sidebar workshops={finalWorkshops as any} />
             </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        body { background: #020617; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
      `}</style>
    </div>
  );
}