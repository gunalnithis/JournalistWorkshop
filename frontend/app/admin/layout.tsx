"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import AdminSidebar from "./components/AdminSidebar";
import AdminTopbar from "./components/AdminTopbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [adminRole, setAdminRole] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const adminToken = localStorage.getItem("adminToken");
      const adminEmail = localStorage.getItem("adminEmail");
      
      if (!adminToken || !adminEmail) {
        // No token = Not authenticated
        if (pathname !== "/admin/login") {
          router.push("/admin/login");
        } else {
          setLoading(false);
        }
        return;
      }

      // Restore role from localStorage if available (fast path)
      const cachedRole = localStorage.getItem("adminRole");
      if (cachedRole) {
        setAdminRole(cachedRole);
        setIsAuthenticated(true);
        setLoading(false);
      }

      // Verify session with backend (robust path)
      try {
        const { fetchCurrentAdmin } = await import("../../services/adminApi");
        const result = await fetchCurrentAdmin();
        
        if (result && result.success) {
          setIsAuthenticated(true);
          setAdminRole(result.admin.role);
          // Sync localStorage
          localStorage.setItem("adminRole", result.admin.role);
        } else {
          // Token invalid or expired
          throw new Error("Session expired");
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        // Clear stale data
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminEmail");
        localStorage.removeItem("adminRole");
        router.push("/admin/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router, pathname]);

  // Don't show layout on login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminTopbar />
      <div className="flex">
        <AdminSidebar adminRole={adminRole} /> {/* PASS role */}
        <main className="flex-1 p-4 lg:p-6 lg:ml-64 mt-16 lg:mt-0">
          {children}
        </main>
      </div>
    </div>
  );
}
