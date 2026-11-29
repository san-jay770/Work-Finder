import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Filter,
  Briefcase,
  ChevronRight,
  Star,
  XCircle,
  Calendar,
  MessageSquare,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  Phone,
  ShieldAlert,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJob } from '../../context/JobContext';
import { useHiring } from '../../context/HiringContext';
import { useChat } from '../../context/ChatContext';
import { JobApplication, ApplicationStatus } from '../../types/jobs';
import { ScheduleInterviewModal } from '../../components/hiring/ScheduleInterviewModal';
import { StatusConfirmModal } from '../../components/hiring/StatusConfirmModal';

export const OwnerApplicantsPage: React.FC = () => {
  const navigate = useNavigate();
  const { getOwnerApplications, getOwnerJobs } = useJob();
  const { shortlistCandidate, rejectCandidate, getCandidateProfileByName } = useHiring();
  const { getOrCreateConversation } = useChat();

  const ownerApplications = getOwnerApplications();
  const ownerJobs = getOwnerJobs();

  // Filters State
  const [selectedJobId, setSelectedJobId] = useState<string>('ALL');
  const [activeStatusTab, setActiveStatusTab] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [interviewModalApp, setInterviewModalApp] = useState<JobApplication | null>(null);
  const [statusConfirmState, setStatusConfirmState] = useState<{
    isOpen: boolean;
    actionType: 'SHORTLIST' | 'REJECT';
    application: JobApplication | null;
  }>({
    isOpen: false,
    actionType: 'SHORTLIST',
    application: null,
  });

  // Calculate top statistics directly from real data
  const stats = useMemo(() => {
    return {
      total: ownerApplications.length,
      newApps: ownerApplications.filter((a) => a.status === 'APPLIED').length,
      shortlisted: ownerApplications.filter((a) => a.status === 'SHORTLISTED').length,
      interviews: ownerApplications.filter((a) => a.status === 'INTERVIEW').length,
      hired: ownerApplications.filter((a) => a.status === 'HIRED').length,
    };
  }, [ownerApplications]);

  // Tab definitions with dynamic counts
  const tabs = [
    { id: 'ALL', label: 'All', count: ownerApplications.length },
    { id: 'APPLIED', label: 'New', count: ownerApplications.filter((a) => a.status === 'APPLIED').length },
    { id: 'VIEWED', label: 'Viewed', count: ownerApplications.filter((a) => a.status === 'VIEWED').length },
    { id: 'SHORTLISTED', label: 'Shortlisted', count: ownerApplications.filter((a) => a.status === 'SHORTLISTED').length },
    { id: 'INTERVIEW', label: 'Interview', count: ownerApplications.filter((a) => a.status === 'INTERVIEW').length },
    { id: 'SELECTED', label: 'Selected', count: ownerApplications.filter((a) => a.status === 'SELECTED').length },
    { id: 'HIRED', label: 'Hired', count: ownerApplications.filter((a) => a.status === 'HIRED').length },
    { id: 'REJECTED', label: 'Rejected', count: ownerApplications.filter((a) => a.status === 'REJECTED').length },
    { id: 'WITHDRAWN', label: 'Withdrawn', count: ownerApplications.filter((a) => a.status === 'WITHDRAWN').length },
  ];

  // Filtered applicants
  const filteredApplicants = useMemo(() => {
    return ownerApplications.filter((app) => {
      // Job filter
      if (selectedJobId !== 'ALL' && app.jobId !== selectedJobId) {
        return false;
      }

      // Status filter
      if (activeStatusTab !== 'ALL' && app.status !== activeStatusTab) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = app.workerName.toLowerCase().includes(q);
        const matchesJob = app.jobTitle.toLowerCase().includes(q);
        const matchesEdu = (app.workerEducation || '').toLowerCase().includes(q);
        const matchesSkills = app.workerSkills?.some((s) => s.toLowerCase().includes(q));
        if (!matchesName && !matchesJob && !matchesEdu && !matchesSkills) {
          return false;
        }
      }

      return true;
    });
  }, [ownerApplications, selectedJobId, activeStatusTab, searchQuery]);

  const handleStartChat = (app: JobApplication) => {
    const conv = getOrCreateConversation({
      jobId: app.jobId,
      jobTitle: app.jobTitle,
      businessName: app.businessName,
      salary: app.salary,
      employmentType: app.employmentType,
      applicationId: app.id,
      workerId: app.workerId,
      workerName: app.workerName,
      ownerId: app.ownerId,
    });
    navigate(`/owner/messages/${conv.id}`);
  };

  const getStatusBadgeStyle = (status: ApplicationStatus) => {
    switch (status) {
      case 'APPLIED':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'VIEWED':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'SHORTLISTED':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'INTERVIEW':
        return 'bg-teal-50 text-teal-800 border-teal-200';
      case 'SELECTED':
        return 'bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/30';
      case 'HIRED':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'REJECTED':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'WITHDRAWN':
        return 'bg-gray-100 text-gray-600 border-gray-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <ResponsiveContainer isDashboard>
      {/* Top Header */}
      <TopHeader showRoleBadge subtitle="Employer Portal" />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-16">
        <div className="p-4 sm:p-6 space-y-5">
          {/* Page Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full inline-block mb-1">
                Candidate Management
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                Applicants
              </h1>
              <p className="text-xs text-[#718078]">
                Manage candidates who have applied to your active job listings.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/owner/interviews')}
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1.5 shadow-xs"
              >
                <Calendar className="w-4 h-4 text-[#008C52]" />
                <span>Interviews ({stats.interviews})</span>
              </button>
              <button
                onClick={() => navigate('/owner/messages')}
                className="px-3.5 py-2 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat</span>
              </button>
            </div>
          </div>

          {/* Top Real Statistics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div className="p-3.5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
              <span className="text-xs font-semibold text-[#718078] block">Total Applicants</span>
              <span className="text-2xl font-black text-[#17231D] mt-1 block">{stats.total}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
              <span className="text-xs font-semibold text-blue-700 block">New / Applied</span>
              <span className="text-2xl font-black text-blue-600 mt-1 block">{stats.newApps}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
              <span className="text-xs font-semibold text-amber-700 block">Shortlisted</span>
              <span className="text-2xl font-black text-amber-600 mt-1 block">{stats.shortlisted}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
              <span className="text-xs font-semibold text-teal-700 block">Interviews</span>
              <span className="text-2xl font-black text-teal-600 mt-1 block">{stats.interviews}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs col-span-2 sm:col-span-1">
              <span className="text-xs font-semibold text-[#008C52] block">Hired</span>
              <span className="text-2xl font-black text-[#008C52] mt-1 block">{stats.hired}</span>
            </div>
          </div>

          {/* Job Selection Dropdown & Search Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Job Dropdown */}
            <div className="sm:col-span-1">
              <label className="block text-[11px] font-bold text-[#718078] mb-1">
                Filter by Job Post
              </label>
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full h-11 px-3 text-xs font-bold rounded-xl border border-[#E1EAE5] bg-white text-[#17231D] focus:border-[#008C52] outline-none"
              >
                <option value="ALL">All Jobs ({ownerApplications.length})</option>
                {ownerJobs.map((job) => {
                  const jobAppsCount = ownerApplications.filter((a) => a.jobId === job.id).length;
                  return (
                    <option key={job.id} value={job.id}>
                      {job.title} ({jobAppsCount})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Search Input */}
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#718078] mb-1">
                Search Candidates
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search candidate name, job title, education, skills..."
                  className="w-full h-11 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-white text-[#17231D] focus:border-[#008C52] outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeStatusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveStatusTab(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#008C52] text-white shadow-xs'
                      : 'bg-white border border-[#E1EAE5] text-[#718078] hover:text-[#17231D] hover:border-[#008C52]/40'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-white/25 text-white' : 'bg-[#F7FAF8] text-[#718078]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Applicants List */}
          <div className="space-y-3">
            {filteredApplicants.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#E1EAE5] space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#17231D]">No Candidates Found</h3>
                <p className="text-xs text-[#718078] max-w-sm mx-auto">
                  No applications match the current job and status filters. Try changing your selection or resetting filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedJobId('ALL');
                    setActiveStatusTab('ALL');
                    setSearchQuery('');
                  }}
                  className="mt-2 text-xs font-bold text-[#008C52] hover:underline"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              filteredApplicants.map((app) => {
                const candidateProfile = getCandidateProfileByName(app.workerName);
                const matchScore = candidateProfile?.matchScore || 90;
                const isShortlisted = app.status === 'SHORTLISTED' || app.status === 'INTERVIEW' || app.status === 'SELECTED' || app.status === 'HIRED';

                return (
                  <div
                    key={app.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs hover:border-[#13A66A]/40 transition space-y-3.5"
                  >
                    {/* Top Row: Candidate Avatar, Name, Job, Status Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#008C52] text-white flex items-center justify-center font-black text-sm shadow-sm shrink-0">
                          {app.workerName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-[#17231D]">{app.workerName}</h3>
                            <span className="text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full flex items-center gap-0.5">
                              <Sparkles className="w-3 h-3" /> {matchScore}% Match
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#008C52] mt-0.5">
                            Applied for: {app.jobTitle}
                          </p>
                          <p className="text-[11px] text-[#718078] flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" />
                            Applied on {new Date(app.appliedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} • {app.employmentType}
                          </p>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${getStatusBadgeStyle(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </div>

                    {/* Candidate Metadata Summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1 border-t border-[#F1FAF5]">
                      <div className="flex items-center gap-1.5 text-[#718078]">
                        <span className="font-semibold text-[#17231D]">Education:</span>
                        <span className="truncate">{app.workerEducation || 'Higher Secondary'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#718078]">
                        <span className="font-semibold text-[#17231D]">Experience:</span>
                        <span className="truncate">{app.workerExperience || 'Fresher'}</span>
                      </div>
                    </div>

                    {/* Skills Chips */}
                    {app.workerSkills && app.workerSkills.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {app.workerSkills.slice(0, 4).map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] text-[11px] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                        {app.workerSkills.length > 4 && (
                          <span className="text-[10px] text-[#718078] font-bold">
                            +{app.workerSkills.length - 4} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Privacy Note: Phone number hidden unless consented */}
                    <div className="flex items-center justify-between text-[11px] text-[#718078] bg-[#F7FAF8] p-2 rounded-xl">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#008C52]" />
                        {app.contactConsent ? (
                          <span className="font-semibold text-[#17231D]">
                            Contact authorized: +91 {app.workerPhone.slice(0, 3)} •••• {app.workerPhone.slice(-3)}
                          </span>
                        ) : (
                          <span>Phone masked (In-App chat preference)</span>
                        )}
                      </span>
                      <span className="font-semibold text-[#008C52]">
                        {app.contactPreference}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E1EAE5]">
                      <button
                        onClick={() => navigate(`/owner/applicants/${app.id}`)}
                        className="px-3 py-1.5 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#008C52]" />
                        <span>View Application</span>
                      </button>

                      <div className="flex items-center gap-1.5 ml-auto">
                        {/* If not shortlisted or rejected, allow Shortlist & Reject */}
                        {app.status !== 'SHORTLISTED' &&
                          app.status !== 'INTERVIEW' &&
                          app.status !== 'SELECTED' &&
                          app.status !== 'HIRED' &&
                          app.status !== 'REJECTED' &&
                          app.status !== 'WITHDRAWN' && (
                            <>
                              <button
                                onClick={() =>
                                  setStatusConfirmState({
                                    isOpen: true,
                                    actionType: 'SHORTLIST',
                                    application: app,
                                  })
                                }
                                className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition flex items-center gap-1"
                              >
                                <Star className="w-3.5 h-3.5 fill-amber-500" />
                                <span>Shortlist</span>
                              </button>
                              <button
                                onClick={() =>
                                  setStatusConfirmState({
                                    isOpen: true,
                                    actionType: 'REJECT',
                                    application: app,
                                  })
                                }
                                className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-bold hover:bg-red-100 transition flex items-center gap-1"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Reject</span>
                              </button>
                            </>
                          )}

                        {/* If Shortlisted / Interview: Schedule Interview & Chat */}
                        {isShortlisted && (
                          <>
                            <button
                              onClick={() => setInterviewModalApp(app)}
                              className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1"
                            >
                              <Calendar className="w-3.5 h-3.5" />
                              <span>Schedule Interview</span>
                            </button>
                            <button
                              onClick={() => handleStartChat(app)}
                              className="px-3 py-1.5 rounded-xl bg-[#008C52] text-white text-xs font-bold hover:bg-[#006B40] transition flex items-center gap-1 shadow-xs"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>Chat</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Schedule Interview Modal */}
      {interviewModalApp && (
        <ScheduleInterviewModal
          isOpen={!!interviewModalApp}
          onClose={() => setInterviewModalApp(null)}
          application={interviewModalApp}
        />
      )}

      {/* Shortlist & Reject Confirmation Dialog */}
      {statusConfirmState.application && (
        <StatusConfirmModal
          isOpen={statusConfirmState.isOpen}
          onClose={() =>
            setStatusConfirmState({ isOpen: false, actionType: 'SHORTLIST', application: null })
          }
          actionType={statusConfirmState.actionType}
          candidateName={statusConfirmState.application.workerName}
          jobTitle={statusConfirmState.application.jobTitle}
          onConfirm={(reason) => {
            if (statusConfirmState.actionType === 'SHORTLIST') {
              shortlistCandidate(statusConfirmState.application!.id);
            } else {
              rejectCandidate(statusConfirmState.application!.id, undefined, reason);
            }
          }}
        />
      )}

      {/* Bottom Navigation */}
      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
