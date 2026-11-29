import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Calendar,
  Clock,
  MapPin,
  Briefcase,
  GraduationCap,
  FileText,
  MessageSquare,
  Phone,
  Mail,
  ShieldCheck,
  Star,
  XCircle,
  CheckCircle2,
  Award,
  AlertCircle,
  Eye,
  Download,
  Share2,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJob } from '../../context/JobContext';
import { useHiring } from '../../context/HiringContext';
import { useChat } from '../../context/ChatContext';
import { useApp } from '../../context/AppContext';
import { ScheduleInterviewModal } from '../../components/hiring/ScheduleInterviewModal';
import { StatusConfirmModal } from '../../components/hiring/StatusConfirmModal';
import { ApplicationStatus } from '../../types/jobs';

export const OwnerApplicationDetailsPage: React.FC = () => {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const { getApplicationById } = useJob();
  const {
    shortlistCandidate,
    rejectCandidate,
    selectCandidate,
    hireCandidate,
    markApplicationViewed,
    getCandidateProfileByName,
    getApplicationEvents,
  } = useHiring();
  const { getOrCreateConversation } = useChat();
  const { showToast } = useApp();

  const application = applicationId ? getApplicationById(applicationId) : undefined;
  const candidateProfile = application ? getCandidateProfileByName(application.workerName) : undefined;
  const timelineEvents = applicationId ? getApplicationEvents(applicationId) : [];

  // Modals state
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
  const [statusConfirmAction, setStatusConfirmAction] = useState<'SHORTLIST' | 'REJECT' | 'SELECT' | 'HIRE' | null>(null);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);

  // Automatically mark application as VIEWED when opened for the first time by employer
  useEffect(() => {
    if (application && application.status === 'APPLIED') {
      markApplicationViewed(application.id);
    }
  }, [application]);

  if (!application) {
    return (
      <ResponsiveContainer isDashboard>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle className="w-12 h-12 text-[#718078] mb-3" />
          <h2 className="text-base font-bold text-[#17231D]">Application Not Found</h2>
          <p className="text-xs text-[#718078] mt-1">
            This application reference may have been removed or does not exist.
          </p>
          <button
            onClick={() => navigate('/owner/applicants')}
            className="mt-4 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
          >
            Back to Applicants
          </button>
        </div>
      </ResponsiveContainer>
    );
  }

  const handleStartChat = () => {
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
    navigate(`/owner/messages/${conv.id}`);
  };

  const isFullTime = application.employmentType === 'Full-Time';

  return (
    <ResponsiveContainer isDashboard>
      <TopHeader showRoleBadge subtitle="Application Details" />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-4 sm:p-6 space-y-5">
          {/* Back Navigation Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/owner/applicants')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#718078] hover:text-[#008C52] transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Applicants</span>
            </button>

            <span className="text-[11px] font-mono font-semibold text-[#718078] bg-[#F7FAF8] px-2.5 py-1 rounded-lg border border-[#E1EAE5]">
              Ref: #{application.id.slice(-8).toUpperCase()}
            </span>
          </div>

          {/* Application Summary Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#008C52] text-white flex items-center justify-center font-black text-lg shadow-sm shrink-0">
                  {application.workerName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-base sm:text-lg font-black text-[#17231D]">
                      {application.workerName}
                    </h1>
                    {candidateProfile?.isVerified && (
                      <span className="text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <ShieldCheck className="w-3 h-3" /> Verified Candidate
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-[#008C52] mt-0.5">
                    Applied for: {application.jobTitle}
                  </p>
                  <p className="text-[11px] text-[#718078] mt-0.5">
                    {application.businessName} • {application.salary} ({application.paymentFrequency})
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="sm:text-right">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full border bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/30">
                  Status: {application.status}
                </span>
                <p className="text-[10px] text-[#718078] mt-1">
                  Submitted: {new Date(application.appliedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>

            {/* Quick Action Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F1FAF5]">
              {/* Shortlist */}
              {application.status !== 'SHORTLISTED' &&
                application.status !== 'INTERVIEW' &&
                application.status !== 'SELECTED' &&
                application.status !== 'HIRED' &&
                application.status !== 'REJECTED' && (
                  <button
                    onClick={() => setStatusConfirmAction('SHORTLIST')}
                    className="px-3.5 py-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition flex items-center gap-1.5"
                  >
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span>Shortlist</span>
                  </button>
                )}

              {/* Schedule Interview */}
              {application.status !== 'REJECTED' && application.status !== 'WITHDRAWN' && (
                <button
                  onClick={() => setIsInterviewModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1.5"
                >
                  <Calendar className="w-4 h-4 text-[#008C52]" />
                  <span>Schedule Interview</span>
                </button>
              )}

              {/* Select Candidate */}
              {application.status !== 'SELECTED' &&
                application.status !== 'HIRED' &&
                application.status !== 'REJECTED' && (
                  <button
                    onClick={() => setStatusConfirmAction('SELECT')}
                    className="px-3.5 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold hover:bg-teal-100 transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Select Candidate</span>
                  </button>
                )}

              {/* Confirm Hire */}
              {application.status === 'SELECTED' && (
                <button
                  onClick={() => setStatusConfirmAction('HIRE')}
                  className="px-3.5 py-2 rounded-xl bg-[#008C52] text-white text-xs font-bold hover:bg-[#006B40] transition flex items-center gap-1.5 shadow-xs"
                >
                  <Award className="w-4 h-4" />
                  <span>Confirm Hire</span>
                </button>
              )}

              {/* In-App Chat */}
              <button
                onClick={handleStartChat}
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1.5 shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-[#008C52]" />
                <span>Open Chat</span>
              </button>

              {/* Call Button (only when consented) */}
              <button
                onClick={() => setIsCallModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1.5 shadow-xs ml-auto"
              >
                <Phone className="w-4 h-4 text-[#008C52]" />
                <span>Call Candidate</span>
              </button>

              {/* Reject */}
              {application.status !== 'REJECTED' && application.status !== 'HIRED' && (
                <button
                  onClick={() => setStatusConfirmAction('REJECT')}
                  className="px-3 py-1.5 rounded-xl text-red-600 hover:bg-red-50 text-xs font-bold transition flex items-center gap-1"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject</span>
                </button>
              )}
            </div>
          </div>

          {/* Section 1: Candidate Education & Background */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3.5">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#008C52]" />
              <span>Education & Academic Background</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Highest Qualification</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {candidateProfile?.qualification || application.workerEducation || 'Higher Secondary (12th)'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Institution / College</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {candidateProfile?.institution || 'Muthayammal Arts & Science College, Rasipuram'}
                </p>
              </div>

              {candidateProfile?.department && (
                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[11px] text-[#718078] block">Department / Stream</span>
                  <p className="font-bold text-[#17231D] mt-0.5">
                    {candidateProfile.department}
                  </p>
                </div>
              )}

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Location / District</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {application.workerLocation || 'Rasipuram, Namakkal District, Tamil Nadu'}
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Professional Details / Part-Time Preferences */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3.5">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#008C52]" />
              <span>Professional Details & Job Match</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Total Experience</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {candidateProfile?.experienceSummary || application.workerExperience || '1 Year Relevant Experience'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Availability / Joining</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {candidateProfile?.availability || 'Immediate Joining (Evening Shifts)'}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <span className="text-xs font-bold text-[#718078] block mb-1.5">
                Verified Candidate Skills
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(candidateProfile?.skills || application.workerSkills || ['Customer Service', 'POS Billing', 'Store Operations']).map(
                  (skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-[#E7F6EE] text-[#006B40] text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Screening Q&A & Contact Permission */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3.5">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#008C52]" />
              <span>Application Questions & Privacy Permissions</span>
            </h2>

            {/* Screening Answers */}
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs space-y-1">
                <span className="font-bold text-[#17231D] block">
                  Q1: How many years of relevant experience do you have?
                </span>
                <p className="text-[#008C52] font-semibold">
                  A: {application.screeningAnswers?.['experience'] || '1 Year practical counter & customer service experience.'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs space-y-1">
                <span className="font-bold text-[#17231D] block">
                  Q2: Are you comfortable with on-site work and shift timing?
                </span>
                <p className="text-[#008C52] font-semibold">
                  A: Yes, comfortable with the scheduled on-site shifts in Rasipuram.
                </p>
              </div>
            </div>

            {/* Resume Card */}
            <div className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold text-xs">
                  PDF
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#17231D]">
                    {application.resumeFileName || candidateProfile?.resumeFileName || 'Candidate_Resume.pdf'}
                  </h4>
                  <p className="text-[11px] text-[#718078]">Verified JobNest profile resume document</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsResumePreviewOpen(true)}
                  className="px-3 py-1.5 rounded-lg border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5 text-[#008C52]" />
                  <span>Preview</span>
                </button>
                <button
                  onClick={() => showToast('Simulated resume download started! 📄')}
                  className="px-3 py-1.5 rounded-lg bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 4: Application History & Audit Timeline */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3.5">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#008C52]" />
              <span>Application Timeline & Events</span>
            </h2>

            <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E1EAE5]">
              {/* Event 1: Applied */}
              <div className="flex items-start gap-3 relative">
                <div className="w-6 h-6 rounded-full bg-[#008C52] text-white flex items-center justify-center text-[10px] font-bold z-10 shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#17231D]">Application Submitted</h4>
                  <p className="text-[11px] text-[#718078]">
                    Candidate submitted profile for {application.jobTitle} on {new Date(application.appliedAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Render dynamic recorded timeline events */}
              {timelineEvents.map((ev) => (
                <div key={ev.id} className="flex items-start gap-3 relative">
                  <div className="w-6 h-6 rounded-full bg-[#008C52] text-white flex items-center justify-center text-[10px] font-bold z-10 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#17231D]">
                      Status Updated to: {ev.newStatus}
                    </h4>
                    <p className="text-[11px] text-[#718078]">
                      {ev.reason || `Transitioned from ${ev.previousStatus} to ${ev.newStatus}`} • {new Date(ev.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Interview Modal */}
      <ScheduleInterviewModal
        isOpen={isInterviewModalOpen}
        onClose={() => setIsInterviewModalOpen(false)}
        application={application}
      />

      {/* Status Confirm Dialog */}
      {statusConfirmAction && (
        <StatusConfirmModal
          isOpen={!!statusConfirmAction}
          onClose={() => setStatusConfirmAction(null)}
          actionType={statusConfirmAction}
          candidateName={application.workerName}
          jobTitle={application.jobTitle}
          onConfirm={(reason) => {
            if (statusConfirmAction === 'SHORTLIST') {
              shortlistCandidate(application.id);
            } else if (statusConfirmAction === 'REJECT') {
              rejectCandidate(application.id, undefined, reason);
            } else if (statusConfirmAction === 'SELECT') {
              selectCandidate(application.id);
            } else if (statusConfirmAction === 'HIRE') {
              hireCandidate(application.id);
            }
          }}
        />
      )}

      {/* Call Modal */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] p-5 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto">
              <Phone className="w-6 h-6" />
            </div>
            <div className="text-center">
              <h3 className="text-base font-bold text-[#17231D]">Call Candidate</h3>
              <p className="text-xs text-[#718078] mt-1">{application.workerName}</p>
            </div>

            {application.contactConsent ? (
              <div className="p-3 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 text-center text-xs space-y-1">
                <span className="text-[11px] text-[#718078] block">Authorized Mobile Number</span>
                <span className="text-base font-black text-[#008C52] block">
                  +91 {application.workerPhone}
                </span>
                <p className="text-[10px] text-[#718078]">
                  Worker permitted direct telephone contact for interview coordination.
                </p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                Candidate preferred In-App Chat. Please use JobNest in-app messaging to respect candidate contact preference.
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => setIsCallModalOpen(false)}
                className="flex-1 h-11 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078]"
              >
                Close
              </button>
              {application.contactConsent && (
                <a
                  href={`tel:+91${application.workerPhone}`}
                  onClick={() => {
                    setIsCallModalOpen(false);
                    showToast(`Initiating direct call to ${application.workerName}...`);
                  }}
                  className="flex-1 h-11 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Resume Preview Modal */}
      {isResumePreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] overflow-hidden">
            <div className="p-4 border-b border-[#E1EAE5] flex items-center justify-between bg-[#F7FAF8]">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#008C52]" />
                <h3 className="text-xs font-bold text-[#17231D]">
                  Resume: {application.workerName}
                </h3>
              </div>
              <button
                onClick={() => setIsResumePreviewOpen(false)}
                className="text-xs font-bold text-[#718078] hover:text-[#17231D]"
              >
                ✕ Close
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto bg-white text-xs">
              <div className="border-b pb-3">
                <h2 className="text-base font-black text-[#17231D]">{application.workerName}</h2>
                <p className="text-[#718078] mt-0.5">
                  {candidateProfile?.qualification || application.workerEducation} • {application.workerLocation || 'Rasipuram, Tamil Nadu'}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px] mb-1">
                  Career Objective
                </h4>
                <p className="text-[#718078] leading-relaxed">
                  Dedicated and punctual worker seeking an opportunity as {application.jobTitle} to utilize customer handling, billing and communication skills to support daily store and business operations.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px] mb-1">
                  Education
                </h4>
                <p className="font-semibold text-[#17231D]">
                  {candidateProfile?.qualification || application.workerEducation}
                </p>
                <p className="text-[#718078]">
                  {candidateProfile?.institution || 'Muthayammal Arts & Science College, Rasipuram'}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px] mb-1">
                  Key Skills & Competencies
                </h4>
                <div className="flex flex-wrap gap-1 mt-1">
                  {(candidateProfile?.skills || application.workerSkills || ['Customer Service', 'POS Counter', 'Communication']).map(
                    (s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D]">
                        {s}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="p-3 bg-[#F7FAF8] border-t border-[#E1EAE5] flex justify-end">
              <button
                onClick={() => setIsResumePreviewOpen(false)}
                className="px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
