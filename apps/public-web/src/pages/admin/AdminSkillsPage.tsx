import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  X,
  Tag,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { PlatformSkill } from '../../types/admin';

export const AdminSkillsPage: React.FC = () => {
  const { skills, addSkill, updateSkill } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillGroup, setNewSkillGroup] = useState<PlatformSkill['group']>('Retail');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const groups = [
    'ALL',
    'Retail',
    'Hospitality',
    'Logistics',
    'Operations',
    'Programming',
    'Design',
    'Business',
    'Marketing',
    'Communication',
    'Finance',
  ];

  const filteredSkills = skills.filter((s) => {
    const matchesGroup = selectedGroup === 'ALL' || s.group === selectedGroup;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const handleCreateSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    addSkill({
      name: newSkillName.trim(),
      group: newSkillGroup,
      isActive: true,
      usageCount: 0,
    });

    setToastMessage(`Skill "${newSkillName}" registered.`);
    setNewSkillName('');
    setIsAddModalOpen(false);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const toggleSkillActive = (id: string, current: boolean) => {
    updateSkill(id, { isActive: !current });
  };

  return (
    <AdminLayout title="Skills Taxonomy">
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
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Skills & Competency Directory</h1>
            <p className="text-sm text-[#718078] mt-1">
              Standardized skill tags used across worker profiles and job posting requirement matching
            </p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill Tag</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {groups.map((grp) => (
              <button
                key={grp}
                onClick={() => setSelectedGroup(grp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedGroup === grp
                    ? 'bg-[#17231D] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredSkills.map((sk) => (
            <div
              key={sk.id}
              className="bg-white rounded-xl p-3 border border-[#E1EAE5] shadow-2xs hover:border-[#008C52]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#008C52] bg-[#F1FAF5] px-2 py-0.5 rounded-md">
                    {sk.group}
                  </span>
                  <button
                    onClick={() => toggleSkillActive(sk.id, sk.isActive)}
                    className="text-xs"
                    title={sk.isActive ? 'Active' : 'Disabled'}
                  >
                    {sk.isActive ? (
                      <ToggleRight className="w-5 h-5 text-[#008C52]" />
                    ) : (
                      <ToggleLeft className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                <h4 className="font-bold text-xs text-[#17231D] mt-2 line-clamp-1">{sk.name}</h4>
              </div>

              <div className="mt-3 pt-2 border-t border-[#E1EAE5] flex items-center justify-between text-[11px] text-[#718078]">
                <span>Usage</span>
                <span className="font-bold text-[#17231D]">{sk.usageCount} jobs</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Skill Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#17231D]">Add New Skill</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSkill} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Skill Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. POS Billing & Counter Sales"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Skill Category Group</label>
                <select
                  value={newSkillGroup}
                  onChange={(e) => setNewSkillGroup(e.target.value as PlatformSkill['group'])}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                >
                  <option value="Retail">Retail</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Operations">Operations</option>
                  <option value="Programming">Programming</option>
                  <option value="Design">Design</option>
                  <option value="Business">Business</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Communication">Communication</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
                >
                  Save Skill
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
