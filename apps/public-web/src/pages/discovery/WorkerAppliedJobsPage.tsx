import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Building,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  Calendar,
  MessageSquare,
  X,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJob } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { ApplicationStatus, JobApplication } from '../../types';

type FilterTab = 'ALL' | ApplicationStatus;

const STATUS_CONFIG: Record<
  ApplicationStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  APPLIED: {
    label: 'Applied',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  },
  VIEWED: {
    label: 'Viewed',
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    border: 'border-purple-200',
  },
  SHORTLISTED: {
    label: 'Shortlisted',
    bg: 'bg-[#E7F6EE]',
    text: 'text-[#008C52]',
    border: 'border-[#13A66A]/30',
  },
  INTERVIEW: {
    label: 'Interview',
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
  },
  SELECTED: {
    label: 'Selected',
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    border: 'border-emerald-300',
  },
  HIRED: {
    label: 'Hired 🎉',
    bg: 'bg-emerald-600',
    text: 'text-white',
    border: 'border-emerald-600',
  },
  REJECTED: {
    label: 'Not Selected',
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    border: 'border-gray-200',
  },
  WITHDRAWN: {
    label: 'Withdrawn',
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
  },
};

export const WorkerAppliedJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    getWorkerApplications,
    withdrawApplication,
    startChatWithEmployer,
  } = useJob();

  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);

  const applications = getWorkerApplications(user?.id);

  const filteredApps = applications.filter((app) => {
    if (activeTab === 'ALL') return true;
    return app.status === activeTab;
  });

  const handleWithdraw = () => {
    if (!selectedApp) return;
    withdrawApplication(selectedApp.id);
    setShowWithdrawConfirm(false);
    setSelectedApp(null);
  };

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E1EAE5] px-4 sm:px-5 py-3 flex items-center justify-between gap-2.5 shadow-[0_2px_10px_rgba(20,50,35,0.04)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] shrink-0"
              aria-label="Go back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black text-[#17231D] tracking-tight truncate">
                Applied Jobs
              </h1>
              <p className="text-[11px] sm:text-xs text-[#718078] truncate">
                {applications.length} submitted application{applications.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/worker/search')}
            className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] hover:bg-[#D1EFE0] text-xs font-bold text-[#006B40] transition shrink-0"
          >
            Find More
          </button>
        </header>

        {/* 9 Status Filter Tabs */}
        <div
          data-no-swipe="true"
          className="px-4 sm:px-5 py-2.5 bg-white border-b border-[#E1EAE5] flex gap-1.5 overflow-x-auto no-scrollbar touch-pan-x text-xs font-semibold"
        >
          {[
            { id: 'ALL', label: `All (${applications.length})` },
            { id: 'APPLIED', label: `Applied (${applications.filter((a) => a.status === 'APPLIED').length})` },
            { id: 'VIEWED', label: `Viewed (${applications.filter((a) => a.status === 'VIEWED').length})` },
            { id: 'SHORTLISTED', label: `Shortlisted (${applications.filter((a) => a.status === 'SHORTLISTED').length})` },
            { id: 'INTERVIEW', label: `Interview (${applications.filter((a) => a.status === 'INTERVIEW').length})` },
            { id: 'SELECTED', label: `Selected (${applications.filter((a) => a.status === 'SELECTED').length})` },
            { id: 'HIRED', label: `Hired (${applications.filter((a) => a.status === 'HIRED').length})` },
            { id: 'REJECTED', label: `Rejected (${applications.filter((a) => a.status === 'REJECTED').length})` },
            { id: 'WITHDRAWN', label: `Withdrawn (${applications.filter((a) => a.status === 'WITHDRAWN').length})` },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as FilterTab)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-[#008C52] text-white font-bold shadow-xs'
                    : 'bg-[#F7FAF8] border border-[#E1EAE5] text-[#718078] hover:text-[#17231D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Applications List */}
        <div className="flex-1 p-4 sm:p-6 pb-8 overflow-y-auto">
          {filteredApps.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#E1EAE5] space-y-3 max-w-md mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#17231D]">No Applications In This Category</h3>
              <p className="text-xs text-[#718078] max-w-xs mx-auto">
                Track status updates, recruiter views, and interview invites here once you apply.
              </p>
              <button
                type="button"
                onClick={() => navigate('/worker/search')}
                className="mt-2 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Discover Open Jobs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredApps.map((app) => {
                const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.APPLIED;
                return (
                  <div
                    key={app.id}
                    onClick={() => setSelectedApp(app)}
                    className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs cursor-pointer hover:border-[#008C52] transition space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] text-[#718078] font-bold uppercase">
                          {app.employmentType}
                        </span>
                        <h2 className="text-sm font-black text-[#17231D] leading-snug">
                          {app.jobTitle}
                        </h2>
                        <p className="text-xs text-[#718078] font-semibold mt-0.5">
                          {app.businessName}
                        </p>
                      </div>

                      <span
                        className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border shrink-0 ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}
                      >
                        {statusCfg.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E1EAE5] text-xs text-[#718078]">
                      <div>
                        <span>Wage: </span>
                        <strong className="text-[#17231D]">{app.salary}</strong>
                      </div>
                      <div>
                        <span>Applied: </span>
                        <strong className="text-[#17231D]">
                          {new Date(app.appliedAt).toLocaleDateString()}
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#E1EAE5]/60 text-xs">
                      <span className="text-[11px] text-[#008C52] font-bold">
                        Tap to view status history →
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          startChatWithEmployer(app.jobId);
                        }}
                        className="px-2.5 py-1 bg-[#E7F6EE] text-[#006B40] rounded-lg font-bold text-[11px] hover:bg-[#D1EFE0] transition flex items-center gap-1"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Chat</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Application Details & Timeline Bottom Sheet Modal */}
        {selectedApp && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
            <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between pb-3 border-b border-[#E1EAE5]">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#008C52]">
                    Application Details
                  </span>
                  <h3 className="text-base font-black text-[#17231D]">
                    {selectedApp.jobTitle}
                  </h3>
                  <p className="text-xs text-[#718078]">{selectedApp.businessName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#718078]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Banner */}
              <div
                className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                  STATUS_CONFIG[selectedApp.status].bg
                } ${STATUS_CONFIG[selectedApp.status].border}`}
              >
                <div>
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Current Application Status
                  </span>
                  <span
                    className={`text-sm font-black ${
                      STATUS_CONFIG[selectedApp.status].text
                    }`}
                  >
                    {STATUS_CONFIG[selectedApp.status].label}
                  </span>
                </div>
                <span className="text-xs font-mono text-[#718078]">
                  #{selectedApp.id.slice(-6)}
                </span>
              </div>

              {/* Status History Timeline */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#17231D] uppercase tracking-wider">
                  Status Timeline
                </h4>
                <div className="space-y-3 pl-2 border-l-2 border-[#13A66A]/40">
                  {selectedApp.statusHistory.map((item, idx) => (
                    <div key={idx} className="relative pl-4 space-y-0.5 text-xs">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#008C52] border-2 border-white" />
                      <div className="flex items-center justify-between font-bold text-[#17231D]">
                        <span>{item.status}</span>
                        <span className="text-[10px] text-[#718078]">
                          {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      {item.note && (
                        <p className="text-[11px] text-[#718078] leading-snug">{item.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Submitted Profile Summary */}
              <div className="p-3.5 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs space-y-2">
                <div className="font-bold text-[#17231D]">Candidate Submission</div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-[#718078]">
                  <div>
                    <span>Applicant:</span>{' '}
                    <strong className="text-[#17231D]">{selectedApp.workerName}</strong>
                  </div>
                  <div>
                    <span>Phone:</span>{' '}
                    <strong className="text-[#17231D]">{selectedApp.workerPhone}</strong>
                  </div>
                  <div>
                    <span>Contact Mode:</span>{' '}
                    <strong className="text-[#17231D]">{selectedApp.contactPreference}</strong>
                  </div>
                  {selectedApp.resumeFileName && (
                    <div>
                      <span>Resume:</span>{' '}
                      <strong className="text-[#008C52]">{selectedApp.resumeFileName}</strong>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/worker/applications/${selectedApp.id}`);
                  }}
                  className="w-full py-2.5 bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] rounded-xl text-xs font-bold hover:bg-[#E7F6EE] hover:text-[#006B40] transition flex items-center justify-center gap-1.5"
                >
                  <span>View Complete Application & Interview Status</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      startChatWithEmployer(selectedApp.jobId);
                      setSelectedApp(null);
                    }}
                    className="flex-1 py-3 bg-[#008C52] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat With Employer</span>
                  </button>

                  {selectedApp.status !== 'WITHDRAWN' && selectedApp.status !== 'HIRED' && (
                    <button
                      type="button"
                      onClick={() => setShowWithdrawConfirm(true)}
                      className="py-3 px-3 rounded-xl border border-red-300 text-red-600 text-xs font-bold hover:bg-red-50"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Withdraw Confirmation Modal */}
        {showWithdrawConfirm && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-base font-black text-[#17231D]">Withdraw Application?</h4>
                <p className="text-xs text-[#718078] mt-1">
                  Are you sure you want to withdraw your application for {selectedApp?.jobTitle}? The employer will be notified.
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleWithdraw}
                  className="w-full py-2.5 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700"
                >
                  Yes, Withdraw Application
                </button>
                <button
                  type="button"
                  onClick={() => setShowWithdrawConfirm(false)}
                  className="w-full py-2.5 border border-[#E1EAE5] text-[#718078] rounded-xl text-xs font-bold"
                >
                  Keep Application
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Nav */}
        <BottomNavigation role="worker" />
      </div>
    </ResponsiveContainer>
  );
};
