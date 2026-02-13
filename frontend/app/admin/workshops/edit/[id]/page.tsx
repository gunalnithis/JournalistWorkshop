"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { fetchAllWorkshops, updateWorkshop, uploadImage } from "../../../../../services/adminApi";

export default function EditWorkshopPage() {
  const router = useRouter();
  const params = useParams();
  const workshopId = params.id as string;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    instructor: "",
    maxParticipants: 50,
    category: "General",
    image: "",
    isActive: true,
    createdBy: "", // NEW
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Get logged-in admin role
  const adminRole =
    typeof window !== "undefined" ? localStorage.getItem("adminRole") : null;

  useEffect(() => {
    loadWorkshop();
  }, [workshopId]);

  const loadWorkshop = async () => {
    try {
      setLoading(true);
      const workshops = await fetchAllWorkshops();
      const workshop = workshops.find((w: any) => w._id === workshopId || w.id === workshopId);
      
      if (workshop) {
        // Role check: coordinators can only edit their own
        if (
          adminRole !== "superadmin" &&
          workshop.createdBy &&
          workshop.createdBy !== adminRole
        ) {
          alert("You are not allowed to edit this workshop.");
          router.push("/admin/workshops");
          return;
        }

        setFormData({
          title: workshop.title || "",
          description: workshop.description || "",
          date: workshop.date || "",
          time: workshop.time || "",
          location: workshop.location || "",
          instructor: workshop.instructor || "",
          maxParticipants: workshop.maxParticipants || 50,
          category: workshop.category || "General",
          image: workshop.image || "",
          isActive: workshop.isActive !== undefined ? workshop.isActive : true,
          createdBy: workshop.createdBy || "",
        });
      } else {
        alert("Workshop not found.");
        router.push("/admin/workshops");
      }
    } catch (err: any) {
      setError(err.message || "Failed to load workshop");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : type === "number"
          ? parseInt(value)
          : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      let imageUrl = formData.image;

      // Handle file upload if a new file is selected
      if (selectedFile) {
        setSaving(true);
        const uploadResult = await uploadImage(selectedFile);
        imageUrl = uploadResult.imageUrl;
      }

      const payload = { ...formData, image: imageUrl, createdBy: formData.createdBy || adminRole || "superadmin" };
      await updateWorkshop(workshopId, payload);
      router.push("/admin/workshops");
    } catch (err: any) {
      setError(err.message || "Failed to update workshop");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Edit Workshop</h1>

      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
            <input name="title" value={formData.title} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required rows={4} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
            <input name="location" value={formData.location} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Instructor</label>
            <input name="instructor" value={formData.instructor} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Max Participants</label>
            <input type="number" name="maxParticipants" value={formData.maxParticipants} onChange={handleChange} min={1} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="General">General</option>
              <option value="Reporting">Reporting</option>
              <option value="Digital Media">Digital Media</option>
              <option value="Photography">Photography</option>
              <option value="Audio">Audio</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Workshop Image</label>
            <input type="file" accept="image/*" onChange={(e) => { if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0]); }} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <p className="text-xs text-gray-500 mt-1">Leave empty to keep current image.</p>
          </div>
          <div className="md:col-span-2 flex items-center gap-3">
            <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="h-4 w-4" />
            <label className="text-sm font-semibold text-gray-700">Active (available for registration)</label>
          </div>
        </div>
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            {saving ? "Saving..." : "Update Workshop"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
