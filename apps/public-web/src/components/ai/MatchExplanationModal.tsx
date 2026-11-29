import React from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Briefcase,
  GraduationCap,
  Clock,
  DollarSign,
  ShieldCheck,
  ChevronRight,
  Info,
} from 'lucide-react';
import { AIJobMatch } from '../../types/ai';
import { Link } from 'react-router-dom';

interface MatchExplanationModalProps {
  match: AIJobMatch;
  jobTitle?: string;
  businessName?: string;
  onClose: () => void;
}

export const MatchExplanationModal: React.FC<MatchExplanationModalProps> = ({
  match,
  jobTitle = 'Target Job',
  businessName = 'JobNest Employer',
  onClose,
}) => {
  const breakdown = [
    {
      label: 'Skills Match',
      weight: '30%',
      score: match.skillScore,
      icon: Sparkles,
      color: 'bg-[#008C52]',
    },
    {
      label: 'Experience Match',
      weight: '20%',
      score: match.experienceScore,
      icon: Briefcase,
      color: 'bg-[#13A66A]',
    },
    {
      label: 'Location Match',
      weight: '15%',
      score: match.locationScore,
      icon: MapPin,
      color: 'bg-[#008C52]',
    },
    {
      label: 'Work Type & Shift',
      weight: '15%',
      score: match.availabilityScore,
      icon: Clock,
      color: 'bg-[#13A66A]',
    },
    {
      label: 'Education Match',
      weight: '10%',
      score: match.educationScore,
      icon: GraduationCap,
      color: 'bg-[#008C52]',
    },
    {
      label: 'Salary Compatibility',
      weight: '10%',
      score: match.salaryScore,
      icon: DollarSign,
      color: 'bg-[#13A66A]',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E1EAE5] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#F7FAF8] border-b border-[#E1EAE5] flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold shadow-2xs">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#008C52] uppercase tracking-wider">
                Transparent AI Explanation
              </span>
              <h3 className="font-bold text-base text-[#17231D] mt-0.5 line-clamp-1">{jobTitle}</h3>
              <p className="text-xs text-[#718078] line-clamp-1">{businessName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-[#718078] border border-transparent hover:border-[#E1EAE5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Overall Score Circle & Summary */}
          <div className="p-5 rounded-2xl bg-[#F1FAF5] border border-[#008C52]/20 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-[#718078] block">Overall Compatibility</span>
              <div className="text-3xl font-extrabold text-[#008C52] mt-0.5">
                {match.overallScore}%{' '}
                <span className="text-xs font-semibold text-[#718078]">
                  ({match.overallScore >= 80 ? 'Strong Match' : match.overallScore >= 60 ? 'Moderate Match' : 'Potential Match'})
                </span>
              </div>
              <p className="text-xs text-[#17231D] mt-1.5 leading-snug">
                {match.explanations[0] || 'Meets key parameters based on your saved profile.'}
              </p>
            </div>

            <div className="w-16 h-16 rounded-full bg-white border-4 border-[#008C52] flex flex-col items-center justify-center shadow-xs shrink-0">
              <span className="text-base font-extrabold text-[#008C52] leading-none">{match.overallScore}</span>
              <span className="text-[9px] text-[#718078] font-bold">/ 100</span>
            </div>
          </div>

          {/* Missing data notice if applicable */}
          {match.missingDataNotice && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">{match.missingDataNotice}</span>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Complete your education or location step to enhance matching precision.
                </p>
              </div>
            </div>
          )}

          {/* 6 Dimension Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#718078] uppercase tracking-wider">
              Scoring Model Dimensions (100% Total)
            </h4>
            <div className="space-y-2.5">
              {breakdown.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#17231D] font-medium flex items-center gap-1.5">
                      <item.icon className="w-3.5 h-3.5 text-[#008C52]" />
                      {item.label} <span className="text-[#718078] text-[11px]">({item.weight})</span>
                    </span>
                    <span className="font-bold text-[#17231D]">{item.score}%</span>
                  </div>
                  <div className="w-full bg-[#F7FAF8] rounded-full h-2 overflow-hidden border border-[#E1EAE5]">
                    <div
                      className={`${item.color} h-full rounded-full transition-all duration-300`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#718078] uppercase tracking-wider">
              Skills Breakdown ({match.matchedSkills.length} Matched)
            </h4>

            {match.matchedSkills.length > 0 && (
              <div>
                <span className="text-[11px] font-semibold text-[#008C52] block mb-1.5">
                  ✓ Matched With Your Profile
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {match.matchedSkills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-[#E7F6EE] text-[#008C52] text-xs font-semibold rounded-lg border border-[#008C52]/20"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {match.missingSkills.length > 0 && (
              <div className="pt-1">
                <span className="text-[11px] font-semibold text-[#718078] block mb-1.5">
                  Skills Not Listed In Your Profile
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {match.missingSkills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg border border-gray-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Detailed Explanations */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#718078] uppercase tracking-wider">Key Match Factors</h4>
            <div className="space-y-1.5 text-xs text-[#17231D]">
              {match.explanations.map((exp, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-[#F7FAF8] p-2.5 rounded-xl border border-[#E1EAE5]">
                  <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
                  <span>{exp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fairness & Ethical Safeguards Notice */}
          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-600 text-[11px] flex items-start gap-2.5 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#17231D]">Fairness & Anti-Discrimination Policy:</span> Match scores
              are transparent recommendations calculated from structured skills, education, and location. Final hiring
              decisions are made solely by human employers. JobNest never uses religion, caste, gender, or protected
              personal attributes in AI ranking.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F7FAF8] border-t border-[#E1EAE5] flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-white border border-[#E1EAE5] hover:bg-gray-50 text-xs font-bold text-[#17231D] rounded-xl transition-colors"
          >
            Close Explanation
          </button>
          <Link
            to={`/worker/jobs/${match.jobId}`}
            onClick={onClose}
            className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-xs font-bold text-white rounded-xl text-center shadow-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <span>View & Apply</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
