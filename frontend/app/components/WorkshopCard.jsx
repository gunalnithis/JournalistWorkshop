"use client";
import { useState, useEffect } from "react";
import RegisterModal from "./RegisterModal";
import { cancelWorkshop, fetchWorkshopStats } from "../../services/api.js";

/**
 * @typedef {Object} Workshop
 * @property {string|number} [id]
 * @property {string} title
 * @property {string} date
 * @property {string} time
 * @property {string} trainer
 * @property {string} [image]
 * @property {string} description
 * @property {boolean} isActive
 * @property {Array<{type: string, name: string, url: string}>} [resources]
 */

/**
 * @typedef {Object} UserProfile
 * @property {string|number} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} [workplace]
 * @property {(string|number)[]} [registeredWorkshops]
 */

/**
 * @param {{
 *   workshop: Workshop,
 *   isRegistered: boolean,
 *   userProfile: UserProfile | null,
 *   onRegistrationSuccess: (id: string) => void,
 *   onCancellationSuccess: (id: string) => void,
 *   onError: (message: string, type?: string) => void,
 *   onLoginRequired: () => void
 * }} props
 */
export default function WorkshopCard({
  workshop,
  isRegistered = false,
  userProfile = null,
  onRegistrationSuccess,
  onCancellationSuccess,
  onError,
  onLoginRequired,
}) {
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [canceling, setCanceling] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      const workshopId = workshop.id || workshop._id?.toString() || workshop._id;
      if (workshopId) {
        const data = await fetchWorkshopStats(workshopId);
        setStats(data);
      }
    };
    loadStats();
  }, [workshop.id, workshop._id, isRegistered]);

  const handleRegisterClick = () => {
    if (!userProfile) {
      onError?.("Please sign in to register", "info");
      onLoginRequired?.();
      return;
    }
    setShowForm(true);
  };

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel?")) return;
    setCanceling(true);
    try {
      if (!userProfile?.email) {
        onError?.("User profile not found. Please sign in again.");
        return;
      }
      let workshopId = workshop._id?.toString() || workshop.id?.toString();
      await cancelWorkshop({ email: userProfile.email, workshopId });
      onCancellationSuccess?.();
    } catch (error) {
      onError?.(error.message || "Failed to cancel registration");
    } finally {
      setCanceling(false);
    }
  };

