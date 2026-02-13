"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAllTrainers, deleteTrainer } from "../../../services/adminApi";
import { useRouter } from "next/navigation";

interface Trainer {
  _id: string;
  name: string;
  role: string;
  bio: string;
  specialty: string;
  image: string;
  createdBy: string;
}

export default function AdminTrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadTrainers();
  }, []);

  const loadTrainers = async () => {
    try {
      setLoading(true);
      const data = await fetchAllTrainers();
      setTrainers(data);
    } catch (error) {
      console.error("Failed to load trainers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this trainer?")) return;
    try {
      await deleteTrainer(id);
      loadTrainers();
    } catch (error: any) {
      alert(error.message || "Failed to delete trainer");
    }
  };

  const filteredTrainers = trainers.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-800">Faculty Management</h1>
          <p className="text-gray-500">Manage your world-class trainers and instructors.</p>
        </div>
        <Link
          href="/admin/trainers/create"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg flex items-center gap-2"
        >
          <span>👤+</span> Add Trainer
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search trainers by name, role, or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
      </div>

      {/* Trainers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrainers.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">No trainers found matching your search.</p>
          </div>
        ) : (
          filteredTrainers.map((trainer) => (
            <div key={trainer._id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={trainer.image || "https://via.placeholder.com/400?text=No+Image"}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <div className="flex gap-2 w-full">
                      <Link 
                        href={`/admin/trainers/edit/${trainer._id}`}
                        className="flex-grow bg-white/20 backdrop-blur-md text-white text-center py-2 rounded-lg font-bold hover:bg-white/40 transition-colors"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => handleDelete(trainer._id)}
                        className="flex-grow bg-red-500/80 backdrop-blur-md text-white py-2 rounded-lg font-bold hover:bg-red-600 transition-colors"
                      >
                        Delete
                      </button>
                   </div>
                </div>
              </div>
              <div className="p-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md mb-2 inline-block">
                  {trainer.specialty}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{trainer.name}</h3>
                <p className="text-gray-500 text-sm font-medium mb-4">{trainer.role}</p>
                <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                  {trainer.bio}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
