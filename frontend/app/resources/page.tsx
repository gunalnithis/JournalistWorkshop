"use client";

export default function ResourcesPage() {
  const resourceCards = [
    {
      title: "Journalism Best Practices",
      description: "A comprehensive guide on ethics, source protection, and investigative methods.",
      icon: "📖",
      gradient: "from-blue-500 to-cyan-400",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800&h=450"
    },
    {
      title: "Video & Multimedia Tutorials",
      description: "Learn professional video editing, digital storytelling, and cinematography techniques.",
      icon: "🎥",
      gradient: "from-rose-500 to-orange-400",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=800&h=450"
    },
    {
      title: "Legal Guide for Journalists",
      description: "Understand your rights, libel laws, freedom of information acts, and international press laws.",
      icon: "⚖️",
      gradient: "from-violet-500 to-purple-400",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800&h=450"
    },
    {
       title: "Digital Security & Safety",
       description: "Protect your data, sources, and yourself in high-risk environments and online spaces.",
       icon: "🔐",
       gradient: "from-emerald-500 to-teal-400",
       image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=450"
    }
  ];

  const quickLinks = [
    { name: "News Feeds", icon: "📰" },
    { name: "Ethics Code", icon: "🛡️" },
    { name: "Fact Check Tools", icon: "🔍" },
    { name: "Community Forum", icon: "💬" },
    { name: "Style Guide", icon: "🖋️" },
    { name: "Research Archive", icon: "🗄️" }
  ];

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Hero Header */}
      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-slate-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Knowledge Library
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Learning{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
              Resources
            </span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Empowering journalists with the tools, guides, and knowledge needed for excellence in the digital age.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl font-black text-white">Featured Guides</h2>
          <div className="h-px bg-slate-800 flex-grow"></div>
          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
            {resourceCards.length} Resources
          </div>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {resourceCards.map((res, i) => (
            <div
              key={i}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/5"
            >
              {/* Image Section */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={res.image}
                  alt={res.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                <div className={`absolute top-4 left-4 bg-gradient-to-r ${res.gradient} w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-xl`}>
                  {res.icon}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {res.title}
                </h3>
                <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                  {res.description}
                </p>
                <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-white text-sm font-semibold hover:bg-emerald-500/20 hover:border-emerald-500/30 hover:text-emerald-400 transition-all duration-300">
                  Explore
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links Section */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-black text-white">Expert Tools</h2>
            <div className="h-px bg-slate-800 flex-grow"></div>
            <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
              Archives
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="group flex flex-col items-center gap-4 p-6 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-white/5 hover:border-emerald-500/20 hover:bg-emerald-500/5 transition-all duration-300"
              >
                <span className="text-4xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {link.icon}
                </span>
                <span className="font-semibold text-slate-300 group-hover:text-emerald-400 text-center text-sm transition-colors">
                  {link.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Pro Tip Section */}
        <div className="relative rounded-2xl overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-violet-600/20 backdrop-blur-sm"></div>
          <div className="absolute inset-0 border border-white/10 rounded-2xl"></div>
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>

          <div className="relative z-10 p-10 flex flex-col md:flex-row items-center gap-8">
            <div className="text-6xl">💡</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Did you know?</h3>
              <p className="text-slate-300 text-lg max-w-2xl">
                Registered users get access to exclusive workshops and personalized certificates.
                Sign up today to track your progress and download certificates!
              </p>
            </div>
            <a
              href="/signup"
              className="ml-auto px-8 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-bold hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/20 whitespace-nowrap"
            >
              Sign Up Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
