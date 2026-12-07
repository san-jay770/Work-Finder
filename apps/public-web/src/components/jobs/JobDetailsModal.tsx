import React from 'react';
import {
  MapPin,
  Clock,
  Briefcase,
  Share2,
  Bookmark,
  CheckCircle2,
  Building,
  ShieldCheck,
  Check,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { PrimaryButton } from '../common/PrimaryButton';

export const JobDetailsModal: React.FC = () => {
  const {
    activeModalJob,
    setActiveModalJob,
    applyToJob,
    isJobApplied,
    toggleSaveJob,
    isJobSaved,
  } = useApp();

  if (!activeModalJob) return null;

  const applied = isJobApplied(activeModalJob.id);
  const saved = isJobSaved(activeModalJob.id);

  return (
    <Modal
      isOpen={!!activeModalJob}
      onClose={() => setActiveModalJob(null)}
      title="Job Details"
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        {/* Top Company Info */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div
              className={`w-12 h-12 rounded-xl ${activeModalJob.logoBg || 'bg-[#E7F6EE] text-[#008C52]'} flex items-center justify-center font-bold text-sm shrink-0 border border-[#E1EAE5]`}
            >
              {activeModalJob.businessLogo || <Building className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-[#17231D]">{activeModalJob.title}</h3>
              <p className="text-xs font-semibold text-[#718078] flex items-center gap-1.5 mt-0.5">
                {activeModalJob.business}
                {activeModalJob.verified && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#008C52] fill-[#E7F6EE]" />
                )}
              </p>
              <p className="text-[11px] text-[#718078] flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3 text-[#008C52]" /> {activeModalJob.location}
                {activeModalJob.distance && ` • ${activeModalJob.distance} away`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleSaveJob(activeModalJob.id)}
              className={`p-2 rounded-lg border transition ${
                saved
                  ? 'border-[#008C52] bg-[#E7F6EE] text-[#008C52]'
                  : 'border-[#E1EAE5] text-[#718078] hover:bg-[#F7FAF8]'
              }`}
              title="Save Job"
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: activeModalJob.title,
                    text: `Check out ${activeModalJob.title} at ${activeModalJob.business} on Work Finder!`,
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Job link copied to clipboard!');
                }
              }}
              className="p-2 rounded-lg border border-[#E1EAE5] text-[#718078] hover:bg-[#F7FAF8] transition"
              title="Share Job"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Salary & Highlights Banner */}
        <div className="p-3.5 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-[#718078] block">Compensation</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-lg font-black text-[#008C52]">{activeModalJob.salary}</span>
              <span className="text-xs text-[#718078] font-medium">
                {activeModalJob.paymentFrequency}
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[11px] font-semibold text-[#718078] block">Work Mode</span>
            <span className="inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-[#006B40] border border-[#E1EAE5]">
              {activeModalJob.workMode || activeModalJob.jobType}
            </span>
          </div>
        </div>

        {/* Key Attributes Pills */}
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-[#008C52]" /> {activeModalJob.workingHours}
          </span>
          <span className="px-3 py-1 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] flex items-center gap-1.5 font-medium">
            <Briefcase className="w-3.5 h-3.5 text-[#008C52]" /> {activeModalJob.experience}
          </span>
          <span className="px-3 py-1 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] flex items-center gap-1.5 font-medium">
            <Users className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" /> {activeModalJob.vacancies} Vacanc{activeModalJob.vacancies > 1 ? 'ies' : 'y'}
          </span>
        </div>

        {/* Job Description */}
        <div>
          <h4 className="text-xs font-bold text-[#17231D] uppercase tracking-wider mb-1.5">
            Job Description
          </h4>
          <p className="text-xs text-[#718078] leading-relaxed">
            {activeModalJob.description ||
              'We are looking for dedicated candidates to join our team. Flexible hours, on-time daily/weekly payout, and direct communication with management.'}
          </p>
        </div>

        {/* Skills Required */}
        {activeModalJob.skills && activeModalJob.skills.length > 0 && (
          <div>
            <h4 className="text-xs font-bold text-[#17231D] uppercase tracking-wider mb-1.5">
              Skills Required
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {activeModalJob.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#E7F6EE] text-[#006B40] border border-[#13A66A]/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Zero Fee Guarantee Notice */}
        <div className="p-2.5 rounded-lg bg-white border border-[#E1EAE5] flex items-center gap-2 text-[11px] text-[#718078]">
          <ShieldCheck className="w-4 h-4 text-[#008C52] shrink-0" />
          <span>Work Finder Verified: No fees are charged from candidates for applying or interview.</span>
        </div>

        {/* Apply Button */}
        <div className="pt-2">
          {applied ? (
            <div className="w-full py-3 bg-[#E7F6EE] border border-[#008C52] text-[#006B40] rounded-xl text-center text-xs font-bold flex items-center justify-center gap-1.5">
              <Check className="w-4 h-4" /> Application Submitted
            </div>
          ) : (
            <PrimaryButton
              fullWidth
              onClick={() => {
                applyToJob(activeModalJob.id);
              }}
            >
              Apply Now
            </PrimaryButton>
          )}
        </div>
      </div>
    </Modal>
  );
};
