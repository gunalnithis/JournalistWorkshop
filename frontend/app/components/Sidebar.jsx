"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Sidebar({ workshops = [] }) {
  const [upcomingList, setUpcomingList] = useState([]);

  useEffect(() => {
    // Filter for truly future workshops in the sidebar
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const future = workshops
      .filter(w => new Date(w.date) >= today)
      .slice(0, 4);
    setUpcomingList(future);
  }, [workshops]);

  const resources = [
    { icon: "📖", label: "Journalism Guide", href: "/resources" },
    { icon: "🎥", label: "Video Tutorials", href: "/resources" },
    { icon: "📰", label: "News Feeds", href: "/resources" },
    { icon: "💬", label: "Community Forum", href: "/resources" },
    { icon: "⭐", label: "Best Practices", href: "/resources" },
  ];

  return (
    <div className="space-y-12">
      {/* Shortlist Section */}
      <section>
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Direct Access
        </h3>
        <div className="space-y-3">
          {resources.map((res, i) => (
            <Link 
              key={i} 
              href={res.href}
              className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-emerald-500/10 hover:border-emerald-500/20 transition-all"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{res.icon}</span>
              <span className="font-bold text-slate-300 group-hover:text-emerald-400 transition-colors">{res.label}</span>
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Teasers Section */}
      {upcomingList.length > 0 && (
        <section>
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6">
            Elite Workshops
          </h3>
          <div className="space-y-6">
            {upcomingList.map((workshop, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative h-32 rounded-2xl overflow-hidden mb-3 border border-white/5">
                   <img 
                    src={workshop.image} 
                    alt={workshop.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                   />
                   <div className="absolute inset-0 bg-emerald-900/20"></div>
                </div>
                <h4 className="font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1">{workshop.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-[10px] font-black text-slate-500 uppercase">{workshop.date}</span>
                   <span className="text-[10px] text-emerald-500 font-black">• REGISTER OPEN</span>
                </div>
              </div>
            ))}
          </div>
          <Link href="/upcoming" className="mt-8 block w-full py-4 text-center border border-emerald-500/30 text-emerald-400 font-black rounded-2xl hover:bg-emerald-500/10 transition-all">
             View All Upcoming
          </Link>
        </section>
      )}

      {/* Newsletter / CTA */}
      <div className="p-8 bg-gradient-to-br from-slate-900 to-slate-950 rounded-[2.5rem] border border-white/5">
         <h3 className="text-xl font-black text-white mb-2">The Briefing</h3>
         <p className="text-slate-500 text-sm mb-6 leading-relaxed">Get curated journalism insights delivered to your inbox weekly.</p>
         <div className="relative">
            <input 
              type="email" 
              placeholder="Your email..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-emerald-500 text-sm mb-3"
            />
            <button className="w-full py-3 bg-emerald-600 text-white font-black rounded-xl hover:bg-emerald-500 transition-all">
               Subscribe
            </button>
         </div>
      </div>
    </div>
  );
}
