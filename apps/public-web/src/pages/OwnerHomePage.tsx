import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  Users,
  Briefcase,
  CheckCircle,
  Eye,
  ChevronRight,
  TrendingUp,
  Sparkles,
  Store,
  Building2,
  MapPin,
  Edit3,
} from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { TopHeader } from '../components/navigation/TopHeader';
import { BottomNavigation } from '../components/navigation/BottomNavigation';
import { CandidateCard } from '../components/dashboard/CandidateCard';
import { ApplicantModal } from '../components/dashboard/ApplicantModal';
import { PostJobModal } from '../components/dashboard/PostJobModal';
import { LocationModal } from '../components/navigation/LocationModal';
import { NotificationPanel } from '../components/navigation/NotificationPanel';
import { VerificationStatusBadge } from '../components/registration/VerificationStatusBadge';
import { OWNER_DASHBOARD_STATS, OWNER_POSTED_JOBS, RECENT_APPLICANTS } from '../data/ownerDashboard';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useOwnerRegistration } from '../context/OwnerRegistrationContext';
import { useJob } from '../context/JobContext';
import { Applicant } from '../types';

export const OwnerHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { allJobs, applications } = useJob();
  const {
    savedBusinessProfile,
    businessDetails,
    ownerPersonalDetails,
    businessType,
    location,
    verification,
  } = useOwnerRegistration();

  const {
    setIsPostJobModalOpen,
    setActiveModalApplicant,
    showToast,
  } = useApp();

  const handleViewApplicant = (applicant: Applicant) => {
    const matchedApp = applications.find((a) => a.id === applicant.id);
    if (matchedApp) {
      navigate(`/owner/applicants/${matchedApp.id}`);
    } else {
      setActiveModalApplicant(applicant);
    }
  };

  const dynamicApplicants: Applicant[] = applications.map((app) => ({
    id: app.id,
    name: app.workerName,
    avatar: app.workerName.slice(0, 2).toUpperCase(),
    avatarBg: 'bg-[#008C52]',
    qualification: app.workerEducation || 'Higher Secondary (12th)',
    experience: app.workerExperience || '1 Year Experience',
    appliedJob: app.jobTitle,
    appliedDate: new Date(app.appliedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    phone: app.workerPhone,
    email: `${app.workerName.toLowerCase().replace(/\s+/g, '')}@jobnest.demo`,
    shortlisted: app.status === 'SHORTLISTED',
    status: app.status === 'APPLIED' ? 'Pending' : (app.status === 'SHORTLISTED' ? 'Shortlisted' : (app.status === 'INTERVIEW' ? 'Interview' : (app.status === 'HIRED' ? 'Hired' : 'Rejected'))),
  }));

  const displayApplicants = [...dynamicApplicants, ...RECENT_APPLICANTS];

  const bizName = savedBusinessProfile?.businessName || businessDetails.businessName || 'GreenBite Restaurant & Cafe';
  const ownerName = savedBusinessProfile?.ownerPersonalDetails.fullName || ownerPersonalDetails.fullName || 'Arunachalam K';
  const city = savedBusinessProfile?.location.city || location.city || 'Rasipuram';
  const status = savedBusinessProfile?.verification.status || verification.status || 'PENDING';
  const isVerified = status === 'VERIFIED';

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        {/* Top Header */}
        <TopHeader
          showLocation={false}
          showRoleBadge
          subtitle="Employer Dashboard"
        />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6">
          <div className="p-4 sm:p-6 space-y-5">
            {/* Employer Profile Header matching Screen 8 */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#E1EAE5]">
              <div className="w-12 h-12 rounded-xl bg-[#008C52] text-white flex items-center justify-center font-black text-base shadow-sm">
                {bizName.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-sm font-black text-[#17231D] truncate">
                    {bizName}
                  </h2>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isVerified ? 'bg-[#008C52]' : 'bg-amber-500'
                    }`}
                  />
                </div>
                <p className="text-xs text-[#718078] flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-[#008C52]" /> {businessType} • {city}
                </p>
                <p className="text-[11px] text-[#718078]">Owner: {ownerName}</p>
              </div>

              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <button
                  onClick={() => navigate('/owner/jobs/create')}
                  className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Post</span>
                </button>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/company/${savedBusinessProfile?.id || 'owner-current'}`)
                    }
                    className="text-[11px] font-semibold text-[#17231D] hover:text-[#008C52] hover:underline"
                  >
                    Company Page
                  </button>
                  <button
                    onClick={() => navigate('/owner/register/review')}
                    className="text-[11px] font-semibold text-[#008C52] hover:underline flex items-center gap-0.5"
                  >
                    <Edit3 className="w-3 h-3" /> Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Verification Status Banner with Prototype Status Switcher */}
            <VerificationStatusBadge
              status={status}
              rejectionReason={verification.rejectionReason}
              referenceId={verification.referenceId}
              onResubmit={() => navigate('/owner/register/verification')}
              showAdminSimulator
            />

            {/* Green Hero Banner matching Reference Screen 8 */}
            <div className="rounded-2xl bg-gradient-to-r from-[#008C52] to-[#006B40] text-white p-5 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <div className="space-y-1">
                  <h3 className="text-base font-black tracking-tight flex items-center gap-1.5">
                    Post Jobs & Hire Talent <ChevronRight className="w-4 h-4 text-[#E7F6EE]" />
                  </h3>
                  <p className="text-xs text-[#E7F6EE]">
                    Find the right people for your business
                  </p>
                </div>
              </div>

              {/* Action Buttons inside Banner */}
              <div className="flex gap-2.5 pt-1">
                <button
                  onClick={() => navigate('/owner/jobs/create')}
                  className="px-4 py-2 bg-white text-[#006B40] text-xs font-black rounded-xl shadow-xs hover:bg-[#F1FAF5] transition flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4 text-[#008C52]" />
                  Post Job
                </button>
                <button
                  onClick={() => navigate('/owner/jobs')}
                  className="px-4 py-2 bg-[#006B40]/80 border border-white/20 text-white text-xs font-bold rounded-xl hover:bg-[#006B40] transition"
                >
                  Manage Jobs ({allJobs.length})
                </button>
              </div>
            </div>

            {/* 3 Metric Summary Cards matching Reference Screen 8 */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-white border border-[#E1EAE5] text-center shadow-xs">
                <span className="text-xl font-black text-[#17231D] block">
                  {OWNER_DASHBOARD_STATS.activeJobs}
                </span>
                <span className="text-[11px] font-semibold text-[#718078] mt-0.5 block">
                  Active Jobs
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E1EAE5] text-center shadow-xs">
                <span className="text-xl font-black text-[#008C52] block">
                  {OWNER_DASHBOARD_STATS.totalApplicants + applications.length}
                </span>
                <span className="text-[11px] font-semibold text-[#718078] mt-0.5 block">
                  Applications
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E1EAE5] text-center shadow-xs">
                <span className="text-xl font-black text-[#17231D] block">
                  {OWNER_DASHBOARD_STATS.hiredCount}
                </span>
                <span className="text-[11px] font-semibold text-[#718078] mt-0.5 block">
                  Hired
                </span>
              </div>
            </div>

            {/* Recent Applications Section matching Screen 8 */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Recent Applications
                </h3>
                <button
                  onClick={() => navigate('/owner/applicants')}
                  className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5"
                >
                  View All ({displayApplicants.length}) <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Applicant rows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {displayApplicants.map((applicant) => (
                  <CandidateCard
                    key={applicant.id}
                    applicant={applicant}
                    onView={handleViewApplicant}
                  />
                ))}
              </div>
            </div>

            {/* Active Job Postings Management */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Your Active Listings
                </h3>
                <button
                  onClick={() => navigate('/owner/jobs')}
                  className="text-xs font-bold text-[#008C52] hover:underline"
                >
                  Manage All ({allJobs.length}) →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {OWNER_POSTED_JOBS.map((job) => (
                  <div
                    key={job.id}
                    className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-[#17231D]">{job.title}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EE] text-[#008C52]">
                          {job.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#718078] mt-0.5">
                        {job.salary} • {job.vacancies} vacancies • {job.location}
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-[#718078] mt-1">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="w-3 h-3 text-[#008C52]" aria-hidden="true" />
                          <span>{job.views} views</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3 h-3 text-[#008C52]" aria-hidden="true" />
                          <span>{job.applicants} applicants</span>
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => showToast(`Opening management controls for ${job.title}`)}
                      className="px-3 py-1.5 rounded-lg border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8]"
                    >
                      Manage
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        <ApplicantModal />
        <PostJobModal />
        <LocationModal />
        <NotificationPanel />

        {/* Bottom Navigation */}
        <BottomNavigation role="owner" />
      </ResponsiveContainer>
    </>
  );
};
