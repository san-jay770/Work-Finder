import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Store,
  Search,
  Filter,
  ShieldCheck,
  ShieldAlert,
  Building2,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  X,
  ExternalLink,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { ManagedOwner } from '../../types/admin';

export const AdminOwnersPage: React.FC = () => {
  const { ownerId } = useParams<{ ownerId?: string }>();
  const navigate = useNavigate();
  const { owners, suspendOwner, restoreOwner } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'SUSPENDED'>('ALL');
  const [verifFilter, setVerifFilter] = useState<'ALL' | 'VERIFIED' | 'PENDING' | 'REJECTED'>('ALL');

  const [selectedOwner, setSelectedOwner] = useState<ManagedOwner | null>(
    ownerId ? owners.find((o) => o.id === ownerId) || null : null
  );

  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [suspensionReason, setSuspensionReason] = useState('Terms of service violation');

  const filteredOwners = owners.filter((o) => {
    if (statusFilter !== 'ALL' && o.accountStatus !== statusFilter) return false;
    if (verifFilter !== 'ALL' && o.verificationStatus !== verifFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = o.fullName.toLowerCase().includes(q);
      const matchBiz = o.businessName.toLowerCase().includes(q);
      const matchEmail = o.email.toLowerCase().includes(q);
      const matchCity = o.city.toLowerCase().includes(q);
      if (!matchName && !matchBiz && !matchEmail && !matchCity) return false;
    }
    return true;
  });

  const handleConfirmSuspend = () => {
    if (!selectedOwner) return;
    suspendOwner(selectedOwner.id, suspensionReason);
    setSelectedOwner((prev) => (prev ? { ...prev, accountStatus: 'SUSPENDED', suspensionReason } : null));
    setIsSuspendModalOpen(false);
  };

  const handleRestore = (owner: ManagedOwner) => {
    restoreOwner(owner.id);
    setSelectedOwner((prev) => (prev ? { ...prev, accountStatus: 'ACTIVE', suspensionReason: undefined } : null));
  };

  return (
    <AdminLayout title="Owner Management">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
              Employer / Owner Management
            </h1>
            <p className="text-xs text-[#718078] mt-0.5">
              Supervise registered business employers, commercial identity credentials and posted vacancies.
            </p>
          </div>

          <button
            onClick={() => navigate('/admin/verifications')}
            className="px-3.5 py-2 bg-[#008C52] text-white text-xs font-bold rounded-xl hover:bg-[#006B40] transition flex items-center gap-1.5 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Open Verification Queue</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-[#718078] font-semibold block">Total Employers</span>
            <span className="text-2xl font-black text-[#17231D] mt-1 block">{owners.length}</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-[#008C52] font-semibold block">Verified</span>
            <span className="text-2xl font-black text-[#008C52] mt-1 block">
              {owners.filter((o) => o.verificationStatus === 'VERIFIED').length}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-amber-700 font-semibold block">Pending Review</span>
            <span className="text-2xl font-black text-amber-600 mt-1 block">
              {owners.filter((o) => o.verificationStatus === 'PENDING').length}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
            <span className="text-xs text-red-600 font-semibold block">Rejected</span>
            <span className="text-2xl font-black text-red-600 mt-1 block">
              {owners.filter((o) => o.verificationStatus === 'REJECTED').length}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs col-span-2 sm:col-span-1">
            <span className="text-xs text-[#718078] font-semibold block">Suspended</span>
            <span className="text-2xl font-black text-gray-700 mt-1 block">
              {owners.filter((o) => o.accountStatus === 'SUSPENDED').length}
            </span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="p-4 bg-white rounded-2xl border border-[#E1EAE5] shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search owner name, business name, email or city..."
                className="w-full h-11 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] focus:bg-white focus:border-[#008C52] outline-none"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={verifFilter}
                onChange={(e) => setVerifFilter(e.target.value as any)}
                className="flex-1 h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
              >
                <option value="ALL">All Verification</option>
                <option value="VERIFIED">Verified Only</option>
                <option value="PENDING">Pending Only</option>
                <option value="REJECTED">Rejected Only</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="flex-1 h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="SUSPENDED">Suspended</option>
              </select>
            </div>
          </div>
        </div>

        {/* Owners Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7FAF8] border-b border-[#E1EAE5] text-[#718078] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Owner Name</th>
                  <th className="py-3.5 px-4">Business</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">City</th>
                  <th className="py-3.5 px-4">Verification</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1FAF5]">
                {filteredOwners.map((owner) => (
                  <tr key={owner.id} className="hover:bg-[#F7FAF8]/70 transition">
                    <td className="py-3.5 px-4 font-bold text-[#17231D]">
                      {owner.fullName}
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-[#008C52]">
                      {owner.businessName}
                    </td>

                    <td className="py-3.5 px-4 text-[#718078]">{owner.businessType}</td>

                    <td className="py-3.5 px-4 text-[#718078]">
                      <span className="block font-medium text-[#17231D]">+91 {owner.phone}</span>
                      <span className="text-[10px]">{owner.email}</span>
                    </td>

                    <td className="py-3.5 px-4 text-[#718078]">{owner.city}</td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          owner.verificationStatus === 'VERIFIED'
                            ? 'bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/30'
                            : owner.verificationStatus === 'PENDING'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {owner.verificationStatus}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          owner.accountStatus === 'ACTIVE'
                            ? 'text-emerald-700 bg-emerald-50'
                            : 'text-red-700 bg-red-50'
                        }`}
                      >
                        {owner.accountStatus}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedOwner(owner)}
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

      {/* Owner Detail Drawer */}
      {selectedOwner && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-2xs animate-fade-in">
          <div className="w-full max-w-md h-full bg-white shadow-2xl border-l border-[#E1EAE5] flex flex-col p-6 overflow-y-auto space-y-5">
            <div className="flex items-start justify-between pb-4 border-b border-[#E1EAE5]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#008C52] text-white flex items-center justify-center font-bold text-base">
                  {selectedOwner.fullName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-black text-[#17231D]">{selectedOwner.fullName}</h3>
                  <p className="text-xs text-[#008C52] font-semibold">{selectedOwner.businessName}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedOwner(null)}
                className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-[#F7FAF8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Business Link Box */}
            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] text-[#718078] block">Associated Business Profile</span>
                <strong className="text-xs text-[#17231D]">{selectedOwner.businessName}</strong>
                <p className="text-[11px] text-[#718078]">{selectedOwner.businessType} • {selectedOwner.city}</p>
              </div>

              <button
                onClick={() => navigate(`/admin/businesses/${selectedOwner.businessId}`)}
                className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-0.5"
              >
                <span>View Business</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl border border-[#E1EAE5] bg-white">
                <span className="text-xl font-black text-[#17231D] block">{selectedOwner.activeJobs}</span>
                <span className="text-[10px] text-[#718078]">Active Job Postings</span>
              </div>
              <div className="p-3 rounded-xl border border-[#E1EAE5] bg-white">
                <span className="text-xl font-black text-[#008C52] block">{selectedOwner.totalApplicants}</span>
                <span className="text-[10px] text-[#718078]">Total Applications Received</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#E1EAE5] space-y-2 mt-auto">
              <button
                onClick={() => navigate(`/admin/verifications/${selectedOwner.businessId}`)}
                className="w-full py-2.5 bg-[#E7F6EE] hover:bg-[#D1EFE0] text-[#006B40] font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-[#008C52]" />
                <span>Review Business Verification</span>
              </button>

              {selectedOwner.accountStatus === 'ACTIVE' ? (
                <button
                  onClick={() => setIsSuspendModalOpen(true)}
                  className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition"
                >
                  Suspend Employer Account
                </button>
              ) : (
                <button
                  onClick={() => handleRestore(selectedOwner)}
                  className="w-full py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition"
                >
                  Restore Employer Account
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Suspend Confirmation Modal */}
      {isSuspendModalOpen && selectedOwner && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xs animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-[#E1EAE5] space-y-4">
            <div className="flex items-center gap-2.5 text-red-600 font-bold">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-base text-[#17231D]">Suspend {selectedOwner.fullName}?</h3>
            </div>
            <p className="text-xs text-[#718078]">
              Suspending this account will immediately pause all active job postings for {selectedOwner.businessName}.
            </p>

            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Reason for Suspension *
              </label>
              <textarea
                rows={2}
                value={suspensionReason}
                onChange={(e) => setSuspensionReason(e.target.value)}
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
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition"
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
