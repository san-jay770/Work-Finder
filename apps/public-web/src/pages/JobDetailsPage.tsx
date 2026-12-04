import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  Share2,
  Heart,
  MapPin,
  CheckCircle2,
  Building2,
  Check,
  Clock,
  Briefcase,
  ShieldCheck,
} from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { StickyBottomBar } from '../components/common/StickyBottomBar';
import { FULL_TIME_JOBS } from '../data/fullTimeJobs';
import { PART_TIME_JOBS } from '../data/partTimeJobs';
import { useApp } from '../context/AppContext';

export const JobDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { isJobSaved, toggleSaveJob, isJobApplied, applyToJob, showToast } = useApp();

  const allJobs = [...FULL_TIME_JOBS, ...PART_TIME_JOBS];
  const job = allJobs.find((j) => j.id === id) || FULL_TIME_JOBS[0];

  const saved = isJobSaved(job.id);
  const applied = isJobApplied(job.id);

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        {/* Top Header Actions matching Screen 10 */}
        <header className="px-5 pt-3 pb-3 bg-white border-b border-[#E1EAE5] flex items-center justify-between sticky top-0 z-20">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: job.title,
                    text: `Apply for ${job.title} at ${job.business}`,
                    url: window.location.href,
                  });
                } else {
                  showToast('Job link copied to clipboard!');
                }
              }}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-[#F7FAF8]"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleSaveJob(job.id)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition ${
                saved
                  ? 'border-[#008C52] bg-[#E7F6EE] text-[#008C52]'
                  : 'border-[#E1EAE5] text-[#718078] hover:bg-[#F7FAF8]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current text-[#008C52]' : ''}`} />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1">
          {/* Header Banner Image matching Screen 10 */}
          <div className="h-44 w-full bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 relative flex items-center justify-center text-white overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" />
            <div className="text-center p-4 relative z-10">
              <Building2 className="w-12 h-12 mx-auto text-[#13A66A] opacity-90 mb-1" />
              <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                {job.business} Campus
              </span>
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* Title & Company Info matching Screen 10 */}
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                {job.title}
              </h1>

              <div className="flex items-center gap-1.5 mt-1 text-xs font-semibold text-[#17231D]">
                <span className="text-[#008C52] font-bold">{job.business}</span>
                {job.verified && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#008C52] fill-[#E7F6EE]" />
                )}
              </div>

              <p className="text-xs text-[#718078] flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#008C52]" /> {job.location} • {job.jobType}
              </p>

              <div className="mt-3">
                <span className="text-xl font-black text-[#008C52]">{job.salary}</span>
                <span className="text-xs text-[#718078] ml-1 font-medium">{job.paymentFrequency}</span>
              </div>
            </div>

            {/* Quick Badges matching Screen 10 */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] font-semibold">
                {job.experience}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] font-semibold">
                {job.qualifications || 'B.E / B.Tech'}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] font-semibold">
                {job.workMode || 'On-site'}
              </span>
            </div>

            {/* Job Description matching Screen 10 */}
            <div>
              <h3 className="text-xs font-bold text-[#17231D] uppercase tracking-wider mb-2">
                Job Description
              </h3>
              <p className="text-xs text-[#718078] leading-relaxed">
                {job.description ||
                  'We are looking for a passionate Software Developer to join our growing team. You will work on modern web technologies and contribute to exciting projects.'}
              </p>
            </div>

            {/* Skills Required Pills matching Screen 10 */}
            {job.skills && (
              <div>
                <h3 className="text-xs font-bold text-[#17231D] uppercase tracking-wider mb-2">
                  Skills Required
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E7F6EE] text-[#006B40] border border-[#13A66A]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Trust and Safety Guarantee */}
            <div className="p-3 rounded-xl bg-white border border-[#E1EAE5] flex items-center gap-2.5 text-xs text-[#718078]">
              <ShieldCheck className="w-5 h-5 text-[#008C52] shrink-0" />
              <span>JobNest Guarantee: Zero application fees. Verified employer identity.</span>
            </div>
          </div>
        </div>

        {/* Bottom Apply Now Button */}
        <StickyBottomBar className="px-5 py-4 border-t border-[#E1EAE5] bg-white">
          {applied ? (
            <div className="w-full h-12 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#006B40] flex items-center justify-center font-bold text-xs gap-1.5">
              <Check className="w-4 h-4" /> Application Submitted
            </div>
          ) : (
            <PrimaryButton
              fullWidth
              onClick={() => {
                applyToJob(job.id);
              }}
            >
              Apply Now
            </PrimaryButton>
          )}
        </StickyBottomBar>
      </ResponsiveContainer>
    </>
  );
};
