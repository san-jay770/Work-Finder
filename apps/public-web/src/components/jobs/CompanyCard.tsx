import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { Company } from '../../types';
import { useJob } from '../../context/JobContext';
import { getCompanyActiveJobs, getBusinessRegistry, isUploadedImageUrl } from '../../services/companyProfileService';

interface CompanyCardProps {
  company: Company;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  const navigate = useNavigate();
  const { allJobs } = useJob();

  const activeJobs = getCompanyActiveJobs(allJobs, company.id);
  const totalActiveVacancies = activeJobs.reduce(
    (sum, job) => sum + Math.max(1, Number(job.vacancies) || 1),
    0
  );

  const registry = getBusinessRegistry();
  const registeredProfile = registry[company.id];
  const uploadedLogo = isUploadedImageUrl(registeredProfile?.logo)
    ? registeredProfile.logo
    : isUploadedImageUrl(company.logo)
    ? company.logo
    : null;

  const displayName = registeredProfile?.businessName || company.name;
  const displayIndustry = registeredProfile?.businessCategory || company.industry;
  const displayLocation = registeredProfile?.location?.city || company.location;

  const handleOpenCompany = () => {
    navigate(`/company/${company.id}`);
  };

  return (
    <div
      onClick={handleOpenCompany}
      className="p-4 rounded-xl border border-[#E1EAE5] bg-white hover:border-[#13A66A] hover:shadow-card transition flex flex-col justify-between cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shrink-0 border border-[#E1EAE5] overflow-hidden">
          {uploadedLogo ? (
            <img
              src={uploadedLogo}
              alt={`${displayName} logo`}
              className="w-full h-full object-cover"
            />
          ) : (
            <Building2 className="w-5 h-5 text-[#008C52]" aria-hidden="true" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-[#17231D] truncate">{displayName}</h4>
          <p className="text-[11px] text-[#718078] truncate">{displayIndustry}</p>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-[#718078]">
            <span className="flex items-center gap-0.5 truncate">
              <MapPin className="w-3 h-3 text-[#008C52] shrink-0" aria-hidden="true" />
              <span className="truncate">{displayLocation}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E1EAE5]/60 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full flex items-center gap-1">
          <Briefcase className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>{totalActiveVacancies} Openings</span>
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpenCompany();
          }}
          className="text-[11px] font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5 shrink-0"
        >
          <span>View Company</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
