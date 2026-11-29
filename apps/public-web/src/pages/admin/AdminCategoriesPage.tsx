import React, { useState } from 'react';
import {
  FolderTree,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  X,
  Briefcase,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { PlatformCategory } from '../../types/admin';

export const AdminCategoriesPage: React.FC = () => {
  const { categories, addCategory, toggleCategoryStatus } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    addCategory({
      name: newCatName.trim(),
      description: newCatDesc.trim() || 'General employment category',
      isActive: true,
      displayOrder: categories.length + 1,
      jobCount: 0,
      icon: 'Briefcase',
    });

    setToastMessage(`Category "${newCatName}" created successfully.`);
    setNewCatName('');
    setNewCatDesc('');
    setIsAddModalOpen(false);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Job Categories">
      <div className="space-y-6">
        {/* Toast */}
        {toastMessage && (
          <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-sm font-semibold flex items-center justify-between shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#008C52]" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-[#008C52]">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Marketplace Job Categories</h1>
            <p className="text-sm text-[#718078] mt-1">
              Configure industry taxonomies, browsing categories, and role classification for JobNest
            </p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search categories by name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>
          <div className="text-xs font-semibold text-[#718078]">
            {filteredCategories.length} categories active
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs flex flex-col justify-between hover:border-[#008C52]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center font-bold">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <button
                    onClick={() => toggleCategoryStatus(cat.id)}
                    className="flex items-center gap-1 text-xs font-semibold"
                  >
                    {cat.isActive ? (
                      <span className="text-[#008C52] flex items-center gap-1">
                        <ToggleRight className="w-6 h-6" /> Active
                      </span>
                    ) : (
                      <span className="text-gray-400 flex items-center gap-1">
                        <ToggleLeft className="w-6 h-6" /> Disabled
                      </span>
                    )}
                  </button>
                </div>

                <h3 className="font-bold text-[#17231D] text-base mt-3">{cat.name}</h3>
                <p className="text-xs text-[#718078] mt-1 leading-relaxed">{cat.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E1EAE5] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#17231D]">{cat.jobCount} Active Jobs</span>
                <span className="text-[#718078]">Order: #{cat.displayOrder}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Category Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#17231D]">Create New Job Category</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Category Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cloud Kitchens & Catering"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Category Description</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of the types of positions included..."
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
                >
                  Save Category
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold rounded-xl text-[#17231D]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
