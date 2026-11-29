import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Clock,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Building2,
  MapPin,
  DollarSign,
  MessageSquare,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJob } from '../../context/JobContext';
import { useHiring } from '../../context/HiringContext';
import { useChat } from '../../context/ChatContext';
import { ApplicationStatus } from '../../types/jobs';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { SecondaryButton } from '../../components/common/SecondaryButton';

export const WorkerApplicationDetailsPage: React.FC = () => {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const { getApplicationById, withdrawApplication } = useJob();
  const { getApplicationEvents, getInterviewsForWorker } = useHiring();
  const { getOrCreateConversation } = useChat();

  const application = applicationId ? getApplicationById(applicationId) : undefined;
  const events = applicationId ? getApplicationEvents(applicationId) : [];
  const workerInterviews = getInterviewsForWorker();
  const relatedInterview = workerInterviews.find((i) => i.applicationId === applicationId);

  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);

  if (!application) {
    return (
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle className="w-12 h-12 text-[#718078] mb-3" />
          <h2 className="text-base font-bold text-[#17231D]">Application Not Found</h2>
          <button
            onClick={() => navigate('/worker/applied')}
            className="mt-4 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
          >
            Back to Applied Jobs
          </button>
        </div>
      </ResponsiveContainer>
    );
  }

  const handleOpenChat = () => {
    const conv = getOrCreateConversation({
      jobId: application.jobId,
      jobTitle: application.jobTitle,
      businessName: application.businessName,
      salary: application.salary,
      employmentType: application.employmentType,
      applicationId: application.id,
      workerId: application.workerId,
      workerName: application.workerName,
      ownerId: application.ownerId,
    });
    navigate(`/worker/messages/${conv.id}`);
  };

  // Status index for 6 linear steps: Applied (1), Viewed (2), Shortlisted (3), Interview (4), Selected (5), Hired (6)
  const statusHierarchy: Record<ApplicationStatus, number> = {
    APPLIED: 1,
    VIEWED: 2,
    SHORTLISTED: 3,
    INTERVIEW: 4,
    SELECTED: 5,
    HIRED: 6,
    REJECTED: -1,
    WITHDRAWN: -2,
  };

  const currentLevel = statusHierarchy[application.status];
  const isTerminated = application.status === 'REJECTED' || application.status === 'WITHDRAWN';

  const steps = [
    { level: 1, label: 'Applied', desc: 'Application successfully received' },
    { level: 2, label: 'Viewed', desc: 'Employer opened your profile' },
    { level: 3, label: 'Shortlisted', desc: 'Selected for interview evaluation' },
    { level: 4, label: 'Interview', desc: 'Interview scheduled / conducted' },
    { level: 5, label: 'Selected', desc: 'Offer finalized by employer' },
    { level: 6, label: 'Hired', desc: 'Official joining confirmed' },
  ];

  return (
    <ResponsiveContainer>
      <TopHeader showRoleBadge subtitle="Application Status" />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-4 sm:p-5 space-y-4">
          {/* Back Button */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/worker/applied')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#718078] hover:text-[#008C52] transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Applied Jobs</span>
            </button>

            <span className="text-[11px] font-mono text-[#718078] bg-[#F7FAF8] px-2 py-0.5 rounded border border-[#E1EAE5]">
              #{application.id.slice(-8).toUpperCase()}
            </span>
          </div>

          {/* Job Card Summary */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full inline-block mb-1">
                  {application.employmentType}
                </span>
                <h1 className="text-base font-black text-[#17231D]">
                  {application.jobTitle}
                </h1>
                <p className="text-xs font-semibold text-[#008C52] mt-0.5">
                  {application.businessName}
                </p>
                <p className="text-xs font-bold text-[#17231D] mt-1">
                  {application.salary} ({application.paymentFrequency})
                </p>
              </div>

              <span
                className={`text-[11px] font-bold px-3 py-1 rounded-full border ${
                  application.status === 'HIRED'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : application.status === 'REJECTED'
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : application.status === 'WITHDRAWN'
                    ? 'bg-gray-100 text-gray-700 border-gray-300'
                    : 'bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/30'
                }`}
              >
                {application.status}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 pt-3 border-t border-[#F1FAF5]">
              <button
                onClick={handleOpenChat}
                className="flex-1 py-2 px-3 rounded-xl bg-[#008C52] text-white text-xs font-bold hover:bg-[#006B40] transition flex items-center justify-center gap-1.5 shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat with Employer</span>
              </button>

              {relatedInterview && (
                <button
                  onClick={() => navigate('/worker/interviews')}
                  className="py-2 px-3 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-4 h-4 text-[#008C52]" />
                  <span>Interview Details</span>
                </button>
              )}
            </div>
          </div>

          {/* Special Terminal Notice (if Rejected or Withdrawn) */}
          {application.status === 'REJECTED' && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-1">
              <span className="font-bold flex items-center gap-1 text-red-900">
                <XCircle className="w-4 h-4 text-red-600" /> Application Process Closed
              </span>
              <p className="leading-relaxed">
                Thank you for applying. The employer has filled this specific vacancy or closed this recruitment cycle. You can explore dozens of other openings near your location.
              </p>
            </div>
          )}

          {application.status === 'WITHDRAWN' && (
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-gray-700 space-y-1">
              <span className="font-bold flex items-center gap-1 text-gray-900">
                <AlertCircle className="w-4 h-4 text-gray-600" /> Application Withdrawn
              </span>
              <p>You have withdrawn this application. The employer has been informed.</p>
            </div>
          )}

          {/* Visual Application Timeline */}
          {!isTerminated && (
            <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
              <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#008C52]" />
                <span>Application Progress Timeline</span>
              </h2>

              <div className="space-y-4 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E1EAE5]">
                {steps.map((step) => {
                  const isCompleted = currentLevel >= step.level;
                  const isCurrent = currentLevel === step.level;

                  return (
                    <div key={step.level} className="flex items-start gap-3.5 relative">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold z-10 shrink-0 border-2 transition ${
                          isCompleted
                            ? 'bg-[#008C52] border-[#008C52] text-white'
                            : 'bg-white border-[#E1EAE5] text-[#718078]'
                        }`}
                      >
                        {isCompleted ? '✓' : step.level}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4
                            className={`text-xs font-bold ${
                              isCurrent ? 'text-[#008C52]' : isCompleted ? 'text-[#17231D]' : 'text-[#718078]'
                            }`}
                          >
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                              Current Stage
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#718078] mt-0.5 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Audit Event Log */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm font-black text-[#17231D]">Status History</h2>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#17231D]">Applied</span>
                  <span className="text-[10px] text-[#718078]">
                    {new Date(application.appliedAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-[#718078] mt-0.5">
                  Application registered in JobNest database.
                </p>
              </div>

              {events.map((ev) => (
                <div key={ev.id} className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#008C52]">{ev.newStatus}</span>
                    <span className="text-[10px] text-[#718078]">
                      {new Date(ev.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#718078] mt-0.5">
                    {ev.reason || `Status updated to ${ev.newStatus}`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Withdrawal Action (Only if active) */}
          {!isTerminated && application.status !== 'HIRED' && (
            <div className="text-center pt-2">
              <button
                onClick={() => setIsWithdrawModalOpen(true)}
                className="text-xs font-semibold text-red-600 hover:underline"
              >
                Withdraw this Application
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Withdraw Modal */}
      {isWithdrawModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] p-5 space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-center">
              <h3 className="text-base font-bold text-[#17231D]">Withdraw Application?</h3>
              <p className="text-xs text-[#718078] mt-1">
                Are you sure you want to withdraw from {application.jobTitle} at {application.businessName}?
              </p>
            </div>

            <div className="flex gap-2">
              <SecondaryButton fullWidth onClick={() => setIsWithdrawModalOpen(false)}>
                Cancel
              </SecondaryButton>
              <button
                type="button"
                onClick={() => {
                  withdrawApplication(application.id);
                  setIsWithdrawModalOpen(false);
                }}
                className="flex-1 h-12 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation role="worker" />
    </ResponsiveContainer>
  );
};
