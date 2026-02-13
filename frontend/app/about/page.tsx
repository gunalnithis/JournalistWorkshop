"use client";

import Link from "next/link";

export default function AboutPage() {
  const stats = [
    { label: "Journalists Trained", value: "5,000+", icon: "✍️" },
    { label: "Workshops Hosted", value: "250+", icon: "📚" },
    { label: "Expert Mentors", value: "50+", icon: "👔" },
    { label: "Partner Newsrooms", value: "40+", icon: "📰" }
  ];

  const team = [
    { 
      name: "Sarah Johnson", 
      role: "Executive Director", 
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Michael Chen", 
      role: "Director of Digital Innovation", 
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Emma Wilson", 
      role: "Senior Ethics Advisor", 
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400" 
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 selection:bg-emerald-500/30">
      {/* Immersive Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[110px] rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Editorial Section: Mission */}
        <section className="mb-32">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8">
                Organization
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
                Our Mission is <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">Truth & Integrity.</span>
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed mb-10">
                Founded in 2003, the SLPI Workshop Hub has been the cornerstone of professional journalism training. 
                We empower newsrooms and independent journalists with modern digital tools while upholding 
                the timeless values of ethical reporting.
              </p>
              <div className="flex gap-4">
                <Link href="/upcoming" className="px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-500 transition-all shadow-lg active:scale-95">
                  Our Workshops
                </Link>
                <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">
                  Contact Us
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-emerald-500/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <img 
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200&h=800" 
                alt="Newsroom Action" 
                className="relative rounded-[2.5rem] shadow-2xl border border-white/5 transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </section>

        {/* Impact Stats: Glass Grid */}
        <section className="mb-32">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="p-8 bg-slate-900/40 rounded-3xl border border-white/5 backdrop-blur-xl group hover:border-emerald-500/30 transition-all duration-500 hover:-translate-y-2">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">{stat.icon}</div>
                <h3 className="text-4xl font-black text-white mb-2">{stat.value}</h3>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story: Editorial Layout */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
           <div className="lg:col-span-12 xl:col-span-12 mb-12 text-center">
              <h2 className="text-4xl md:text-5xl font-black text-white">Behind the Headlines</h2>
              <p className="text-emerald-400 font-mono text-sm mt-4 uppercase tracking-[0.5em]">The SLPI Legacy</p>
           </div>
           
           <div className="lg:col-span-5 relative group h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1495020689067-958852abae4f?auto=format&fit=crop&q=80&w=800&h=1200" 
                alt="Vintage Newspaper" 
                className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl border border-white/5 grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[2.5rem]"></div>
           </div>

           <div className="lg:col-span-7 space-y-8">
              <div className="p-8 bg-slate-900/60 rounded-[2.5rem] border border-white/5">
                <h3 className="text-2xl font-bold text-white mb-4">A Vision of Excellence</h3>
                <p className="text-slate-400 leading-relaxed">
                  The SLPI (Sri Lanka Press Institute) was established as a joint initiative by the Newspaper Society of Sri Lanka, 
                  The Editors’ Guild of Sri Lanka, and the Free Media Movement. Our goal was simple yet profound: 
                  to create a vibrant, ethical, and professional media landscape.
                </p>
              </div>
              <div className="p-8 bg-slate-900/60 rounded-[2.5rem] border border-white/5">
                <h3 className="text-2xl font-bold text-white mb-4">Innovation in Training</h3>
                <p className="text-slate-400 leading-relaxed">
                  As the media landscape shifted from print to digital, the SLPI transitioned with it. 
                  Today, we offer world-class workshops in AI journalism, data visualization, and 
                  cyber-security, ensuring our journalists are prepared for the future.
                </p>
              </div>
           </div>
        </section>

        {/* Meet the Mentors: Horizontal Scroll/Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-black text-white mb-12 flex items-center gap-4">
            The Leadership <span className="h-px bg-slate-800 flex-grow"></span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <div key={i} className="group flex flex-col items-center text-center">
                <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-[2rem]">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-sm font-bold text-emerald-400 uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="mt-20 py-20 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-[3rem] text-center px-12 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
           <h2 className="text-4xl md:text-5xl font-black text-white mb-6 relative z-10">Shape the Narrative.</h2>
           <p className="text-emerald-50 text-xl max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
             Join thousands of journalists who have redefined their careers with the SLPI Workshop Hub.
           </p>
           <Link href="/signup" className="relative z-10 bg-white text-[#0f172a] px-12 py-5 rounded-3xl font-black text-lg hover:bg-emerald-50 transition-all shadow-2xl active:scale-95 inline-block">
             Join the Hub
           </Link>
        </section>
      </div>

      <style jsx global>{`
        body { 
          background: #020617; 
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
