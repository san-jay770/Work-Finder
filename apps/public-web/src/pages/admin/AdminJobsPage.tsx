import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Briefcase,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  PauseCircle,
  PlayCircle,
  Trash2,
  AlertOctagon,
  Eye,
  MapPin,
  Building2,
  DollarSign,
  Users,
  X,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useJobs } from '../../context/JobContext';
import { useAdmin } from '../../context/AdminContext';
import { JobPost, PublicationStatus } from '../../types';

export const AdminJobsPage: React.FC = () => {
  const { allJobs, updateJobStatus, deleteJob } = useJobs();
  const { recordAuditLog, moderationQueue } = useAdmin();
  const { jobId } = useParams<{ jobId?: string }>();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'PART_TIME' | 'FULL_TIME'>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const [selectedJob, setSelectedJob] = useState<JobPost | null>(() => {
    if (jobId) {
      return allJobs.find((j) => j.id === jobId) || null;
    }
    return null;
  });

  const [confirmActionModal, setConfirmActionModal] = useState<{
    job: JobPost;
    action: 'PAUSE' | 'RESUME' | 'CLOSE' | 'REMOVE';
  } | null>(null);

  const [actionReason, setActionReason] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filtered jobs
  const filteredJobs = allJobs.filter((j) => {
    const matchesSearch =
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (j.businessName && j.businessName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (j.city && j.city.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (j.category && j.category.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType =
      typeFilter === 'ALL' ||
      (typeFilter === 'PART_TIME' && j.employmentType === 'Part-Time') ||
      (typeFilter === 'FULL_TIME' && j.employmentType === 'Full-Time');

    const matchesStatus = statusFilter === 'ALL' || j.publicationStatus === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const totalJobs = allJobs.length;
  const publishedCount = allJobs.filter((j) => j.publicationStatus === 'PUBLISHED').length;
  const pausedCount = allJobs.filter((j) => j.publicationStatus === 'PAUSED').length;
  const closedCount = allJobs.filter((j) => j.publicationStatus === 'CLOSED').length;

  const handleExecuteAction = () => {
    if (!confirmActionModal) return;
    const { job, action } = confirmActionModal;

    if (action === 'PAUSE') {
      updateJobStatus(job.id, 'PAUSED');
      recordAuditLog('JOB_PAUSED', 'JOB', job.id, job.title, actionReason || 'Paused by admin');
      setToastMessage(`Job "${job.title}" has been PAUSED.`);
    } else if (action === 'RESUME') {
      updateJobStatus(job.id, 'PUBLISHED');
      recordAuditLog('JOB_RESUMED', 'JOB', job.id, job.title, 'Resumed publication by admin');
      setToastMessage(`Job "${job.title}" has been PUBLISHED.`);
    } else if (action === 'CLOSE') {
      updateJobStatus(job.id, 'CLOSED');
      recordAuditLog('JOB_CLOSED', 'JOB', job.id, job.title, actionReason || 'Marked as filled/closed by admin');
      setToastMessage(`Job "${job.title}" marked as CLOSED.`);
    } else if (action === 'REMOVE') {
      deleteJob(job.id);
      recordAuditLog('JOB_DELETED', 'JOB', job.id, job.title, actionReason || 'Violated platform terms');
      setToastMessage(`Job "${job.title}" removed permanently.`);
    }

    setConfirmActionModal(null);
    setActionReason('');
    setSelectedJob(null);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Job Listings Management">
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
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Job Listings Directory</h1>
            <p className="text-sm text-[#718078] mt-1">
              Audit, moderate, pause, or remove job listings across Quick Hire and Advanced Hire modes
            </p>
          </div>
          <Link
            to="/admin/moderation"
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <AlertOctagon className="w-4 h-4" />
            <span>Moderation Queue ({moderationQueue.length})</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Total Listings</span>
              <div className="w-8 h-8 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">{totalJobs}</div>
            <div className="text-xs text-[#718078] mt-1">Across 8 categories</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Active Published</span>
              <div className="w-8 h-8 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#008C52] mt-2">{publishedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Live in Worker Discover</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Paused by Admin/Owner</span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <PauseCircle className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-amber-600 mt-2">{pausedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Hidden from discovery</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Closed / Filled</span>
              <div className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center">
                <XCircle className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-700 mt-2">{closedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Archived positions</div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by job title, business, city, skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-1 md:pb-0">
            {/* Type selector */}
            <div className="flex items-center bg-[#F7FAF8] p-1 rounded-xl border border-[#E1EAE5]">
              <button
                onClick={() => setTypeFilter('ALL')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  typeFilter === 'ALL' ? 'bg-white shadow-xs text-[#17231D]' : 'text-[#718078]'
                }`}
              >
                All Types
              </button>
              <button
                onClick={() => setTypeFilter('PART_TIME')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  typeFilter === 'PART_TIME' ? 'bg-white shadow-xs text-[#008C52]' : 'text-[#718078]'
                }`}
              >
                Part-Time
              </button>
              <button
                onClick={() => setTypeFilter('FULL_TIME')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  typeFilter === 'FULL_TIME' ? 'bg-white shadow-xs text-[#008C52]' : 'text-[#718078]'
                }`}
              >
                Full-Time
              </button>
            </div>

            {/* Status selector */}
            <div className="flex items-center gap-1.5">
              {['ALL', 'PUBLISHED', 'PAUSED', 'CLOSED'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    statusFilter === st
                      ? 'bg-[#17231D] text-white shadow-xs'
                      : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                  }`}
                >
                  {st === 'ALL' ? 'All Status' : st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Jobs Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#17231D]">
              <thead className="bg-[#F7FAF8] text-xs font-semibold text-[#718078] uppercase tracking-wider border-b border-[#E1EAE5]">
                <tr>
                  <th className="px-6 py-4">Job Title & Role</th>
                  <th className="px-6 py-4">Employer</th>
                  <th className="px-6 py-4">Type & Pay</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Applicants</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1EAE5]">
                {filteredJobs.map((j) => (
                  <tr key={j.id} className="hover:bg-[#F7FAF8]/80 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-[#17231D] flex items-center gap-2">
                          <span>{j.title}</span>
                          {j.postingMode === 'QUICK_HIRE' && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-bold">
                              Quick Hire
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#718078] mt-0.5">
                          Category: <span className="text-[#17231D]">{j.category || 'General'}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#17231D]">
                        <Building2 className="w-3.5 h-3.5 text-[#718078]" />
                        <span>{j.businessName || 'JobNest Employer'}</span>
                      </div>
                      {j.businessVerified && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#008C52] mt-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-xs font-semibold text-[#008C52]">
                        ₹{j.salaryAmount || '400'}{' '}
                        <span className="text-[#718078] font-normal">/ {j.paymentFrequency?.toLowerCase() || 'day'}</span>
                      </div>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-[#F1FAF5] text-[#008C52] text-[10px] font-bold">
                        {j.employmentType}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-xs text-[#17231D]">
                        <MapPin className="w-3.5 h-3.5 text-[#718078]" />
                        <span>{j.city || 'Chennai'}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      {j.publicationStatus === 'PUBLISHED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E7F6EE] text-[#008C52]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Published
                        </span>
                      )}
                      {j.publicationStatus === 'PAUSED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                          <PauseCircle className="w-3.5 h-3.5" />
                          Paused
                        </span>
                      )}
                      {j.publicationStatus === 'CLOSED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                          <XCircle className="w-3.5 h-3.5" />
                          Closed
                        </span>
                      )}
                      {j.publicationStatus === 'DRAFT' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                          <Clock className="w-3.5 h-3.5" />
                          Draft
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-semibold text-xs text-[#17231D]">{j.analytics?.applications || 0}</span>
                      <span className="text-xs text-[#718078] ml-1">applied</span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedJob(j)}
                          className="px-2.5 py-1.5 bg-[#F1FAF5] hover:bg-[#E7F6EE] text-[#008C52] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                          title="Inspect details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Inspect
                        </button>

                        {j.publicationStatus === 'PUBLISHED' ? (
                          <button
                            onClick={() => setConfirmActionModal({ job: j, action: 'PAUSE' })}
                            className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Pause Listing"
                          >
                            <PauseCircle className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setConfirmActionModal({ job: j, action: 'RESUME' })}
                            className="p-1.5 text-[#008C52] hover:bg-[#E7F6EE] rounded-lg transition-colors"
                            title="Publish / Unpause Listing"
                          >
                            <PlayCircle className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          onClick={() => setConfirmActionModal({ job: j, action: 'REMOVE' })}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete / Remove permanently"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredJobs.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-[#718078] text-sm">
                      No jobs match the specified criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Selected Job Drawer */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-2xs flex justify-end">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E1EAE5] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#008C52] uppercase tracking-wider">Job Inspection</span>
                <h2 className="text-xl font-bold text-[#17231D] mt-0.5">{selectedJob.title}</h2>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="w-8 h-8 rounded-lg hover:bg-[#F7FAF8] flex items-center justify-center text-[#718078]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Top Summary */}
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#718078]">Business</span>
                  <span className="font-bold text-sm text-[#17231D]">{selectedJob.businessName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#718078]">Mode</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#E7F6EE] text-[#008C52] text-xs font-bold">
                    {selectedJob.postingMode === 'QUICK_HIRE' ? 'Quick Hire' : 'Advanced Hire'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#718078]">Pay Offer</span>
                  <span className="font-bold text-sm text-[#008C52]">
                    ₹{selectedJob.salaryAmount} / {selectedJob.paymentFrequency}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#718078]">Location</span>
                  <span className="text-xs font-medium text-[#17231D]">
                    {selectedJob.fullAddress || selectedJob.city}
                  </span>
                </div>
              </div>

              {/* Description & Responsibilities */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-2">Description</h3>
                <p className="text-sm text-[#17231D] leading-relaxed bg-[#F7FAF8] p-4 rounded-xl border border-[#E1EAE5]">
                  {selectedJob.description || 'No detailed description provided by employer.'}
                </p>
              </div>

              {/* Requirements & Skills */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-2">
                  Skills & Requirements
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.requiredSkills && selectedJob.requiredSkills.length > 0 ? (
                    selectedJob.requiredSkills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white border border-[#E1EAE5] text-xs font-semibold text-[#17231D] rounded-lg shadow-2xs"
                      >
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-[#718078]">No explicit skills listed</span>
                  )}
                </div>
              </div>

              {/* Working Hours */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white border border-[#E1EAE5]">
                  <span className="text-[11px] text-[#718078] uppercase font-bold">Timing / Shift</span>
                  <p className="text-xs font-bold text-[#17231D] mt-1">
                    {selectedJob.shiftType || 'Flexible / Shift Based'}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#E1EAE5]">
                  <span className="text-[11px] text-[#718078] uppercase font-bold">Total Applicants</span>
                  <p className="text-xs font-bold text-[#008C52] mt-1">{selectedJob.analytics?.applications || 0} Workers</p>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-6 border-t border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between gap-3">
              {selectedJob.publicationStatus === 'PUBLISHED' ? (
                <button
                  onClick={() => setConfirmActionModal({ job: selectedJob, action: 'PAUSE' })}
                  className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                >
                  Pause Listing
                </button>
              ) : (
                <button
                  onClick={() => setConfirmActionModal({ job: selectedJob, action: 'RESUME' })}
                  className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                >
                  Publish Listing
                </button>
              )}

              <button
                onClick={() => setConfirmActionModal({ job: selectedJob, action: 'CLOSE' })}
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors"
              >
                Mark Filled
              </button>

              <button
                onClick={() => setConfirmActionModal({ job: selectedJob, action: 'REMOVE' })}
                className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-200 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmActionModal && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  confirmActionModal.action === 'REMOVE'
                    ? 'bg-red-100 text-red-600'
                    : confirmActionModal.action === 'PAUSE'
                    ? 'bg-amber-100 text-amber-600'
                    : 'bg-[#E7F6EE] text-[#008C52]'
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#17231D] text-base">
                  {confirmActionModal.action === 'PAUSE' && 'Pause Job Listing'}
                  {confirmActionModal.action === 'RESUME' && 'Publish Job Listing'}
                  {confirmActionModal.action === 'CLOSE' && 'Mark Job as Filled / Closed'}
                  {confirmActionModal.action === 'REMOVE' && 'Permanently Remove Job Listing'}
                </h3>
                <p className="text-xs text-[#718078]">Target: {confirmActionModal.job.title}</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#17231D] block mb-1">
                Reason for Action (Recorded in Audit Log)
              </label>
              <textarea
                rows={2}
                value={actionReason}
                onChange={(e) => setActionReason(e.target.value)}
                placeholder="Explain the administrative justification..."
                className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleExecuteAction}
                className={`flex-1 py-2.5 text-white font-bold text-xs rounded-xl shadow-xs transition-colors ${
                  confirmActionModal.action === 'REMOVE'
                    ? 'bg-red-600 hover:bg-red-700'
                    : confirmActionModal.action === 'PAUSE'
                    ? 'bg-amber-500 hover:bg-amber-600'
                    : 'bg-[#008C52] hover:bg-[#006B40]'
                }`}
              >
                Confirm {confirmActionModal.action}
              </button>
              <button
                onClick={() => setConfirmActionModal(null)}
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
