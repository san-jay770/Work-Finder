import React, { useState } from 'react';
import {
  MapPin,
  Plus,
  Search,
  CheckCircle2,
  X,
  ToggleLeft,
  ToggleRight,
  Building,
  Navigation,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { PlatformLocation } from '../../types/admin';

export const AdminLocationsPage: React.FC = () => {
  const { locations, addLocation, toggleLocationStatus } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newLocName, setNewLocName] = useState('');
  const [newLocType, setNewLocType] = useState<PlatformLocation['type']>('District');
  const [newLocDistrict, setNewLocDistrict] = useState('Chennai');
  const [newLocPincode, setNewLocPincode] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredLocations = locations.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName.trim()) return;

    addLocation({
      name: newLocName.trim(),
      type: newLocType,
      district: newLocDistrict.trim(),
      state: 'Tamil Nadu',
      pincode: newLocPincode.trim() || undefined,
      isActive: true,
      jobCount: 0,
    });

    setToastMessage(`Location "${newLocName}" registered.`);
    setNewLocName('');
    setNewLocPincode('');
    setIsAddModalOpen(false);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Operational Locations">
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
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Geographic Operations Directory</h1>
            <p className="text-sm text-[#718078] mt-1">
              Configure supported districts, metropolitan clusters, and local search radiuses in Tamil Nadu
            </p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Region / City</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search location by city or district..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>
          <div className="text-xs font-semibold text-[#718078]">
            {filteredLocations.length} locations operational
          </div>
        </div>

        {/* Locations Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#17231D]">
              <thead className="bg-[#F7FAF8] text-xs font-semibold text-[#718078] uppercase tracking-wider border-b border-[#E1EAE5]">
                <tr>
                  <th className="px-6 py-4">Location Name</th>
                  <th className="px-6 py-4">Hierarchy Type</th>
                  <th className="px-6 py-4">District / State</th>
                  <th className="px-6 py-4">Pincode</th>
                  <th className="px-6 py-4">Active Jobs</th>
                  <th className="px-6 py-4">Marketplace Status</th>
                  <th className="px-6 py-4 text-right">Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1EAE5]">
                {filteredLocations.map((loc) => (
                  <tr key={loc.id} className="hover:bg-[#F7FAF8]/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <span className="font-semibold text-xs text-[#17231D]">{loc.name}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-700 text-xs font-semibold">
                        {loc.type}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-xs text-[#17231D]">
                      {loc.district}, <span className="text-[#718078]">{loc.state}</span>
                    </td>

                    <td className="px-6 py-4 font-mono text-xs text-[#718078]">{loc.pincode || '—'}</td>

                    <td className="px-6 py-4 font-semibold text-xs text-[#008C52]">{loc.jobCount} live jobs</td>

                    <td className="px-6 py-4">
                      {loc.isActive ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#E7F6EE] text-[#008C52]">
                          Active Region
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-500">
                          Inactive
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => toggleLocationStatus(loc.id)}
                        className="text-[#008C52] hover:opacity-80"
                      >
                        {loc.isActive ? (
                          <ToggleRight className="w-6 h-6 text-[#008C52] inline-block" />
                        ) : (
                          <ToggleLeft className="w-6 h-6 text-gray-400 inline-block" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Location Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#17231D]">Add New Location / Hub</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLocation} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">City or Locality Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tambaram / Thiruvanmiyur"
                  value={newLocName}
                  onChange={(e) => setNewLocName(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Type</label>
                  <select
                    value={newLocType}
                    onChange={(e) => setNewLocType(e.target.value as PlatformLocation['type'])}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  >
                    <option value="District">District</option>
                    <option value="City">City</option>
                    <option value="Town">Town</option>
                    <option value="Locality">Locality</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Parent District</label>
                  <input
                    type="text"
                    required
                    value={newLocDistrict}
                    onChange={(e) => setNewLocDistrict(e.target.value)}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Postal Pincode</label>
                <input
                  type="text"
                  placeholder="e.g. 600045"
                  value={newLocPincode}
                  onChange={(e) => setNewLocPincode(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
                >
                  Save Location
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
