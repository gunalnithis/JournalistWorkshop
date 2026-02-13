"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { fetchAllTrainers, updateTrainer, uploadImage } from "../../../../../services/adminApi";

export default function EditTrainerPage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    bio: "",
    specialty: "",
    image: "",
  });

  useEffect(() => {
    const loadTrainer = async () => {
      try {
        setFetching(true);
        const trainers = await fetchAllTrainers();
        const trainer = trainers.find((t: any) => t._id === params.id);
        if (trainer) {
          setFormData({
            name: trainer.name,
            role: trainer.role,
            bio: trainer.bio,
            specialty: trainer.specialty,
            image: trainer.image,
          });
        } else {
          setError("Trainer not found");
        }
      } catch (err) {
        console.error("Failed to load trainer:", err);
        setError("Failed to load trainer details");
      } finally {
        setFetching(false);
      }
    };
    loadTrainer();
  }, [params.id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let imageUrl = formData.image;

      if (imageFile) {
        try {
          const uploadRes = await uploadImage(imageFile);
          imageUrl = uploadRes.imageUrl;
        } catch (uploadErr) {
          console.error("Image upload failed", uploadErr);
        }
      }

      await updateTrainer(params.id as string, { ...formData, image: imageUrl });
      router.push("/admin/trainers");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to update trainer");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/trainers" className="bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors">
          <span className="text-xl">⬅️</span>
        </Link>
        <h1 className="text-3xl font-black text-gray-800">Edit Faculty Profile</h1>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl border border-red-100 animate-shake">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-widest ml-1">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-widest ml-1">Professional Role</label>
              <input
                type="text"
                name="role"
                required
                value={formData.role}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-widest ml-1">Specialty</label>
              <input
                type="text"
                name="specialty"
                required
                value={formData.specialty}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-widest ml-1">Update Photo</label>
              <div className="relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl cursor-pointer file:hidden text-gray-500 font-medium"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400">📁</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-widest ml-1">Professional Biography</label>
            <textarea
              name="bio"
              required
              rows={5}
              value={formData.bio}
              onChange={handleChange}
              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all font-medium resize-none"
            />
          </div>

          <div className="pt-4 flex gap-4">
             <Link href="/admin/trainers" className="flex-grow py-5 rounded-[2rem] font-bold text-xl text-center bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all">
                Cancel
             </Link>
            <button
              type="submit"
              disabled={loading}
              className={`flex-[2] py-5 rounded-[2rem] font-black text-xl transition-all shadow-xl shadow-emerald-500/20 ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
