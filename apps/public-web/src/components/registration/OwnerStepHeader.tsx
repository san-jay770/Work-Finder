import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Building2 } from 'lucide-react';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';

interface OwnerStepHeaderProps {
  step: number; // 1 to 6
  totalSteps?: number;
  title: string;
  description: string;
  onBack?: () => void;
  backFallbackUrl?: string;
}

export const OwnerStepHeader: React.FC<OwnerStepHeaderProps> = ({
  step,
  totalSteps = 6,
  title,
  description,
  onBack,
  backFallbackUrl,
}) => {
  const navigate = useNavigate();
  const { businessType, verification } = useOwnerRegistration();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backFallbackUrl) {
      navigate(backFallbackUrl);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="pt-2 pb-5 border-b border-[#E1EAE5]/60 mb-5">
      {/* Top Navigation Row: Back Button & Step Counter */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={handleBack}
          className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
          aria-label="Go back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full border border-[#13A66A]/20 flex items-center gap-1">
            <Building2 className="w-3 h-3 text-[#008C52]" />
            {businessType || 'Employer'}
          </span>
          <span className="text-xs font-bold text-[#718078]">
            Step <strong className="text-[#17231D]">{step}</strong> of {totalSteps}
          </span>
        </div>
      </div>

      {/* Progress Bar (6 Steps) */}
      <div className="flex items-center gap-1.5 mb-4">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const stepNumber = idx + 1;
          const isDone = stepNumber < step;
          const isCurrent = stepNumber === step;

          return (
            <div
              key={idx}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                isDone
                  ? 'bg-[#008C52]'
                  : isCurrent
                  ? 'bg-[#13A66A]'
                  : 'bg-[#E1EAE5]'
              }`}
            />
          );
        })}
      </div>

      {/* Titles */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
            {title}
          </h1>
          {verification?.status && (
            <span
              className={`hidden xs:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full ${
                verification.status === 'VERIFIED'
                  ? 'bg-[#E7F6EE] text-[#006B40]'
                  : verification.status === 'PENDING'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-gray-100 text-[#718078]'
              }`}
            >
              {verification.status}
            </span>
          )}
        </div>
        <p className="text-xs text-[#718078] leading-relaxed">{description}</p>
      </div>
    </div>
  );
};
