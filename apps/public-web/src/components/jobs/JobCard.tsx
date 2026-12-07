import React from 'react';
import { MapPin, Clock, Users, Heart, ShieldCheck, ChevronRight, Zap } from 'lucide-react';
import { Job } from '../../types';
import { useApp } from '../../context/AppContext';
import { isUploadedImageUrl } from '../../services/companyProfileService';

export interface JobCardProps {
  job: Job;
  onPress?: () => void;
  onViewDetails?: (job: Job) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onPress, onViewDetails }) => {
  const { isJobSaved, toggleSaveJob, isJobApplied, setActiveModalJob } = useApp();
  const saved = isJobSaved(job.id);
  const applied = isJobApplied(job.id);

  const handleOpen = () => {
    if (onPress) {
      onPress();
    } else if (onViewDetails) {
      onViewDetails(job);
    } else {
      setActiveModalJob(job);
    }
  };

  return (
    <div
      onClick={handleOpen}
      className="bg-white rounded-[14px] border border-[#E1EAE5] p-4 shadow-subtle hover:border-[#008C52] transition-all cursor-pointer flex flex-col justify-between group"
    >
      <div>
        {/* Top row: Logo, Company, Title, Save */}
        <div className="flex items-start justify-between gap-2.5 mb-2.5">
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-[10px] flex items-center justify-center font-bold text-white text-sm flex-shrink-0 overflow-hidden ${
                isUploadedImageUrl(job.businessLogo) ? 'bg-white border border-[#E1EAE5]' : job.logoBg || 'bg-[#008C52]'
              }`}
            >
              {isUploadedImageUrl(job.businessLogo) ? (
                <img
                  src={job.businessLogo}
                  alt={job.business}
                  className="w-full h-full object-cover"
                />
              ) : (
                job.businessLogo || job.business.slice(0, 2).toUpperCase()
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#718078] font-medium">{job.business}</span>
                {job.verified && (
                  <span title="Verified Business">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" />
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-[#17231D] group-hover:text-[#008C52] transition-colors leading-tight mt-0.5">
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
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#718078] hover:text-[#DC4C4C] transition-colors flex-shrink-0"
            title={saved ? 'Remove from saved' : 'Save job'}
          >
            <Heart
              className={`w-4 h-4 ${
                saved ? 'fill-[#DC4C4C] text-[#DC4C4C]' : 'text-[#718078]'
              }`}
            />
          </button>
        </div>

        {/* Salary & Job Type row */}
        <div className="flex items-baseline gap-1.5 my-2">
          <span className="text-base font-extrabold text-[#008C52]">{job.salary}</span>
          <span className="text-xs text-[#718078] font-semibold">{job.paymentFrequency}</span>
          {job.urgent && (
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
              <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Urgent Hiring</span>
            </span>
          )}
          {applied && job.jobType !== 'Part-Time' && (
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#006B40] border border-emerald-200">
              ✓ Applied
            </span>
          )}
        </div>

        {/* Meta badges: Location, Time, Vacancies */}
        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs text-[#718078] py-2 border-t border-[#E1EAE5]">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#718078] flex-shrink-0" />
            <span className="truncate">
              {job.location} {job.distance ? `(${job.distance})` : ''}
            </span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <Clock className="w-3.5 h-3.5 text-[#718078] flex-shrink-0" />
            <span className="truncate">{job.workingHours}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#718078] flex-shrink-0" />
            <span>{job.vacancies} Vacancies</span>
          </div>

          <div className="text-right text-[11px] text-[#718078] font-medium">
            {job.experience}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-2.5 mt-1 border-t border-[#E1EAE5] flex items-center justify-between">
        <span className="text-[11px] text-[#718078]">{job.postedAt}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-1"
        >
          <span>View Job</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
