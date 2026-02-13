"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { fetchUserProfile, logoutUser } from "../../services/api.js";

/**
 * Header Component
 * Navigation bar with logo, menu links, and user profile section
 */
export default function Header() {
  const pathname = usePathname();
  
  // Hide header on admin pages
  if (pathname?.startsWith("/admin")) return null;

  const [menuOpen, setMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const profileRef = useRef(null);

  // Fetch user profile on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const profile = await fetchUserProfile();
        setUserProfile(profile);
      } catch (error) {
        console.error("Failed to load profile", error);
        setUserProfile(null);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      setUserProfile(null);
      setProfileOpen(false);
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  // Get user initials
  const getInitials = (name) => {
    return name
      ? name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "U";
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-bold text-xl">WB</span>
            </div>
            <span className="hidden sm:inline font-bold text-lg text-gray-800 tracking-tight group-hover:text-green-700 transition-colors">
              SLPI Workshop Hub
            </span>
          </Link>

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex gap-8 items-center">
            {["Workshops", "Upcoming", "Trainers", "Resources", "About"].map((item) => (
              <Link
                key={item}
                href={item === "Workshops" ? "/#workshops" : `/${item.toLowerCase()}`}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Right Section: Auth & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Desktop Auth Section */}
            <div className="hidden md:flex items-center gap-4">
              {loading ? (
                // Loading Placeholder
                <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
              ) : userProfile ? (
                // Logged In: Profile Dropdown
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    <div className="flex flex-col items-end text-sm mr-1">
                      <span className="font-semibold text-gray-700">{userProfile.name?.split(' ')[0]}</span>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-sm hover:shadow-md transition-shadow">
                      {getInitials(userProfile.name)}
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {profileOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 divide-y divide-gray-100 transform origin-top-right transition-all animate-in fade-in slide-in-from-top-2">
                       <div className="px-4 py-3">
                        <p className="text-sm text-gray-500">Signed in as</p>
                        <p className="text-sm font-bold text-gray-900 truncate">{userProfile.email}</p>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/profile"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          My Profile
                        </Link>
                        <Link
                          href="#my-workshops"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                          </svg>
                          My Workshops
                        </Link>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Logged Out: Action Buttons
                <div className="flex items-center gap-3">
                  <Link
                    href="/login"
                    className="text-gray-600 hover:text-green-600 font-medium px-3 py-2 transition-colors"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-medium transition-colors shadow-sm hover:shadow-md"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 focus:outline-none p-2 rounded-md hover:bg-gray-100"
            >
              <div
                className={`w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              ></div>
              <div
                className={`w-6 h-0.5 bg-gray-800 transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
              ></div>
              <div
                className={`w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              ></div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden py-4 px-2 space-y-3 bg-white border-t border-gray-100 animate-in slide-in-from-top-5">
            {["Workshops", "Upcoming", "Trainers", "Resources", "About"].map((item) => (
              <Link
                key={item}
                href={item === "Workshops" ? "/#workshops" : `/${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-600 hover:text-green-600 hover:bg-green-50 font-medium py-2 px-4 rounded-lg transition-colors"
              >
                {item}
              </Link>
            ))}
            
            <div className="border-t border-gray-100 pt-3 mt-2">
              {userProfile ? (
                 <>
                   <div className="px-4 py-2 flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                        {getInitials(userProfile.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{userProfile.name}</p>
                        <p className="text-xs text-gray-500">{userProfile.email}</p>
                      </div>
                   </div>
                   <Link
                      href="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="block text-gray-600 hover:text-green-600 font-medium py-2 px-4 rounded-lg"
                    >
                      My Profile
                    </Link>
                   <button
                      onClick={() => {
                        handleLogout();
                        setMenuOpen(false);
                      }}
                      className="w-full text-left text-red-600 hover:bg-red-50 font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Sign Out
                    </button>
                 </>
              ) : (
                <div className="flex flex-col gap-2 px-2">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-center text-gray-600 hover:text-green-600 font-medium py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-center bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg shadow-sm"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
