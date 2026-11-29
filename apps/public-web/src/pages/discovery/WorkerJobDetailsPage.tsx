import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Share2,
  MapPin,
  Clock,
  Calendar,
  Briefcase,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Building,
  Flag,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  Users,
  Check,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { ContactModal } from '../../components/discovery/ContactModal';
import { useJob } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { useDiscovery } from '../../context/DiscoveryContext';
import { useApp } from '../../context/AppContext';
import { calculateDistanceKm } from '../../services/jobDiscoveryService';

export const WorkerJobDetailsPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useApp();
  const {
    getJobById,
    isJobSaved,
    toggleSaveJob,
    hasWorkerApplied,
    recordJobView,
    canCallEmployer,
  } = useJob();
  const { currentLocation } = useDiscovery();

  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactMode, setContactMode] = useState<'chat' | 'call'>('chat');
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const job = jobId ? getJobById(jobId) : undefined;
  const isSaved = jobId ? isJobSaved(jobId) : false;
  const alreadyApplied = jobId && user?.id ? hasWorkerApplied(user.id, jobId) : false;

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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${job.title} at ${job.businessName}`,
        text: `Check out this job opportunity on JobNest: ${job.title}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Job link copied to clipboard! 📋');
    }
  };

  const handleApplyClick = () => {
    // If not authenticated, preserve redirect
    if (!user || user.role !== 'worker') {
      localStorage.setItem('jobnest_redirect_after_login', `/worker/jobs/${job.id}/apply`);
      showToast('Please login as Worker to submit your application.');
      navigate('/login/worker');
      return;
    }

    if (alreadyApplied) {
      showToast('You have already applied for this vacancy.');
      navigate('/worker/applied');
      return;
    }

    navigate(`/worker/jobs/${job.id}/apply`);
  };

  const formattedSalary =
    job.salaryType === 'FIXED'
      ? `₹${job.salaryAmount} / ${job.paymentFrequency}`
      : job.salaryType === 'RANGE'
      ? `₹${(Number(job.salaryMin) >= 100000 ? (Number(job.salaryMin) / 100000).toFixed(1) + 'L' : job.salaryMin)} – ₹${(Number(job.salaryMax) >= 100000 ? (Number(job.salaryMax) / 100000).toFixed(1) + ' LPA' : job.salaryMax + ' ' + job.paymentFrequency)}`
      : 'Negotiable';

  const isQuick = job.postingMode === 'QUICK_HIRE';
  const callAllowed = canCallEmployer(job.id).allowed;

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-30 bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between shadow-xs">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              title="Share job"
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-[#F7FAF8] transition"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => toggleSaveJob(job.id)}
              title={isSaved ? 'Unsave' : 'Save'}
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center transition hover:bg-[#F7FAF8]"
            >
              <Bookmark
                className={`w-4 h-4 ${
                  isSaved ? 'fill-[#008C52] text-[#008C52]' : 'text-[#718078]'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 p-4 pb-32 space-y-4 overflow-y-auto">
          {/* Main Card: Company & Position Overview */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#E7F6EE] text-[#008C52] font-black text-xl flex items-center justify-center flex-shrink-0 border border-[#13A66A]/20 shadow-xs">
                {job.businessLogo || job.businessName.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-[#718078]">
                    {job.businessName}
                  </span>
                  {job.businessVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <h1 className="text-lg font-black text-[#17231D] leading-snug mt-1">
                  {job.title}
                </h1>
                <p className="text-xs text-[#718078] mt-0.5">
                  {job.category} • {job.city}
                  {distanceKm !== null && (
                    <strong className="text-[#008C52] ml-1">({distanceKm} km away)</strong>
                  )}
                </p>
              </div>
            </div>

            {/* Badges Row */}
            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#E1EAE5]/60">
              <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2.5 py-1 rounded-lg">
                {job.employmentType}
              </span>
              <span className="text-[11px] font-medium text-[#17231D] bg-[#F0F4F2] px-2.5 py-1 rounded-lg">
                {job.workMode}
              </span>
              {job.urgentHiring && (
                <span className="text-[11px] font-black text-red-700 bg-red-100 px-2.5 py-1 rounded-lg uppercase">
                  ⚡ Urgent Hiring
                </span>
              )}
            </div>

            {/* 4 Metrics Key Specs Grid */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E1EAE5] text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Compensation
                  </span>
                  <span className="font-extrabold text-[#17231D]">{formattedSalary}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Shift / Timings
                  </span>
                  <span className="font-extrabold text-[#17231D]">
                    {job.startTime} – {job.endTime}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Vacancies
                  </span>
                  <span className="font-extrabold text-[#17231D]">{job.vacancies} open</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#718078] uppercase font-bold block">
                    Experience
                  </span>
                  <span className="font-extrabold text-[#17231D]">
                    {job.experienceRequirement || 'Fresher'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-xs space-y-3">
            <h3 className="text-sm font-black text-[#17231D]">Job Overview & Description</h3>
            <p className="text-xs text-[#718078] leading-relaxed whitespace-pre-line">
              {job.description}
            </p>

            {job.responsibilities && (
              <div className="pt-3 border-t border-[#E1EAE5]">
                <h4 className="text-xs font-bold text-[#17231D] mb-1.5">Key Responsibilities</h4>
                <p className="text-xs text-[#718078] leading-relaxed whitespace-pre-line">
                  {job.responsibilities}
                </p>
              </div>
            )}
          </div>

          {/* Requirements & Skills */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-xs space-y-3">
            <h3 className="text-sm font-black text-[#17231D]">Candidate Eligibility</h3>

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
            <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#17231D]">Perks & Benefits</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {job.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-1.5 text-[#006B40] font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Workplace & Location */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-xs space-y-3">
            <h3 className="text-sm font-black text-[#17231D]">Workplace Location</h3>
            <p className="text-xs text-[#718078] flex items-start gap-1.5 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
              <span>{job.fullAddress || job.city}</span>
            </p>

            <button
              type="button"
              onClick={() => navigate('/worker/nearby')}
              className="w-full py-2 bg-[#F1FAF5] hover:bg-[#E7F6EE] border border-[#13A66A]/20 text-[#006B40] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
            >
              <span>View On Nearby Map</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Safety & Report */}
          <div className="p-4 rounded-2xl border border-dashed border-[#E1EAE5] text-center space-y-2">
            <p className="text-[11px] text-[#718078]">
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
        </div>

        {/* Bottom Fixed Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] p-3.5 flex items-center justify-between gap-2.5 max-w-2xl mx-auto shadow-xl">
          {/* Contact options */}
          <button
            type="button"
            onClick={() => {
              setContactMode('chat');
              setContactModalOpen(true);
            }}
            title="Chat with employer"
            className="h-12 px-3.5 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] hover:bg-[#E7F6EE] text-[#006B40] font-bold text-xs flex items-center gap-1.5 transition shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-[#008C52]" />
            <span className="hidden xs:inline">Chat</span>
          </button>

          {callAllowed && (
            <button
              type="button"
              onClick={() => {
                setContactMode('call');
                setContactModalOpen(true);
              }}
              title="Call employer"
              className="h-12 px-3.5 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] hover:bg-[#E7F6EE] text-[#006B40] font-bold text-xs flex items-center gap-1.5 transition shrink-0"
            >
              <Phone className="w-4 h-4 text-[#008C52]" />
              <span className="hidden xs:inline">Call</span>
            </button>
          )}

          {/* Primary Apply Button */}
          {alreadyApplied ? (
            <button
              type="button"
              onClick={() => navigate('/worker/applied')}
              className="flex-1 h-12 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 border border-emerald-300"
            >
              <Check className="w-4 h-4 text-[#008C52] stroke-[3]" />
              <span>Already Applied (Track)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleApplyClick}
              className="flex-1 h-12 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#006B40] transition shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>Apply Now</span>
            </button>
          )}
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

