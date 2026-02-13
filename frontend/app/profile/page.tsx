"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { fetchUserProfile } from "../../services/api";
import { mockLogout } from "../../utils/mockAuth.js";

/**
 * User Profile Page
 * Displays complete user profile information
 * Shows registered workshops
 * Accessible only to logged-in users
 */
interface RegisteredWorkshop {
  id: string;
  title: string;
  date?: string;
  time?: string;
  location?: string;
}

interface UserProfile {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  nic: string;
  workplace?: string;
  registeredWorkshops: RegisteredWorkshop[];
  createdAt?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await fetchUserProfile();
        if (profile) {
          // Ensure registeredWorkshops is always an array
          if (!Array.isArray(profile.registeredWorkshops)) {
             profile.registeredWorkshops = [];
          }
          setUserProfile(profile);
        } else {
          router.push("/login?redirect=/profile");
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
        router.push("/login?redirect=/profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  const handleLogout = async () => {
    try {
      await mockLogout();
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      setMessage("Logged out successfully");
      setTimeout(() => {
        router.push("/");
        router.refresh();
      }, 1000);
    } catch (error) {
      console.error("Logout error:", error);
      setMessage("Logout failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-t-4 border-blue-500 rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-b-4 border-emerald-500 rounded-full animate-spin-reverse"></div>
          </div>
          <p className="text-slate-400 text-lg tracking-widest uppercase">Loading Profile...</p>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return null; // Redirecting...
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 font-sans relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/10 blur-[100px] rounded-full mix-blend-screen"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 animate-fade-in">
        {/* Editorial Header */}
        <header className="mb-20 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-slate-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Journalist ID: #{userProfile.id}
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Portfolio</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Manage your professional identity, track your workshop progress, and access exclusive resources.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Digital ID Card */}
          <div className="lg:col-span-4 space-y-8">
            <div className="relative group perspective-1000">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl overflow-hidden">
                
                {/* ID Header */}
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center text-3xl shadow-inner">
                    {userProfile.name.charAt(0)}
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Status</div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-wide">
                      Active Member
                    </div>
                  </div>
                </div>

                {/* User Info */}
                <div className="space-y-6">
                  <div>
                    <label className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-2">Full Name</label>
                    <div className="text-xl font-bold text-white border-b border-white/5 pb-2">{userProfile.name}</div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-2">Email Address</label>
                    <div className="text-lg text-slate-300 border-b border-white/5 pb-2 break-all font-mono text-sm">{userProfile.email}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-2">NIC / ID</label>
                      <div className="text-base text-slate-300 border-b border-white/5 pb-2 font-mono">{userProfile.nic}</div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-2">Phone</label>
                      <div className="text-base text-slate-300 border-b border-white/5 pb-2 font-mono">{userProfile.phone}</div>
                    </div>
                  </div>
                  {userProfile.workplace && (
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-2">Organization</label>
                      <div className="text-lg text-slate-300 border-b border-white/5 pb-2">{userProfile.workplace}</div>
                    </div>
                  )}
                  {userProfile.createdAt && (
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-2">Member Since</label>
                      <div className="text-base text-slate-300 border-b border-white/5 pb-2 font-mono">
                        {new Date(userProfile.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="mt-10 pt-6 border-t border-white/5 flex gap-3">
                  <button 
                    onClick={handleLogout}
                    className="flex-1 px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-sm font-bold uppercase tracking-widest rounded-xl transition-all border border-red-500/20"
                  >
                    Logout
                  </button>
                  <button className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold uppercase tracking-widest rounded-xl transition-all border border-white/10">
                    Edit
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Mini-Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl backdrop-blur-sm hover:bg-slate-800/50 transition-colors">
                <div className="text-3xl font-black text-blue-400 mb-1">{userProfile.registeredWorkshops.length}</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Enrollments</div>
              </div>
              <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl backdrop-blur-sm hover:bg-slate-800/50 transition-colors">
                <div className="text-3xl font-black text-emerald-400 mb-1">0</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Certificates</div>
              </div>
            </div>
          </div>

          {/* Right Column: Workshop Journal */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">📚</span>
                Registered Workshops
              </h2>
              <Link href="/#workshops" className="text-xs font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors">
                Browse More →
              </Link>
            </div>

            <div className="space-y-4">
              {userProfile.registeredWorkshops && userProfile.registeredWorkshops.length > 0 ? (
                userProfile.registeredWorkshops.map((workshop) => (
                  <div 
                    key={workshop.id}
                    className="group relative bg-slate-900/40 border border-white/5 p-6 rounded-3xl hover:bg-slate-800/40 hover:border-blue-500/30 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                      {/* Date Badge */}
                      <div className="shrink-0 flex md:flex-col items-center justify-center w-full md:w-20 h-12 md:h-20 bg-slate-800/50 rounded-2xl border border-white/5 group-hover:border-blue-500/20 transition-colors text-center p-2">
                        {workshop.date ? (
                          <>
                            <span className="text-xs text-slate-500 uppercase font-bold block">
                              {new Date(workshop.date).toLocaleString('default', { month: 'short' })}
                            </span>
                            <span className="text-xl md:text-2xl font-black text-white block">
                              {new Date(workshop.date).getDate()}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-xs text-slate-500 uppercase font-bold">ID</span>
                            <span className="text-xl md:text-2xl font-black text-white">#{workshop.id.substring(0, 4)}</span>
                          </>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                           <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                             Confirmed
                           </span>
                           {workshop.time && (
                             <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-slate-700/50 text-slate-400 border border-white/5">
                               {workshop.time}
                             </span>
                           )}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {workshop.title}
                        </h3>
                        {workshop.location && (
                          <p className="text-sm text-slate-400 flex items-center gap-2 mb-1">
                            <span>📍</span> {workshop.location}
                          </p>
                        )}
                      </div>

                      {/* Action */}
                      <div className="shrink-0 w-full md:w-auto">
                        <button className="w-full px-5 py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all border border-white/10 group-hover:border-white/20">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-slate-900/20 border-2 border-dashed border-white/5 rounded-3xl">
                  <div className="text-6xl mb-6 opacity-20 grayscale">🎓</div>
                  <h3 className="text-xl font-bold text-white mb-2">No Active Enrollments</h3>
                  <p className="text-slate-400 max-w-sm mx-auto mb-8">
                    You haven't registered for any workshops yet. Start your journey today regarding modern journalism.
                  </p>
                  <Link 
                    href="/#workshops"
                    className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20"
                  >
                    Explore Workshops
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
