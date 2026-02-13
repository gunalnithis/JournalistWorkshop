"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { 
  fetchAdminStats, 
  fetchWorkshopsByRole, 
  fetchWorkshopDetailStats 
} from "../../services/adminApi";

interface WorkshopStats {
  _id: string;
  title: string;
  totalRegistrations: number;
  maleCount: number;
  femaleCount: number;
  registeredUsers: { name: string; email: string; gender: string }[];
}

interface DashboardStats {
  totalWorkshops: number;
  upcomingWorkshops: number;
  totalUsers: number;
  totalRegistrations: number;
}

export default function AdminDashboard({ forcedRole }: { forcedRole?: string }) {
  const searchParams = useSearchParams();
  const selectedRole = forcedRole || searchParams.get("role"); // coordinator1 or coordinator2
  
  const [stats, setStats] = useState<DashboardStats>({
    totalWorkshops: 0,
    upcomingWorkshops: 0,
    totalUsers: 0,
    totalRegistrations: 0,
  });
  const [loading, setLoading] = useState(true);
  const [adminRole, setAdminRole] = useState<string | null>(null);
  const [coordinatorWorkshops, setCoordinatorWorkshops] = useState<WorkshopStats[]>([]);
  const [summaries, setSummaries] = useState<{ role: string, workshops: number, registrations: number }[]>([]);

  useEffect(() => {
    const roleFromStorage = typeof window !== "undefined" ? localStorage.getItem("adminRole") : null;
    setAdminRole(roleFromStorage);

    const loadData = async () => {
      try {
        setLoading(true);
        // Load general stats
        const data = await fetchAdminStats();
        setStats(data);

        // =========================================================================
        // COORDINATOR 2 INTEGRATION: Superadmin Dual-Summary Logic
        // =========================================================================
        // When a Superadmin views the main dashboard (no role filter selected),
        // we dynamically fetch and display summaries for BOTH Coordinator 1
        // and Coordinator 2 to provide a unified overview of all activities.
        // =========================================================================
        if (roleFromStorage === "superadmin" && !selectedRole) {
          const roles = ["coordinator1", "coordinator2"];
          
          const summaryResults = await Promise.allSettled(roles.map(async (role) => {
            const workshops = await fetchWorkshopsByRole(role);
            // Dynamic calculation using the 'registeredCount' field from backend aggregate
            const totalRegs = workshops.reduce((sum: number, w: any) => sum + (w.registeredCount || 0), 0);
            return { 
              role, 
              workshops: workshops.length, 
              registrations: totalRegs 
            };
          }));

          const summaryData = summaryResults
            .filter((res): res is PromiseFulfilledResult<any> => res.status === "fulfilled")
            .map(res => res.value);
            
          setSummaries(summaryData);
        }

        // Load coordinator specific workshops if role is selected
        if (selectedRole) {
          const workshops = await fetchWorkshopsByRole(selectedRole);
          
          // Fetch detailed stats for each workshop
          const detailedWorkshops = await Promise.all(
            workshops.map(async (w: any) => {
              const res = await fetchWorkshopDetailStats(w._id);
              return { ...res, _id: w._id, title: w.title };
            })
          );
          setCoordinatorWorkshops(detailedWorkshops);
        } else {
          setCoordinatorWorkshops([]);
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedRole]);

  const statCards = [
    {
      title: "Total Workshops",
      value: stats.totalWorkshops,
      icon: "🎓",
      color: "blue",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      title: "Upcoming Workshops",
      value: stats.upcomingWorkshops,
      icon: "📅",
      color: "green",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "purple",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      title: "Total Registrations",
      value: stats.totalRegistrations,
      icon: "📝",
      color: "orange",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">
        {selectedRole 
          ? `${selectedRole === "coordinator1" ? "Coordinator 1" : selectedRole === "coordinator2" ? "Coordinator 2" : selectedRole} Overview` 
          : "Dashboard Overview"}
      </h1>

      {/* Stats Cards - Only show on main dashboard or for superadmin */}
      {!selectedRole && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card) => (
              <div
                key={card.title}
                className={`${card.bgColor} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium mb-1">
                      {card.title}
                    </p>
                    <p className={`text-3xl font-bold ${card.textColor}`}>
                      {card.value}
                    </p>
                  </div>
                  <div className="text-4xl">{card.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Coordinators Summary View for Superadmin */}
          {adminRole === "superadmin" && summaries.length > 0 && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Coordinators Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {summaries.map((s) => (
                  <div key={s.role} className="bg-white rounded-xl shadow-md border-l-4 border-blue-600 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-gray-700">
                        {s.role === "coordinator1" ? "🔴 Coordinator 1" : "🔵 Coordinator 2"}
                      </h3>
                      <a 
                        href={`/admin?role=${s.role}`}
                        className="text-blue-600 text-sm font-semibold hover:underline"
                      >
                        View Full Details →
                      </a>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-xs text-blue-600 font-bold uppercase">Workshops</p>
                        <p className="text-2xl font-black text-blue-800">{s.workshops}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <p className="text-xs text-green-600 font-bold uppercase">Registrations</p>
                        <p className="text-2xl font-black text-green-800">{s.registrations}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Coordinator Workshops Section */}
      {selectedRole && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-700">Workshops Managed</h2>
          {coordinatorWorkshops.length === 0 ? (
            <p className="text-gray-500 italic">No workshops created by this coordinator.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {coordinatorWorkshops.map((workshop) => (
                <div key={workshop._id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                  <div className="p-6 bg-gray-50 border-b border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <h3 className="text-xl font-bold text-gray-800">{workshop.title}</h3>
                      <div className="flex gap-4">
                        <div className="text-center bg-blue-100 px-4 py-2 rounded-lg">
                          <p className="text-xs text-blue-600 font-bold uppercase">Total</p>
                          <p className="text-xl font-black text-blue-800">{workshop.totalRegistrations}</p>
                        </div>
                        <div className="text-center bg-indigo-100 px-4 py-2 rounded-lg">
                          <p className="text-xs text-indigo-600 font-bold uppercase">Male</p>
                          <p className="text-xl font-black text-indigo-800">{workshop.maleCount}</p>
                        </div>
                        <div className="text-center bg-pink-100 px-4 py-2 rounded-lg">
                          <p className="text-xs text-pink-600 font-bold uppercase">Female</p>
                          <p className="text-xl font-black text-pink-800">{workshop.femaleCount}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Registered Participants</h4>
                    {workshop.registeredUsers.length === 0 ? (
                      <p className="text-sm text-gray-400 italic">No registrations yet.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="text-gray-400 border-b border-gray-100">
                              <th className="pb-2 font-medium">Name</th>
                              <th className="pb-2 font-medium">Email</th>
                              <th className="pb-2 font-medium">Gender</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50">
                            {workshop.registeredUsers.map((user, idx) => (
                              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 font-medium text-gray-700">{user.name}</td>
                                <td className="py-3 text-gray-600">{user.email}</td>
                                <td className="py-3">
                                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                    user.gender === 'Male' ? 'bg-blue-100 text-blue-700' : 
                                    user.gender === 'Female' ? 'bg-pink-100 text-pink-700' : 'bg-gray-100 text-gray-700'
                                  }`}>
                                    {user.gender}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick Actions - Only show on main dashboard or for superadmin */}
      {!selectedRole && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div
            className={
              adminRole === "superadmin"
                ? "grid grid-cols-1 md:grid-cols-3 gap-4"
                : "grid grid-cols-1 gap-4"
            }
          >
            <a
              href="/admin/workshops/create"
              className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <span className="text-2xl mr-3">➕</span>
              <span className="font-medium text-gray-700">Create Workshop</span>
            </a>

            {adminRole === "superadmin" && (
              <>
                <a
                  href="/admin/users"
                  className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <span className="text-2xl mr-3">👥</span>
                  <span className="font-medium text-gray-700">View Users</span>
                </a>
                <a
                  href="/admin/registrations"
                  className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  <span className="text-2xl mr-3">📝</span>
                  <span className="font-medium text-gray-700">
                    View Registrations
                  </span>
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
