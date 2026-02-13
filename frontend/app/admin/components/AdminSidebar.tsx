"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminSidebar({
  adminRole,
}: {
  adminRole: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", href: "/admin", icon: "📊" },
    { name: "Workshops", href: "/admin/workshops", icon: "🎓" },
    { name: "Trainers", href: "/admin/trainers", icon: "👨‍🏫" },
    // Registrations visible for all roles; backend filters data per role
    { name: "Registrations", href: "/admin/registrations", icon: "📝" },
  ];

  // ============================================
  // SIDEBAR ROLE-BASED VISIBILITY LOGIC
  // ============================================
  // This section dynamically updates the menu items based on the admin's role.
  // Superadmins get access to both Coordinator 1 and Coordinator 2 details.
  if (adminRole === "superadmin") {
    menuItems.push(
      // Coordinator 1: Red indicator, links to filtered dashboard
      { name: "Coordinator 1", href: "/admin?role=coordinator1", icon: "🔴" },
      // Coordinator 2: Blue indicator, added to allow Superadmin to see C2 details
      { name: "Coordinator 2", href: "/admin?role=coordinator2", icon: "🔵" }
    );
    // Superadmin also manages the master user list
    menuItems.push({ name: "Users", href: "/admin/users", icon: "👥" });
  } else if (adminRole === "coordinator1") {
    // Individual Coordinator 1 sees ONLY their own data
    menuItems.push({ name: "Coordinator 1", href: "/admin?role=coordinator1", icon: "🔴" });
  } else if (adminRole === "coordinator2") {
    // Individual Coordinator 2 sees ONLY their own data
    menuItems.push({ name: "Coordinator 2", href: "/admin?role=coordinator2", icon: "🔵" });
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("adminRole");
    router.push("/admin/login");
  };

  return (
    <aside className="hidden lg:flex flex-col fixed top-16 left-0 z-40 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200">
      {/* Sidebar content */}
      <div className="flex flex-col justify-between h-full px-3 py-4">
        {/* Scrollable Menu */}
        <ul className="space-y-2 overflow-y-auto flex-1">
          {menuItems.map((item) => {
            // Enhanced isActive logic: Check if pathname AND search params match 
            // This ensures "/admin?role=coordinator1" is highlighted correctly
            const isMatch = pathname === item.href.split("?")[0];
            const hasSameQuery = item.href.includes("?") 
              ? typeof window !== "undefined" && window.location.search === item.href.substring(item.href.indexOf("?"))
              : typeof window !== "undefined" && window.location.search === "";
            
            const isActive = isMatch && hasSameQuery;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Footer / Logout Button */}
        <div className="mt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-base font-medium text-red-700 rounded-lg hover:bg-red-50 transition-colors"
          >
            <span className="mr-3 text-xl">🚪</span>
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}