import React, { useState } from 'react';
import {
  AlertOctagon,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  PauseCircle,
  Flame,
  ArrowUpRight,
  ShieldAlert,
  Building2,
  Briefcase,
  X,
  Send,
  Flag,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { ModerationRecord, ModerationActionType } from '../../types/admin';

export const AdminModerationPage: React.FC = () => {
  const { moderationQueue, moderateJob } = useAdmin();

  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<ModerationRecord | null>(null);

  const [actionModal, setActionModal] = useState<{
    record: ModerationRecord;
    action: ModerationActionType;
  } | null>(null);

  const [actionReason, setActionReason] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter queue
  const filteredQueue = moderationQueue.filter((item) => {
    const matchesPriority = priorityFilter === 'ALL' || item.riskPriority === priorityFilter;
    const matchesSearch =
      item.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.riskSignals.some((sig) => sig.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesPriority && matchesSearch;
  });

  const criticalCount = moderationQueue.filter((m) => m.riskPriority === 'CRITICAL').length;
  const highCount = moderationQueue.filter((m) => m.riskPriority === 'HIGH').length;

  const handleConfirmAction = () => {
    if (!actionModal) return;
    const { record, action } = actionModal;

    moderateJob(record.jobId, action, actionReason || `Moderation action ${action} executed by admin.`);
    setToastMessage(`Job "${record.jobTitle}" marked as ${action}.`);
    setActionModal(null);
    setSelectedRecord(null);
    setActionReason('');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Content Moderation">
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
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Job Moderation & Risk Queue</h1>
            <p className="text-sm text-[#718078] mt-1">
              Automated AI heuristics and user-flagged jobs requiring administrative inspection
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-red-600" />
              <span>{criticalCount} Critical Threats</span>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>{highCount} High Risk</span>
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search risk signals, title, business..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {(['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  priorityFilter === p
                    ? p === 'CRITICAL'
                      ? 'bg-red-600 text-white shadow-xs'
                      : p === 'HIGH'
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'bg-[#17231D] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                }`}
              >
                {p === 'ALL' ? 'All Signals' : p}
              </button>
            ))}
          </div>
        </div>

        {/* Queue List */}
        <div className="space-y-4">
          {filteredQueue.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs p-6 hover:border-[#008C52]/50 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      item.riskPriority === 'CRITICAL'
                        ? 'bg-red-100 text-red-800'
                        : item.riskPriority === 'HIGH'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {item.riskPriority} Risk
                  </span>
                  <span className="text-xs text-[#718078]">Reported {item.createdAt}</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#17231D]">{item.jobTitle}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#718078] mt-0.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span className="font-medium text-[#17231D]">{item.businessName}</span>
                    <span>•</span>
                    <span>Job ID: {item.jobId}</span>
                  </div>
                </div>

                {/* Risk Signals Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {item.riskSignals.map((sig, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-semibold border border-red-200"
                    >
                      <AlertOctagon className="w-3.5 h-3.5 text-red-600" />
                      {sig}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E1EAE5]">
                <button
                  onClick={() => setActionModal({ record: item, action: 'APPROVE' })}
                  className="px-3.5 py-2 bg-[#E7F6EE] hover:bg-[#d5eedf] text-[#008C52] text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Whitelisted / Safe
                </button>

                <button
                  onClick={() => setActionModal({ record: item, action: 'PAUSE' })}
                  className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold rounded-xl border border-amber-200 transition-colors flex items-center gap-1.5"
                >
                  <PauseCircle className="w-4 h-4" />
                  Pause Post
                </button>

                <button
                  onClick={() => setActionModal({ record: item, action: 'REJECT' })}
                  className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-200 transition-colors flex items-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  Reject & Remove
                </button>

                <button
                  onClick={() => setActionModal({ record: item, action: 'ESCALATE' })}
                  className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  Escalate
                </button>
              </div>
            </div>
          ))}

          {filteredQueue.length === 0 && (
            <div className="bg-white rounded-2xl p-12 border border-[#E1EAE5] text-center text-[#718078]">
              No flagged jobs currently in the moderation queue.
            </div>
          )}
        </div>
      </div>

      {/* Action Dialog */}
      {actionModal && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <AlertOctagon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#17231D] text-base">Execute Moderation Decision</h3>
                <p className="text-xs text-[#718078]">
                  Action: <span className="font-bold text-[#008C52]">{actionModal.action}</span> for "
                  {actionModal.record.jobTitle}"
                </p>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#17231D] block mb-1">
                Audit Justification & Notes (Recorded to Compliance Ledger)
              </label>
              <textarea
                rows={3}
                value={actionReason}
                onChange={(e) => setActionReason(e.target.value)}
                placeholder="Reason for approving, rejecting, or pausing this listing..."
                className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleConfirmAction}
                className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
              >
                Confirm {actionModal.action}
              </button>
              <button
                onClick={() => setActionModal(null)}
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
