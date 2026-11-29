import React from 'react';
import { Clock, CheckCircle, Eye, BookmarkCheck } from 'lucide-react';
import { Applicant } from '../../types';
import { useApp } from '../../context/AppContext';

interface CandidateCardProps {
  applicant: Applicant;
  onView: (applicant: Applicant) => void;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ applicant, onView }) => {
  const { isApplicantShortlisted, toggleShortlistApplicant } = useApp();
  const isShortlisted = isApplicantShortlisted(applicant.id);

  return (
    <div className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white hover:border-[#13A66A] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className={`w-11 h-11 rounded-full ${applicant.avatarBg} text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm`}
        >
          {applicant.avatar}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-[#17231D]">{applicant.name}</h4>
            <span className="text-[10px] text-[#718078] flex items-center gap-0.5">
              <Clock className="w-2.5 h-2.5" /> Applied {applicant.appliedDate}
            </span>
          </div>
          <p className="text-[11px] font-semibold text-[#008C52] mt-0.5">
            {applicant.appliedJob}
          </p>
          <p className="text-[11px] text-[#718078]">
            {applicant.qualification} • {applicant.experience}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 self-end sm:self-center">
        <button
          onClick={() => onView(applicant)}
          className="px-3 py-1.5 rounded-lg border border-[#E1EAE5] text-[#17231D] hover:bg-[#F7FAF8] text-xs font-semibold flex items-center gap-1 transition"
        >
          <Eye className="w-3.5 h-3.5 text-[#718078]" />
          View
        </button>
        <button
          onClick={() => toggleShortlistApplicant(applicant.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
            isShortlisted
              ? 'bg-[#008C52] text-white shadow-sm'
              : 'bg-[#E7F6EE] text-[#006B40] hover:bg-[#D1EFE0]'
          }`}
        >
          {isShortlisted ? (
            <>
              <CheckCircle className="w-3.5 h-3.5" /> Shortlisted
            </>
          ) : (
            <>
              <BookmarkCheck className="w-3.5 h-3.5" /> Shortlist
            </>
          )}
        </button>
      </div>
    </div>
  );
};
