import React, { useState } from 'react';
import {
  AlertTriangle,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  ShieldAlert,
  ArrowUpRight,
  Eye,
  X,
  MessageSquare,
  Building2,
  Briefcase,
  User,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { AdminReport, ReportStatus } from '../../types/admin';

export const AdminReportsPage: React.FC = () => {
  const { reports, resolveReport, dismissReport } = useAdmin();

  const [statusFilter, setStatusFilter] = useState<'ALL' | ReportStatus>('OPEN');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState<AdminReport | null>(null);

  const [resolutionText, setResolutionText] = useState('');
  const [isResolveModalOpen, setIsResolveModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredReports = reports.filter((r) => {
    const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
    const matchesSearch =
      r.targetTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.reporterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const openCount = reports.filter((r) => r.status === 'OPEN').length;
  const reviewCount = reports.filter((r) => r.status === 'UNDER_REVIEW').length;
  const resolvedCount = reports.filter((r) => r.status === 'RESOLVED').length;
  const criticalCount = reports.filter((r) => r.priority === 'CRITICAL').length;

  const handleConfirmResolve = () => {
    if (!selectedReport) return;
    resolveReport(selectedReport.id, resolutionText || 'Issue investigated and resolved by support admin.');
    setToastMessage(`Report #${selectedReport.id} marked as RESOLVED.`);
    setIsResolveModalOpen(false);
    setSelectedReport(null);
    setResolutionText('');
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleDismiss = (r: AdminReport) => {
    dismissReport(r.id);
    setToastMessage(`Report #${r.id} DISMISSED as non-violating.`);
    setSelectedReport(null);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Reports & Complaints">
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
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">User Reports & Complaints</h1>
            <p className="text-sm text-[#718078] mt-1">
              Investigate worker and owner complaints regarding fee extortion, fake jobs, or misconduct
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>{criticalCount} Critical Priority</span>
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Open Cases</span>
            <div className="text-2xl font-bold text-red-600 mt-2">{openCount}</div>
            <div className="text-xs text-[#718078] mt-1">Require triage</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Under Review</span>
            <div className="text-2xl font-bold text-amber-600 mt-2">{reviewCount}</div>
            <div className="text-xs text-[#718078] mt-1">Assigned to auditor</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Resolved</span>
            <div className="text-2xl font-bold text-[#008C52] mt-2">{resolvedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Remediated & closed</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Total Reports</span>
            <div className="text-2xl font-bold text-[#17231D] mt-2">{reports.length}</div>
            <div className="text-xs text-[#718078] mt-1">Lifetime complaints</div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reports by target, reporter, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {(['ALL', 'OPEN', 'UNDER_REVIEW', 'RESOLVED', 'DISMISSED'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-[#17231D] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#17231D]">
              <thead className="bg-[#F7FAF8] text-xs font-semibold text-[#718078] uppercase tracking-wider border-b border-[#E1EAE5]">
                <tr>
                  <th className="px-6 py-4">Report & Category</th>
                  <th className="px-6 py-4">Target Entity</th>
                  <th className="px-6 py-4">Reporter</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1EAE5]">
                {filteredReports.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F7FAF8]/80 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-xs text-[#17231D] flex items-center gap-2">
                          <span>Report #{r.id}</span>
                          <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-700 text-[10px] font-bold">
                            {r.category.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-[#718078] mt-1 line-clamp-1 max-w-xs">{r.description}</p>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-xs font-semibold text-[#17231D]">{r.targetTitle}</div>
                      <div className="text-[11px] text-[#718078]">
                        {r.targetType} • ID: {r.targetId}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-xs">
                      <div className="font-medium text-[#17231D]">{r.reporterName}</div>
                      <div className="text-[11px] text-[#718078]">ID: {r.reporterId}</div>
                    </td>

                    <td className="px-6 py-4">
                      {r.priority === 'CRITICAL' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
                          Critical
                        </span>
                      )}
                      {r.priority === 'HIGH' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                          High
                        </span>
                      )}
                      {r.priority === 'MEDIUM' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                          Medium
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {r.status === 'OPEN' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                          Open
                        </span>
                      )}
                      {r.status === 'UNDER_REVIEW' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                          Review
                        </span>
                      )}
                      {r.status === 'RESOLVED' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E7F6EE] text-[#008C52]">
                          Resolved
                        </span>
                      )}
                      {r.status === 'DISMISSED' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                          Dismissed
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-xs text-[#718078]">{r.createdAt}</td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedReport(r)}
                        className="px-3 py-1.5 bg-[#F1FAF5] hover:bg-[#E7F6EE] text-[#008C52] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 inline-flex"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredReports.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-[#718078] text-xs">
                      No reports match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Report Dossier Drawer */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-2xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="px-6 py-5 border-b border-[#E1EAE5] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Complaint Dossier</span>
                <h2 className="text-xl font-bold text-[#17231D] mt-0.5">Case #{selectedReport.id}</h2>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="w-8 h-8 rounded-lg hover:bg-[#F7FAF8] flex items-center justify-center text-[#718078]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Category & Status */}
              <div className="p-4 rounded-2xl bg-red-50/50 border border-red-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-red-800 uppercase">Violation Type</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800">
                    {selectedReport.category.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#718078]">
                  <span>Priority Level</span>
                  <span className="font-bold text-[#17231D]">{selectedReport.priority}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#718078]">
                  <span>Current Status</span>
                  <span className="font-bold text-[#17231D]">{selectedReport.status}</span>
                </div>
              </div>

              {/* Accusation / Statement */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-2">
                  Complainant Statement
                </h3>
                <p className="text-xs text-[#17231D] leading-relaxed p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  "{selectedReport.description}"
                </p>
                <p className="text-[11px] text-[#718078] mt-1">
                  Reported by: {selectedReport.reporterName} on {selectedReport.createdAt}
                </p>
              </div>

              {/* Target Entity */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-2">Accused Target</h3>
                <div className="p-3 rounded-xl bg-white border border-[#E1EAE5] text-xs space-y-1">
                  <div className="font-bold text-[#17231D]">{selectedReport.targetTitle}</div>
                  <div className="text-[#718078]">
                    Target Type: {selectedReport.targetType} (ID: {selectedReport.targetId})
                  </div>
                </div>
              </div>

              {/* Existing Resolution if resolved */}
              {selectedReport.resolution && (
                <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52]">
                  <span className="text-xs font-bold text-[#008C52] block mb-1">Audit Resolution</span>
                  <p className="text-xs text-[#17231D]">{selectedReport.resolution}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between gap-3">
              {selectedReport.status !== 'RESOLVED' && (
                <button
                  onClick={() => setIsResolveModalOpen(true)}
                  className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                >
                  Resolve Case
                </button>
              )}

              {selectedReport.status !== 'DISMISSED' && (
                <button
                  onClick={() => handleDismiss(selectedReport)}
                  className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors"
                >
                  Dismiss
                </button>
              )}

              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold text-[#17231D] rounded-xl hover:bg-[#F7FAF8]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resolution Modal */}
      {isResolveModalOpen && selectedReport && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <h3 className="font-bold text-base text-[#17231D]">Resolve Case #{selectedReport.id}</h3>
            <div>
              <label className="text-xs font-semibold text-[#17231D] block mb-1">
                Resolution Statement & Action Taken
              </label>
              <textarea
                rows={3}
                value={resolutionText}
                onChange={(e) => setResolutionText(e.target.value)}
                placeholder="e.g. Employer contacted, suspicious upfront fee listing deleted, warning issued to owner."
                className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
              />
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleConfirmResolve}
                className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
              >
                Confirm Resolution
              </button>
              <button
                onClick={() => setIsResolveModalOpen(false)}
                className="px-4 py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold rounded-xl text-[#17231D]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
