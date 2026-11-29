import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Filter,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserX,
  Eye,
  Clock,
  MapPin,
  GraduationCap,
  Briefcase,
  AlertCircle,
  X,
  FileCheck2,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { ManagedWorker } from '../../types/admin';

export const AdminWorkersPage: React.FC = () => {
  const { workerId } = useParams<{ workerId?: string }>();
  const navigate = useNavigate();
  const { workers, suspendWorker, restoreWorker } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'SUSPENDED'>('ALL');
  const [prefFilter, setPrefFilter] = useState<'ALL' | 'Part-Time' | 'Full-Time'>('ALL');

  const [selectedWorker, setSelectedWorker] = useState<ManagedWorker | null>(
    workerId ? workers.find((w) => w.id === workerId) || null : null
  );

  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [suspensionReason, setSuspensionReason] = useState('Repeated absence on confirmed work shifts');

  // Filtered workers
  const filteredWorkers = workers.filter((w) => {
    if (statusFilter !== 'ALL' && w.accountStatus !== statusFilter) return false;
    if (prefFilter !== 'ALL' && w.employmentPreference !== prefFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = w.fullName.toLowerCase().includes(q);
      const matchEmail = w.email.toLowerCase().includes(q);
      const matchPhone = w.phone.includes(q);
      const matchCity = w.city.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchPhone && !matchCity) return false;
    }
    return true;
  });

  const handleOpenDetail = (worker: ManagedWorker) => {
    setSelectedWorker(worker);
  };

  const handleConfirmSuspend = () => {
    if (!selectedWorker) return;
    suspendWorker(selectedWorker.id, suspensionReason);
    setSelectedWorker((prev) => (prev ? { ...prev, accountStatus: 'SUSPENDED', suspensionReason } : null));
    setIsSuspendModalOpen(false);
  };

  const handleRestore = (worker: ManagedWorker) => {
    restoreWorker(worker.id);
    setSelectedWorker((prev) => (prev ? { ...prev, accountStatus: 'ACTIVE', suspensionReason: undefined } : null));
  };

  return (
    <AdminLayout title="Worker Management">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
              Worker Management
            </h1>
            <p className="text-xs text-[#718078] mt-0.5">
              Review registered job seekers, profiles, activity metrics and account compliance.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] px-3 py-1.5 rounded-xl">
              {workers.length} Registered Workers
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-[#718078] font-semibold block">Total Workers</span>
            <span className="text-2xl font-black text-[#17231D] mt-1 block">{workers.length}</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-[#008C52] font-semibold block">Active Accounts</span>
            <span className="text-2xl font-black text-[#008C52] mt-1 block">
              {workers.filter((w) => w.accountStatus === 'ACTIVE').length}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-red-600 font-semibold block">Suspended</span>
            <span className="text-2xl font-black text-red-600 mt-1 block">
              {workers.filter((w) => w.accountStatus === 'SUSPENDED').length}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-[#718078] font-semibold block">Part-Time Workers</span>
            <span className="text-2xl font-black text-[#17231D] mt-1 block">
              {workers.filter((w) => w.employmentPreference === 'Part-Time').length}
            </span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 bg-white rounded-2xl border border-[#E1EAE5] shadow-xs space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search worker by name, email, mobile or city..."
                className="w-full h-11 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] focus:bg-white focus:border-[#008C52] outline-none"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="flex-1 h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active Only</option>
                <option value="SUSPENDED">Suspended Only</option>
              </select>

              <select
                value={prefFilter}
                onChange={(e) => setPrefFilter(e.target.value as any)}
                className="flex-1 h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none"
              >
                <option value="ALL">All Types</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Full-Time">Full-Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Worker Data Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7FAF8] border-b border-[#E1EAE5] text-[#718078] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Worker</th>
                  <th className="py-3.5 px-4">Contact (Masked)</th>
                  <th className="py-3.5 px-4">Education</th>
                  <th className="py-3.5 px-4">Preference</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1FAF5]">
                {filteredWorkers.map((worker) => (
                  <tr key={worker.id} className="hover:bg-[#F7FAF8]/70 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl ${worker.avatarBg} text-white flex items-center justify-center font-bold text-xs shrink-0`}
                        >
                          {worker.avatar}
                        </div>
                        <div>
                          <strong className="text-xs font-bold text-[#17231D] block">
                            {worker.fullName}
                          </strong>
                          <span className="text-[10px] text-[#718078]">ID: {worker.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-[#718078]">
                      <span className="block font-medium text-[#17231D]">
                        +91 {worker.phone.slice(0, 3)} •••• {worker.phone.slice(-3)}
                      </span>
                      <span className="text-[10px]">{worker.email}</span>
                    </td>

                    <td className="py-3.5 px-4 text-[#17231D] font-medium max-w-[180px] truncate">
                      {worker.education}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E7F6EE] text-[#008C52]">
                        {worker.employmentPreference}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-[#718078]">
                      {worker.city}, {worker.district}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          worker.accountStatus === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {worker.accountStatus}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenDetail(worker)}
                        className="px-3 py-1.5 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#008C52]" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Worker Detail Drawer / Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-2xs animate-fade-in">
          <div className="w-full max-w-md h-full bg-white shadow-2xl border-l border-[#E1EAE5] flex flex-col p-6 overflow-y-auto space-y-5">
            {/* Drawer Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#E1EAE5]">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl ${selectedWorker.avatarBg} text-white flex items-center justify-center font-bold text-base`}
                >
                  {selectedWorker.avatar}
                </div>
                <div>
                  <h3 className="text-base font-black text-[#17231D]">{selectedWorker.fullName}</h3>
                  <span className="text-[11px] text-[#718078]">ID: {selectedWorker.id}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedWorker(null)}
                className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-[#F7FAF8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Status & Warning Notice */}
            {selectedWorker.accountStatus === 'SUSPENDED' && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-red-900">
                  <ShieldAlert className="w-4 h-4 text-red-600" /> Account Currently Suspended
                </span>
                <p>Reason: {selectedWorker.suspensionReason}</p>
              </div>
            )}

            {/* Profile Overview */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px]">
                Personal & Contact Details
              </h4>
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#718078]">Email:</span>
                  <strong className="text-[#17231D]">{selectedWorker.email}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718078]">Phone:</span>
                  <strong className="text-[#17231D]">+91 {selectedWorker.phone}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718078]">Location:</span>
                  <strong className="text-[#17231D]">{selectedWorker.city}, {selectedWorker.district}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718078]">Registered Date:</span>
                  <strong className="text-[#17231D]">{selectedWorker.registeredDate}</strong>
                </div>
              </div>
            </div>

            {/* Education & Employment */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px]">
                Education & Preferences
              </h4>
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#718078]">Education:</span>
                  <strong className="text-[#17231D]">{selectedWorker.education}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718078]">Preference:</span>
                  <strong className="text-[#008C52]">{selectedWorker.employmentPreference}</strong>
                </div>
              </div>
            </div>

            {/* Platform Activity Stats */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px]">
                Platform Engagement
              </h4>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl border border-[#E1EAE5] bg-white">
                  <span className="text-base font-black text-[#17231D] block">
                    {selectedWorker.totalApplications}
                  </span>
                  <span className="text-[10px] text-[#718078]">Applications</span>
                </div>
                <div className="p-2.5 rounded-xl border border-[#E1EAE5] bg-white">
                  <span className="text-base font-black text-[#008C52] block">
                    {selectedWorker.activeInterviews}
                  </span>
                  <span className="text-[10px] text-[#718078]">Interviews</span>
                </div>
                <div className="p-2.5 rounded-xl border border-[#E1EAE5] bg-white">
                  <span className="text-base font-black text-emerald-700 block">
                    {selectedWorker.hiredCount}
                  </span>
                  <span className="text-[10px] text-[#718078]">Hired</span>
                </div>
              </div>
            </div>

            {/* Administrative Account Controls */}
            <div className="pt-4 border-t border-[#E1EAE5] space-y-2 mt-auto">
              {selectedWorker.accountStatus === 'ACTIVE' ? (
                <button
                  onClick={() => setIsSuspendModalOpen(true)}
                  className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <UserX className="w-4 h-4" />
                  <span>Suspend Worker Account</span>
                </button>
              ) : (
                <button
                  onClick={() => handleRestore(selectedWorker)}
                  className="w-full py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Restore Worker Account</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Suspend Confirmation Modal */}
      {isSuspendModalOpen && selectedWorker && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xs animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-[#E1EAE5] space-y-4">
            <div className="flex items-center gap-2.5 text-red-600 font-bold">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-base text-[#17231D]">Suspend {selectedWorker.fullName}?</h3>
            </div>
            <p className="text-xs text-[#718078]">
              This will block the worker from applying to new jobs and submitting responses. A mandatory justification is required for the audit trail.
            </p>

            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Mandatory Reason for Suspension *
              </label>
              <textarea
                rows={2}
                value={suspensionReason}
                onChange={(e) => setSuspensionReason(e.target.value)}
                placeholder="State specific reason (e.g. fraudulent activity, abusive chat, repeated no-shows)..."
                className="w-full p-2.5 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setIsSuspendModalOpen(false)}
                className="flex-1 py-2.5 border border-[#E1EAE5] text-xs font-bold text-[#718078] rounded-xl hover:bg-[#F7FAF8]"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSuspend}
                disabled={!suspensionReason.trim()}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition"
              >
                Confirm Suspension
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
