"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchAllRegistrations, exportRegistrationsPDF } from "../../../services/adminApi";

interface Registration {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    nic: string;
    workplace?: string;
  };
  workshop: {
    _id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    instructor: string;
  };
  registeredAt: string;
}

export default function RegistrationsPage() {
  const router = useRouter();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWorkshop, setSelectedWorkshop] = useState<string>("all");
  const [exporting, setExporting] = useState(false);
  const [workshops, setWorkshops] = useState<any[]>([]);

  useEffect(() => {
    loadRegistrations();
  }, []);

  const loadRegistrations = async () => {
    try {
      setLoading(true);
      const data = await fetchAllRegistrations();
      // Backend returns { success: true, users: [...] }
      // Convert into a flat list of "registration" entries for the UI.
      const users = data.users || [];
      const flatRegs: Registration[] = users.flatMap((u: any) =>
        (u.registeredWorkshops || []).map((w: any) => ({
          _id: `${u._id}-${w._id}`,
          user: {
            _id: u._id,
            name: u.name,
            email: u.email,
            phone: u.phone,
            nic: u.nic,
            workplace: u.workplace,
          },
          workshop: {
            _id: w._id,
            title: w.title,
            date: w.date,
            time: w.time,
            location: w.location,
            instructor: w.instructor,
          },
          registeredAt: u.updatedAt || u.createdAt || new Date().toISOString(),
        }))
      );

      setRegistrations(flatRegs);
      
      // Extract unique workshops for filter
      const uniqueWorkshops = Array.from(
        new Map(
          flatRegs.map((reg: Registration) => [
            reg.workshop._id,
            reg.workshop,
          ])
        ).values()
      );
      setWorkshops(uniqueWorkshops);
    } catch (error) {
      console.error("Failed to load registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to derive gender from NIC (duplicated from backend logic to avoid N+1 API calls)
  const getGenderFromNIC = (nic: string) => {
    if (!nic) return "unknown";
    
    nic = nic.toString().trim().toUpperCase();
    let days = 0;

    // Old NIC format (9 digits + V/X)
    if (nic.length === 10) {
      days = parseInt(nic.substring(2, 5));
    } 
    // New NIC format (12 digits)
    else if (nic.length === 12) {
      days = parseInt(nic.substring(4, 7));
    }

    // In SL NIC: Days > 500 means Female
    if (days > 500) {
      return "Female";
    } else if (days > 0 && days < 367) {
      return "Male";
    }
    
    return "unknown";
  };

  const handleExportPDF = async () => {
    try {
      setExporting(true);
      const workshopId = selectedWorkshop !== "all" ? selectedWorkshop : null;
      await exportRegistrationsPDF(workshopId);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to export PDF";
      alert(message);
    } finally {
      setExporting(false);
    }
  };

  const filteredRegistrations = registrations.filter((reg) => {
    const matchesSearch =
      reg.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.workshop.title.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesWorkshop =
      selectedWorkshop === "all" || reg.workshop._id === selectedWorkshop;

    return matchesSearch && matchesWorkshop;
  });

  // Group by workshop
  const groupedByWorkshop = filteredRegistrations.reduce((acc, reg) => {
    const workshopId = reg.workshop._id;
    if (!acc[workshopId]) {
      acc[workshopId] = {
        workshop: reg.workshop,
        registrations: [],
      };
    }
    acc[workshopId].registrations.push(reg);
    return acc;
  }, {} as Record<string, { workshop: any; registrations: Registration[] }>);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Workshop Registrations</h1>
        <button
          onClick={handleExportPDF}
          disabled={exporting}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
        >
          <span>📄</span>
          {exporting ? "Exporting..." : "Export PDF"}
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by user name, email, or workshop title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
          />
          <select
            value={selectedWorkshop}
            onChange={(e) => setSelectedWorkshop(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Workshops</option>
            {workshops.map((workshop) => (
              <option key={workshop._id} value={workshop._id}>
                {workshop.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Workshop-wise View */}
      <div className="space-y-6">
        {Object.keys(groupedByWorkshop).length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-500">No registrations found</p>
          </div>
        ) : (
          Object.values(groupedByWorkshop).map((group) => (
            <div key={group.workshop._id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-4 text-white">
                <h2 className="text-xl font-bold">{group.workshop.title}</h2>
                <p className="text-sm text-blue-100 mt-1">
                  {group.workshop.date} @ {group.workshop.time} • {group.workshop.location} •{" "}
                  {group.workshop.instructor}
                </p>
                <p className="text-sm text-blue-100 mt-1">
                  {group.registrations.length} registration(s)
                </p>
                <div className="flex gap-4 mt-2 text-xs bg-white/20 p-2 rounded inline-block">
                  <span className="font-semibold">
                    Male: {group.registrations.filter(r => getGenderFromNIC(r.user.nic) === "Male").length}
                  </span>
                  <span className="font-semibold">
                    Female: {group.registrations.filter(r => getGenderFromNIC(r.user.nic) === "Female").length}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        NIC/ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Workplace
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Registered At
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {group.registrations.map((reg) => (
                      <tr key={reg._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {reg.user.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{reg.user.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {reg.user.phone}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {reg.user.nic}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {reg.user.workplace || "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(reg.registeredAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      <div className="mt-6 bg-gray-50 rounded-xl p-4">
        <p className="text-sm text-gray-600">
          Total registrations: <span className="font-semibold">{filteredRegistrations.length}</span>
        </p>
      </div>
    </div>
  );
}
