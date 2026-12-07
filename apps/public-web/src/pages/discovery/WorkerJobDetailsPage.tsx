import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  MapPin,
  Clock,
  Briefcase,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Flag,
  MessageSquare,
  Phone,
  Users,
  Zap,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { ContactModal } from '../../components/discovery/ContactModal';
import { useJob } from '../../context/JobContext';
import { useDiscovery } from '../../context/DiscoveryContext';
import { useApp } from '../../context/AppContext';
import { calculateDistanceKm } from '../../services/jobDiscoveryService';
import { isUploadedImageUrl } from '../../services/companyProfileService';

export const WorkerJobDetailsPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const {
    getJobById,
    recordJobView,
    canCallEmployer,
  } = useJob();
  const { currentLocation } = useDiscovery();

  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactMode, setContactMode] = useState<'chat' | 'call'>('chat');

  const job = jobId ? getJobById(jobId) : undefined;

  useEffect(() => {
    if (jobId) {
      recordJobView(jobId);
    }
  }, [jobId]);

  if (!job) {
    return (
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#F7FAF8]">
          <AlertCircle className="w-12 h-12 text-[#718078] mb-3" />
          <h2 className="text-base font-bold text-[#17231D]">Job Not Found</h2>
          <p className="text-xs text-[#718078] mt-1 mb-4">
            The job listing you are looking for is either closed, removed, or no longer available.
          </p>
          <button
            type="button"
            onClick={() => navigate('/worker/search')}
            className="px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
          >
            Explore Other Jobs
          </button>
        </div>
      </ResponsiveContainer>
    );
  }

  // Calculate distance if coordinates available
  const distanceKm =
    currentLocation.latitude &&
    currentLocation.longitude &&
    job.latitude &&
    job.longitude
      ? calculateDistanceKm(
          currentLocation.latitude,
          currentLocation.longitude,
          job.latitude,
          job.longitude
        )
      : null;

  const formattedSalary =
    job.salaryType === 'FIXED'
      ? `₹${job.salaryAmount} / ${job.paymentFrequency}`
      : job.salaryType === 'RANGE'
      ? `₹${(Number(job.salaryMin) >= 100000 ? (Number(job.salaryMin) / 100000).toFixed(1) + 'L' : job.salaryMin)} – ₹${(Number(job.salaryMax) >= 100000 ? (Number(job.salaryMax) / 100000).toFixed(1) + ' LPA' : job.salaryMax + ' ' + job.paymentFrequency)}`
      : 'Negotiable';

  const callAllowed = canCallEmployer(job.id).allowed;

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Scrollable Content Body */}
        <div className="flex-1 p-4 sm:p-6 space-y-4">
          {/* Main Card: Company & Position Overview */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate(`/company/${job.businessId}`)}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#E7F6EE] text-[#008C52] font-black text-xl flex items-center justify-center flex-shrink-0 border border-[#13A66A]/20 shadow-xs overflow-hidden hover:opacity-90 transition"
                title={`View ${job.businessName} profile`}
              >
                {isUploadedImageUrl(job.businessLogo) ? (
                  <img
                    src={job.businessLogo}
                    alt={`${job.businessName} logo`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Briefcase className="w-6 h-6 text-[#008C52]" aria-hidden="true" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => navigate(`/company/${job.businessId}`)}
                    className="text-xs sm:text-sm font-bold text-[#008C52] hover:underline text-left"
                  >
                    {job.businessName}
                  </button>
                  {job.businessVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <h1 className="text-lg sm:text-xl font-black text-[#17231D] leading-snug mt-1">
                  {job.title}
                </h1>
                <p className="text-xs text-[#718078] mt-1">
                  {job.category} • {job.city}
                  {distanceKm !== null && (
                    <strong className="text-[#008C52] ml-1">({distanceKm} km away)</strong>
                  )}
                </p>
              </div>
            </div>

            {/* Badges Row */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E1EAE5]/60">
              <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2.5 py-1 rounded-lg">
                {job.employmentType}
              </span>
              <span className="text-[11px] font-medium text-[#17231D] bg-[#F0F4F2] px-2.5 py-1 rounded-lg">
                {job.workMode}
              </span>
              {job.urgentHiring && (
                <span className="text-[11px] font-black text-red-700 bg-red-100 px-2.5 py-1 rounded-lg uppercase inline-flex items-center gap-1">
                  <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Urgent Hiring</span>
                </span>
              )}
            </div>

            {/* 4 Metrics Key Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-3 border-t border-[#E1EAE5] text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Compensation
                  </span>
                  <span className="font-extrabold text-[#17231D] block truncate">
                    {formattedSalary}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Shift / Timings
                  </span>
                  <span className="font-extrabold text-[#17231D] block truncate">
                    {job.startTime} – {job.endTime}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Vacancies
                  </span>
                  <span className="font-extrabold text-[#17231D] block truncate">
                    {job.vacancies} open
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Experience
                  </span>
                  <span className="font-extrabold text-[#17231D] block truncate">
                    {job.experienceRequirement || 'Fresher'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm sm:text-base font-black text-[#17231D]">
              Job Overview & Description
            </h2>
            <p className="text-xs sm:text-sm text-[#718078] leading-relaxed whitespace-pre-line">
              {job.description}
            </p>

            {job.responsibilities && (
              <div className="pt-3 border-t border-[#E1EAE5]">
                <h3 className="text-xs sm:text-sm font-bold text-[#17231D] mb-1.5">
                  Key Responsibilities
                </h3>
                <p className="text-xs sm:text-sm text-[#718078] leading-relaxed whitespace-pre-line">
                  {job.responsibilities}
                </p>
              </div>
            )}
          </div>

          {/* Requirements & Skills + Perks Grid on Tablet/Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Requirements & Skills */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-3">
              <h2 className="text-sm sm:text-base font-black text-[#17231D]">
                Candidate Eligibility
              </h2>

              {job.requiredSkills && job.requiredSkills.length > 0 && (
                <div>
                  <span className="text-[11px] font-bold text-[#718078] block mb-1.5">
                    Required Skills:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {job.requiredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-semibold bg-[#E7F6EE] text-[#006B40] px-3 py-1 rounded-full border border-[#13A66A]/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E1EAE5] text-xs">
                <div>
                  <span className="text-[11px] text-[#718078] block">Education Required:</span>
                  <p className="font-bold text-[#17231D] mt-0.5">{job.educationRequirement}</p>
                  {job.degree && <p className="text-[11px] text-[#718078]">{job.degree}</p>}
                </div>

                <div>
                  <span className="text-[11px] text-[#718078] block">Languages Spoken:</span>
                  <p className="font-bold text-[#17231D] mt-0.5">
                    {job.languages?.join(', ') || 'Tamil, English'}
                  </p>
                </div>
              </div>
            </div>

            {/* Perks & Benefits Provided */}
            {job.benefits && job.benefits.length > 0 && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-3">
                <h2 className="text-sm sm:text-base font-black text-[#17231D]">
                  Perks & Benefits
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {job.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-2 text-[#006B40] font-semibold bg-[#F1FAF5]/60 px-3 py-2 rounded-xl border border-[#13A66A]/15"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Workplace & Location */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-3">
            <h2 className="text-sm sm:text-base font-black text-[#17231D]">
              Workplace Location
            </h2>
            <p className="text-xs sm:text-sm text-[#718078] flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
              <span>{job.fullAddress || job.city}</span>
            </p>

            <button
              type="button"
              onClick={() => navigate('/worker/nearby')}
              className="w-full sm:w-auto sm:px-5 py-2.5 bg-[#F1FAF5] hover:bg-[#E7F6EE] border border-[#13A66A]/20 text-[#006B40] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
            >
              <span>View On Nearby Map</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Safety & Report */}
          <div className="p-4 rounded-2xl border border-dashed border-[#E1EAE5] bg-white/70 text-center space-y-2">
            <p className="text-[11px] sm:text-xs text-[#718078]">
              JobNest verifies registered businesses. Never pay money for job interviews.
            </p>
            <button
              type="button"
              onClick={() => showToast('Job reported for review by trust & safety team.')}
              className="text-xs font-bold text-red-600 hover:underline inline-flex items-center gap-1"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Report this listing</span>
            </button>
          </div>

          {/* Spacer so fixed bottom Chat / Contact bar never overlaps page content */}
          <div className="h-24 shrink-0" aria-hidden="true" />
        </div>

        {/* Fixed Bottom Chat / Contact Action Bar */}
        <div
          data-no-swipe="true"
          className="fixed bottom-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] shadow-[0_-4px_20px_rgba(20,50,35,0.06)] pb-[env(safe-area-inset-bottom)]"
        >
          <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="hidden sm:flex flex-col min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#718078]">
                Direct Employer Contact
              </span>
              <span className="text-xs font-extrabold text-[#17231D] truncate">
                {job.businessName}
              </span>
            </div>

            <div className="flex items-center gap-2.5 flex-1 sm:flex-initial sm:min-w-[300px]">
              <button
                type="button"
                onClick={() => {
                  setContactMode('chat');
                  setContactModalOpen(true);
                }}
                title="Chat with employer"
                className="flex-1 h-12 px-4 rounded-xl bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-sm"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Chat / Contact</span>
              </button>

              {callAllowed && (
                <button
                  type="button"
                  onClick={() => {
                    setContactMode('call');
                    setContactModalOpen(true);
                  }}
                  title="Call employer"
                  className="h-12 px-4 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] hover:bg-[#E7F6EE] text-[#006B40] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#008C52] shrink-0" />
                  <span>Call</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Contact Modal */}
        <ContactModal
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
          job={job}
          initialMode={contactMode}
        />
      </div>
    </ResponsiveContainer>
  );
};
