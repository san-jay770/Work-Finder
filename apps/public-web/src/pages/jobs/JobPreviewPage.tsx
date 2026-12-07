import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Eye,
  Edit,
  Send,
  Building,
  MapPin,
  Clock,
  Calendar,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  AlertCircle,
  Briefcase,
  Share2,
  Sparkles,
  Zap,
  Building2,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { useJob } from '../../context/JobContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';

export const JobPreviewPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { getJobById, publishJob } = useJob();
  const { verification } = useOwnerRegistration();
  const { showToast } = useApp();

  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const job = jobId ? getJobById(jobId) : undefined;
  const verificationStatus = verification.status || 'NOT_SUBMITTED';
  const isVerified = verificationStatus === 'VERIFIED';

  if (!job) {
    return (
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle className="w-12 h-12 text-[#718078] mb-3" />
          <h2 className="text-base font-bold text-[#17231D]">Job Not Found</h2>
          <p className="text-xs text-[#718078] mt-1 mb-4">
            The requested job posting preview could not be found.
          </p>
          <button
            onClick={() => navigate('/owner/jobs')}
            className="px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
          >
            Back to My Jobs
          </button>
        </div>
      </ResponsiveContainer>
    );
  }

  const handlePublish = () => {
    const result = publishJob(job.id, verificationStatus);
    if (result.success) {
      showToast('🎉 Job successfully published live!');
      navigate('/owner/jobs');
    } else {
      setShowVerificationModal(true);
    }
  };

  const isQuick = job.postingMode === 'QUICK_HIRE';

  return (
    <ResponsiveContainer>
      <DevicePreviewToggle />

      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Top Preview Banner */}
        <div className="sticky top-0 z-40 bg-[#17231D] text-white px-4 py-2.5 flex items-center justify-between text-xs font-bold shadow-md">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="text-amber-400 font-extrabold tracking-wide uppercase text-[11px]">
              Candidate Preview Mode
            </span>
          </div>
          <button
            onClick={() =>
              navigate(
                isQuick ? '/owner/jobs/quick-hire' : '/owner/jobs/advanced-hire'
              )
            }
            className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-lg text-xs font-semibold transition"
          >
            <Edit className="w-3.5 h-3.5" />
            <span>Edit Post</span>
          </button>
        </div>

        {/* Sub Header */}
        <div className="bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/owner/jobs')}
            className="flex items-center gap-1 text-xs font-bold text-[#718078] hover:text-[#17231D]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
            {job.postingMode === 'QUICK_HIRE' ? (
              <>
                <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Quick Hire</span>
              </>
            ) : (
              <>
                <Building2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Advanced Hire</span>
              </>
            )}
          </span>
        </div>

        {/* Candidate View Body */}
        <div className="flex-1 p-4 space-y-4">
          {/* Main Hero Card */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E7F6EE] text-[#008C52] font-black text-lg flex items-center justify-center border border-[#13A66A]/20">
                  {job.businessName?.charAt(0) || 'J'}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#718078]">
                      {job.businessName || 'JobNest Verified Employer'}
                    </span>
                    {job.businessVerified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#008C52]" />
                    )}
                  </div>
                  <h1 className="text-lg font-black text-[#17231D] leading-snug">
                    {job.title}
                  </h1>
                </div>
              </div>
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-1 rounded-lg">
                {job.employmentType}
              </span>
              <span className="text-[11px] font-bold text-[#17231D] bg-[#F0F4F2] px-2.5 py-1 rounded-lg">
                {job.category}
              </span>
              {job.urgentHiring && (
                <span className="text-[11px] font-black text-red-700 bg-red-100 px-2.5 py-1 rounded-lg uppercase">
                  Urgent Hiring
                </span>
              )}
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E1EAE5] text-xs">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#008C52] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#718078]">Compensation</div>
                  <div className="font-bold text-[#17231D]">
                    {job.salaryType === 'FIXED'
                      ? `₹${job.salaryAmount} / ${job.paymentFrequency}`
                      : job.salaryType === 'RANGE'
                      ? `₹${job.salaryMin} - ₹${job.salaryMax} / ${job.paymentFrequency}`
                      : 'Negotiable'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#008C52] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#718078]">Location</div>
                  <div className="font-bold text-[#17231D] truncate">{job.city}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#008C52] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#718078]">Work Schedule</div>
                  <div className="font-bold text-[#17231D]">
                    {job.shiftType || 'Full Time'} ({job.startTime || '09:00 AM'} -{' '}
                    {job.endTime || '06:00 PM'})
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#008C52] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#718078]">Vacancies</div>
                  <div className="font-bold text-[#17231D]">{job.vacancies} open position(s)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-sm space-y-3">
            <h3 className="text-sm font-black text-[#17231D]">Job Description</h3>
            <p className="text-xs text-[#718078] leading-relaxed whitespace-pre-line">
              {job.description || 'No detailed description provided.'}
            </p>

            {job.responsibilities && (
              <div className="pt-3 border-t border-[#E1EAE5]">
                <h4 className="text-xs font-bold text-[#17231D] mb-1">Key Responsibilities</h4>
                <p className="text-xs text-[#718078] leading-relaxed whitespace-pre-line">
                  {job.responsibilities}
                </p>
              </div>
            )}
          </div>

          {/* Requirements & Skills */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-sm space-y-3">
            <h3 className="text-sm font-black text-[#17231D]">Skills & Eligibility</h3>

            <div>
              <span className="text-[11px] font-bold text-[#718078] block mb-1.5">
                Required Skills:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {job.requiredSkills?.map((skill: string) => (
                  <span
                    key={skill}
                    className="text-xs font-semibold bg-[#E7F6EE] text-[#006B40] px-3 py-1 rounded-full border border-[#13A66A]/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E1EAE5] text-xs">
              <div>
                <span className="text-[#718078]">Education:</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {job.educationRequirement || 'Not Specified'}
                </p>
              </div>
              <div>
                <span className="text-[#718078]">Experience:</span>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {job.experienceRequirement || 'Fresher Eligible'}
                </p>
              </div>
            </div>
          </div>

          {/* Perks & Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-sm space-y-3">
              <h3 className="text-sm font-black text-[#17231D]">Perks & Benefits</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {job.benefits.map((b: string) => (
                  <div key={b} className="flex items-center gap-1.5 text-[#006B40] font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#008C52]" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Workplace Location */}
          <div className="bg-white rounded-3xl p-5 border border-[#E1EAE5] shadow-sm space-y-2">
            <h3 className="text-sm font-black text-[#17231D]">Workplace Address</h3>
            <p className="text-xs text-[#718078]">
              {job.fullAddress || job.city}
            </p>
          </div>
        </div>

        {/* Bottom Publish / Edit Actions */}
        <div className="mt-auto bg-white border-t border-[#E1EAE5] p-4 flex items-center justify-between gap-3 w-full">
          <button
            onClick={() =>
              navigate(
                isQuick ? '/owner/jobs/quick-hire' : '/owner/jobs/advanced-hire'
              )
            }
            className="flex-1 py-3 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-gray-50 flex items-center justify-center gap-1.5 transition"
          >
            <Edit className="w-4 h-4 text-[#718078]" />
            <span>Edit Post</span>
          </button>

          <button
            onClick={handlePublish}
            className="flex-1 py-3 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#006B40] transition shadow-md"
          >
            <Send className="w-4 h-4" />
            <span>Publish Job</span>
          </button>
        </div>

        {/* Verification Alert Modal */}
        {showVerificationModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
            <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-lg font-black text-[#17231D]">
                  Verification Required to Publish Live
                </h3>
                <p className="text-xs text-[#718078] mt-1 leading-relaxed">
                  Your job has been saved to your dashboard as a Draft. To broadcast this job live
                  to candidate search feeds, complete your business verification.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => navigate('/owner-registration/verification')}
                  className="w-full py-3 rounded-xl bg-[#008C52] text-white font-bold text-xs hover:bg-[#006B40] transition shadow-md"
                >
                  Verify Business Now
                </button>
                <button
                  onClick={() => {
                    setShowVerificationModal(false);
                    navigate('/owner/jobs');
                  }}
                  className="w-full py-2.5 rounded-xl border border-[#E1EAE5] text-[#718078] font-bold text-xs hover:bg-gray-50 transition"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ResponsiveContainer>
  );
};