const getFullImageUrl = (imagePath) => {
    if (!imagePath) return "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800&h=400";
    if (imagePath.startsWith("http")) return imagePath;

    // Handle relative uploads from our backend
    const backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5000";
    return `${backendUrl}${imagePath}`;
  };

  return (
    <>
      <div className="group relative bg-slate-900/40 rounded-[2rem] overflow-hidden border border-white/5 hover:border-emerald-500/30 transition-all duration-500 shadow-2xl backdrop-blur-xl flex flex-col h-full">
        {/* Image Section */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={getFullImageUrl(workshop.image)}
            alt={workshop.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
          
          {/* Status & Category Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {workshop.category && (
              <span className="px-3 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest shadow-lg">
                {workshop.category}
              </span>
            )}
            {isRegistered && (
              <span className="px-3 py-1 rounded-lg bg-blue-500/20 backdrop-blur-md border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest shadow-lg">
                ✓ Enrolled
              </span>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 flex flex-col flex-grow">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
              {workshop.title}
            </h2>
            {workshop.createdBy === "coordinator1" && (
              <span className="text-[10px] font-black bg-red-500/10 text-red-500 border border-red-500/20 px-2 py-0.5 rounded uppercase">C1</span>
            )}
            {workshop.createdBy === "coordinator2" && (
              <span className="text-[10px] font-black bg-blue-500/10 text-blue-500 border border-blue-500/20 px-2 py-0.5 rounded uppercase">C2</span>
            )}
          </div>

          <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
            {workshop.description || "Master advanced journalism techniques with expert mentors in this intensive masterclass."}
          </p>

          {/* Stats Section */}
          {stats && (
            <div className="mb-6 grid grid-cols-2 gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Registrations</span>
                <span className="text-lg font-black text-emerald-400">{stats.totalRegistrations}</span>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-3">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">M / F Mix</span>
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mt-1">
                  <span className="text-blue-400">{stats.maleCount}</span> : <span className="text-pink-400">{stats.femaleCount}</span>
                </span>
              </div>
            </div>
          )}

          {/* Details */}
          <div className="space-y-3 mb-8 text-sm flex-grow">
            <div className="flex items-center gap-3 text-slate-400">
              <span className="w-5 h-5 flex items-center justify-center bg-white/5 rounded-md text-emerald-400">📅</span>
              <span className="font-medium text-slate-300">{workshop.date}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="w-5 h-5 flex items-center justify-center bg-white/5 rounded-md text-emerald-400">🕐</span>
              <span className="font-medium text-slate-300">{workshop.time}</span>
            </div>
            {workshop.location && (
              <div className="flex items-center gap-3 text-slate-400">
                <span className="w-5 h-5 flex items-center justify-center bg-white/5 rounded-md text-emerald-400">📍</span>
                <span className="font-medium text-slate-300 truncate">{workshop.location}</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-slate-400">
              <span className="w-5 h-5 flex items-center justify-center bg-white/5 rounded-md text-emerald-400">👤</span>
              <span className="font-medium text-slate-300 truncate">{workshop.trainer || workshop.instructor || "Sarah Johnson"}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-auto">
            {!isRegistered ? (
              <button
                onClick={handleRegisterClick}
                className="flex-[2] bg-white text-black font-black py-4 rounded-2xl hover:bg-emerald-500 hover:text-white transition-all transform active:scale-95 shadow-xl"
              >
                Enroll Now
              </button>
            ) : (
              <button
                onClick={handleCancel}
                disabled={canceling}
                className="flex-[2] bg-red-500/10 border border-red-500/20 text-red-500 font-black py-4 rounded-2xl hover:bg-red-500 hover:text-white transition-all transform active:scale-95"
              >
                {canceling ? "Processing..." : "Withdraw"}
              </button>
            )}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex-1 bg-white/5 border border-white/10 text-white font-black py-4 rounded-2xl hover:bg-white/10 transition-all"
            >
              Details
            </button>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-[#020617]/90 backdrop-blur-md flex items-center justify-center z-50 p-6 animate-in fade-in zoom-in duration-300">
          <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl shadow-emerald-500/10">
            {/* Header */}
            <div className="p-8 border-b border-white/10 flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-black text-white mb-2">{workshop.title}</h2>
                <p className="text-emerald-400 font-bold uppercase tracking-widest text-xs">Led by {workshop.trainer || workshop.instructor || "Sarah Johnson"}</p>
              </div>
              <button onClick={() => setShowDetails(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 text-white transition-all">✕</button>
            </div>
            
            {/* Scrollable Content */}
            <div className="p-8 overflow-y-auto custom-scrollbar">
              <div className="mb-8">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Briefing</h3>
                <p className="text-slate-300 leading-relaxed text-lg">{workshop.description || "Master advanced journalism techniques with expert mentors in this intensive masterclass."}</p>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Schedule</p>
                  <p className="text-white font-bold">{workshop.date} @ {workshop.time}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Venue</p>
                  <p className="text-white font-bold truncate">{workshop.location || "Hybrid Session"}</p>
                </div>
              </div>

              {/* Resources */}
              {workshop.resources && workshop.resources.length > 0 && (
                <div>
                   <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Access Materials ({workshop.resources.length})</h3>
                   <div className="space-y-3">
                     {workshop.resources.map((res, i) => (
                       <a key={i} href={res.url} target="_blank" className="flex items-center gap-4 p-4 bg-white/5 hover:bg-emerald-500/10 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-all group">
                         <span className="text-2xl">{res.type === 'pdf' ? '📄' : res.type === 'video' ? '🎥' : '🔗'}</span>
                         <div className="flex-grow">
                           <p className="text-white font-bold group-hover:text-emerald-400 transition-colors">{res.name}</p>
                           <p className="text-xs text-slate-500 uppercase font-black">{res.type}</p>
                         </div>
                         <span className="text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                       </a>
                     ))}
                   </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-8 border-t border-white/10 flex gap-4 bg-slate-900/50 backdrop-blur-xl">
               {!isRegistered ? (
                 <button onClick={() => { setShowDetails(false); handleRegisterClick(); }} className="flex-1 bg-emerald-600 text-white font-black py-4 rounded-2xl hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-600/20">Enroll Now</button>
               ) : (
                 <button onClick={() => { setShowDetails(false); handleCancel(); }} className="flex-1 bg-red-600 text-white font-black py-4 rounded-2xl hover:bg-red-500 transition-all">Withdraw</button>
               )}
               <button onClick={() => setShowDetails(false)} className="px-8 py-4 bg-white/5 text-white font-black rounded-2xl hover:bg-white/10">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {showForm && (
        <RegisterModal
          workshop={workshop}
          userProfile={userProfile}
          onClose={() => setShowForm(false)}
          onRegistrationSuccess={() => {
            setShowForm(false);
            onRegistrationSuccess?.();
          }}
          onError={onError}
        />
      )}
    </>
  );
}
