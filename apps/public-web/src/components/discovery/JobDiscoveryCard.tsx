import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Clock,
  ShieldCheck,
  Bookmark,
  ChevronRight,
  Briefcase,
  Sparkles,
  Zap,
} from 'lucide-react';
import { JobPost } from '../../types';
import { useJob } from '../../context/JobContext';
import { isUploadedImageUrl } from '../../services/companyProfileService';

interface JobDiscoveryCardProps {
  job: JobPost;
  distanceKm?: number | null;
  onSelect?: () => void;
}

export const JobDiscoveryCard: React.FC<JobDiscoveryCardProps> = ({
  job,
  distanceKm,
  onSelect,
}) => {
  const navigate = useNavigate();
  const { isJobSaved, toggleSaveJob } = useJob();
  const saved = isJobSaved(job.id);

  const handleClick = () => {
    if (onSelect) {
      onSelect();
    } else {
      navigate(`/worker/jobs/${job.id}`);
    }
  };

  const formattedSalary =
    job.salaryType === 'FIXED'
      ? `₹${job.salaryAmount} / ${job.paymentFrequency}`
      : job.salaryType === 'RANGE'
      ? `₹${(Number(job.salaryMin) >= 100000 ? (Number(job.salaryMin) / 100000).toFixed(1) + 'L' : job.salaryMin)} – ₹${(Number(job.salaryMax) >= 100000 ? (Number(job.salaryMax) / 100000).toFixed(1) + ' LPA' : job.salaryMax + ' ' + job.paymentFrequency)}`
      : 'Negotiable';

  const isQuick = job.postingMode === 'QUICK_HIRE';

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-2xl border border-[#E1EAE5] p-4 shadow-subtle hover:border-[#008C52] transition-all cursor-pointer flex flex-col justify-between group relative"
    >
      <div>
        {/* Top Header: Business Logo, Name, Verified Badge, Urgent, Save */}
        <div className="flex items-start justify-between gap-2.5 mb-2.5">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#E7F6EE] text-[#008C52] font-black text-sm flex items-center justify-center flex-shrink-0 border border-[#13A66A]/20 overflow-hidden">
              {isUploadedImageUrl(job.businessLogo) ? (
                <img
                  src={job.businessLogo}
                  alt={job.businessName}
                  className="w-full h-full object-cover"
                />
              ) : (
                job.businessLogo || job.businessName.slice(0, 2).toUpperCase()
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#718078] font-semibold">{job.businessName}</span>
                {job.businessVerified && (
                  <span title="Verified Business">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" />
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-[#17231D] group-hover:text-[#008C52] transition-colors leading-snug">
                {job.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveJob(job.id);
            }}
            aria-label={saved ? 'Remove from saved' : 'Save job'}
            className="p-1.5 rounded-full hover:bg-[#F7FAF8] text-[#718078] transition shrink-0"
          >
            <Bookmark
              className={`w-4 h-4 ${
                saved ? 'fill-[#008C52] text-[#008C52]' : 'text-[#718078]'
              }`}
            />
          </button>
        </div>

        {/* Tags Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#E7F6EE] text-[#006B40]">
            {job.employmentType}
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F0F4F2] text-[#17231D]">
            {job.category}
          </span>
          {job.urgentHiring && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-red-100 text-red-700 uppercase">
              Urgent
            </span>
          )}
          {job.workMode && job.workMode !== 'On-site' && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
              {job.workMode}
            </span>
          )}
        </div>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs py-2.5 border-t border-[#E1EAE5]/70 text-[#718078]">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
            <span className="truncate">
              {job.city}
              {distanceKm !== undefined && distanceKm !== null && (
                <strong className="text-[#006B40] ml-1">({distanceKm} km)</strong>
              )}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
            <span className="truncate">
              {job.shiftType || 'Regular'} ({job.startTime}–{job.endTime})
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
            <span className="truncate">{job.experienceRequirement || 'Fresher'}</span>
          </div>

          <div className="text-[11px] text-[#718078] text-right">
            <span>{job.createdAt || 'Recent'}</span>
          </div>
        </div>
      </div>

      {/* Bottom Footer: Salary and Action */}
      <div className="pt-2.5 border-t border-[#E1EAE5] flex items-center justify-between">
        <div>
          <span className="text-[10px] text-[#718078] uppercase font-bold tracking-wider block">
            Pay
          </span>
          <span className="text-sm font-black text-[#008C52]">{formattedSalary}</span>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] hover:bg-[#D1EFE0] px-3 py-1.5 rounded-xl flex items-center gap-1 transition"
        >
          <span>View Job</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
