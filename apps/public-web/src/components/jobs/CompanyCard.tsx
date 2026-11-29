import React from 'react';
import { Building2, MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { Company } from '../../types';
import { useApp } from '../../context/AppContext';

interface CompanyCardProps {
  company: Company;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  const { showToast } = useApp();

  return (
    <div className="p-4 rounded-xl border border-[#E1EAE5] bg-white hover:border-[#13A66A] hover:shadow-card transition flex flex-col justify-between">
      <div className="flex items-start gap-3">
        <div
          className={`w-11 h-11 rounded-xl ${company.logoBg} flex items-center justify-center font-bold text-sm shrink-0 border border-[#E1EAE5]/60`}
        >
          {company.logo}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-[#17231D] truncate">{company.name}</h4>
          <p className="text-[11px] text-[#718078]">{company.industry}</p>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-[#718078]">
            <span className="flex items-center gap-0.5">
              <MapPin className="w-3 h-3 text-[#008C52]" /> {company.location}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E1EAE5]/60 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full flex items-center gap-1">
          <Briefcase className="w-3 h-3" /> {company.openPositions} Openings
        </span>
        <button
          onClick={() => showToast(`Viewing openings at ${company.name}`)}
          className="text-[11px] font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5"
        >
          View Jobs <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
