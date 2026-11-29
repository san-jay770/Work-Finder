import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  User,
  GraduationCap,
  Briefcase,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Calendar,
  MessageSquare,
  FileText,
  Star,
  XCircle,
  Eye,
  Download,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useHiring } from '../../context/HiringContext';
import { useJob } from '../../context/JobContext';
import { useChat } from '../../context/ChatContext';
import { useApp } from '../../context/AppContext';
import { ScheduleInterviewModal } from '../../components/hiring/ScheduleInterviewModal';
import { StatusConfirmModal } from '../../components/hiring/StatusConfirmModal';

export const OwnerCandidateProfilePage: React.FC = () => {
  const { candidateId } = useParams<{ candidateId: string }>();
  const navigate = useNavigate();
  const { getCandidateProfileById, shortlistCandidate, rejectCandidate } = useHiring();
  const { getOwnerApplications } = useJob();
  const { getOrCreateConversation } = useChat();
  const { showToast } = useApp();

  const candidate = candidateId ? getCandidateProfileById(candidateId) : undefined;
  const ownerApplications = getOwnerApplications();

  // Find all applications submitted by this candidate to this owner's business
  const relatedApps = ownerApplications.filter(
    (app) => app.workerId === candidateId || (candidate && app.workerName.toLowerCase() === candidate.fullName.toLowerCase())
  );

  const activeApp = relatedApps.length > 0 ? relatedApps[0] : undefined;

  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
  const [statusConfirmAction, setStatusConfirmAction] = useState<'SHORTLIST' | 'REJECT' | null>(null);

  if (!candidate) {
    return (
      <ResponsiveContainer isDashboard>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle className="w-12 h-12 text-[#718078] mb-3" />
          <h2 className="text-base font-bold text-[#17231D]">Candidate Profile Not Found</h2>
          <p className="text-xs text-[#718078] mt-1">
            The candidate profile you requested is unavailable or restricted.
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
    if (!activeApp) {
      showToast('Start a conversation directly from an active job application.');
      return;
    }
    const conv = getOrCreateConversation({
      jobId: activeApp.jobId,
      jobTitle: activeApp.jobTitle,
      businessName: activeApp.businessName,
      salary: activeApp.salary,
      employmentType: activeApp.employmentType,
      applicationId: activeApp.id,
      workerId: candidate.id,
      workerName: candidate.fullName,
      ownerId: activeApp.ownerId,
    });
    navigate(`/owner/messages/${conv.id}`);
  };

  return (
    <ResponsiveContainer isDashboard>
      <TopHeader showRoleBadge subtitle="Candidate Review" />

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-4 sm:p-6 space-y-5">
          {/* Navigation Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/owner/applicants')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#718078] hover:text-[#008C52] transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Applicants</span>
            </button>

            <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> {candidate.matchScore || 90}% Match Score
            </span>
          </div>

          {/* Profile Header Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className={`w-16 h-16 rounded-2xl ${candidate.avatarBg} text-white flex items-center justify-center font-black text-xl shadow-sm shrink-0`}>
                  {candidate.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-black text-[#17231D]">{candidate.fullName}</h1>
                    {candidate.isVerified && (
                      <span className="text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <ShieldCheck className="w-3 h-3" /> Verified Worker
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-[#008C52] mt-0.5">
                    {candidate.preferredRole}
                  </p>
                  <p className="text-[11px] text-[#718078] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#008C52]" />
                    {candidate.city}, {candidate.district}, {candidate.state}
                  </p>
                </div>
              </div>

              {/* Profile Completion Indicator */}
              <div className="sm:text-right">
                <div className="inline-flex items-center gap-2 bg-[#F7FAF8] p-2.5 rounded-xl border border-[#E1EAE5]">
                  <div className="w-8 h-8 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold text-xs">
                    {candidate.profileCompletionPercentage}%
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-[#718078] block">Profile Completion</span>
                    <span className="text-xs font-bold text-[#17231D]">Comprehensive</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Actions for this Candidate */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F1FAF5]">
              {activeApp && activeApp.status !== 'SHORTLISTED' && activeApp.status !== 'INTERVIEW' && activeApp.status !== 'SELECTED' && (
                <button
                  onClick={() => setStatusConfirmAction('SHORTLIST')}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition flex items-center gap-1.5"
                >
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span>Shortlist Candidate</span>
                </button>
              )}

              <button
                onClick={() => setIsInterviewModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1.5"
              >
                <Calendar className="w-4 h-4 text-[#008C52]" />
                <span>Schedule Interview</span>
              </button>

              <button
                onClick={handleStartChat}
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1.5 shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-[#008C52]" />
                <span>Open Chat</span>
              </button>

              {activeApp && activeApp.status !== 'REJECTED' && (
                <button
                  onClick={() => setStatusConfirmAction('REJECT')}
                  className="px-3 py-1.5 rounded-xl text-red-600 hover:bg-red-50 text-xs font-bold transition flex items-center gap-1 ml-auto"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject</span>
                </button>
              )}
            </div>
          </div>

          {/* Education Details */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#008C52]" />
              <span>Education Qualifications</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Qualification</span>
                <p className="font-bold text-[#17231D] mt-0.5">{candidate.qualification}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Institution</span>
                <p className="font-bold text-[#17231D] mt-0.5">{candidate.institution}</p>
              </div>

              {candidate.department && (
                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[11px] text-[#718078] block">Department</span>
                  <p className="font-bold text-[#17231D] mt-0.5">{candidate.department}</p>
                </div>
              )}

              {candidate.year && (
                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[11px] text-[#718078] block">Graduation / Passing Year</span>
                  <p className="font-bold text-[#17231D] mt-0.5">{candidate.year}</p>
                </div>
              )}
            </div>
          </div>

          {/* Work Experience */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#008C52]" />
              <span>Work Experience</span>
            </h2>

            {candidate.isFresher ? (
              <div className="p-4 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 text-xs">
                <span className="font-bold text-[#008C52] block">Fresher Candidate</span>
                <p className="text-[#718078] mt-0.5">
                  No full-time corporate work history. Eager and trained in foundational workplace communication, retail counters, or technical coursework.
                </p>
              </div>
            ) : candidate.workExperiences && candidate.workExperiences.length > 0 ? (
              <div className="space-y-2.5">
                {candidate.workExperiences.map((exp, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-[#17231D]">{exp.jobTitle}</h4>
                      <span className="text-[10px] font-semibold text-[#718078]">{exp.duration}</span>
                    </div>
                    <p className="text-[#008C52] font-semibold">{exp.company}</p>
                    <p className="text-[#718078] mt-1 leading-relaxed">{exp.responsibilities}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#718078]">{candidate.experienceSummary}</p>
            )}
          </div>

          {/* Skills */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#008C52]" />
              <span>Skills & Competencies</span>
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {candidate.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-[#E7F6EE] text-[#006B40] text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Job Preferences */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#008C52]" />
              <span>Job Preferences & Availability</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Preferred Type</span>
                <p className="font-bold text-[#17231D] mt-0.5">{candidate.employmentPreference}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Expected Salary</span>
                <p className="font-bold text-[#008C52] mt-0.5">{candidate.expectedSalary}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] text-[#718078] block">Work Mode</span>
                <p className="font-bold text-[#17231D] mt-0.5">{candidate.preferredWorkMode}</p>
              </div>
            </div>
          </div>

          {/* Relevant Applications History to this Employer */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm font-black text-[#17231D] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#008C52]" />
              <span>Application History with Your Company</span>
            </h2>

            {relatedApps.length === 0 ? (
              <p className="text-xs text-[#718078]">No direct active application on file.</p>
            ) : (
              <div className="space-y-2">
                {relatedApps.map((app) => (
                  <div
                    key={app.id}
                    className="p-3 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between text-xs"
                  >
                    <div>
                      <h4 className="font-bold text-[#17231D]">{app.jobTitle}</h4>
                      <p className="text-[11px] text-[#718078]">
                        Applied on {new Date(app.appliedAt).toLocaleDateString()} • {app.employmentType}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EE] text-[#008C52]">
                        {app.status}
                      </span>
                      <button
                        onClick={() => navigate(`/owner/applicants/${app.id}`)}
                        className="text-xs font-bold text-[#008C52] hover:underline"
                      >
                        Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Schedule Interview Modal */}
      {activeApp && (
        <ScheduleInterviewModal
          isOpen={isInterviewModalOpen}
          onClose={() => setIsInterviewModalOpen(false)}
          application={activeApp}
        />
      )}

      {/* Status Confirm Dialog */}
      {statusConfirmAction && activeApp && (
        <StatusConfirmModal
          isOpen={!!statusConfirmAction}
          onClose={() => setStatusConfirmAction(null)}
          actionType={statusConfirmAction}
          candidateName={candidate.fullName}
          jobTitle={activeApp.jobTitle}
          onConfirm={(reason) => {
            if (statusConfirmAction === 'SHORTLIST') {
              shortlistCandidate(activeApp.id);
            } else {
              rejectCandidate(activeApp.id, undefined, reason);
            }
          }}
        />
      )}

      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
