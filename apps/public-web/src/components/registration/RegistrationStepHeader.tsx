import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';

interface RegistrationStepHeaderProps {
  step: number; // 1 to 5
  totalSteps?: number;
  title: string;
  description: string;
  onBack?: () => void;
  backFallbackUrl?: string;
}

export const RegistrationStepHeader: React.FC<RegistrationStepHeaderProps> = ({
  step,
  totalSteps = 5,
  title,
  description,
  onBack,
  backFallbackUrl,
}) => {
  const navigate = useNavigate();
  const { profileCompletion, jobType } = useRegistration();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backFallbackUrl) {
      navigate(backFallbackUrl);
    } else {
      navigate(-1);
    }
  };

  const progressPercentage = Math.round((step / totalSteps) * 100);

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
          <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full border border-[#13A66A]/20">
            {jobType === 'PART_TIME' ? 'Part-Time' : 'Full-Time'} Registration
          </span>
          <span className="text-xs font-bold text-[#718078]">
            Step <strong className="text-[#17231D]">{step}</strong> of {totalSteps}
          </span>
        </div>
      </div>

      {/* Progress Bar (5 Steps) */}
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
          <div className="hidden xs:flex items-center gap-1 text-[11px] font-bold text-[#006B40] bg-[#F1FAF5] px-2 py-0.5 rounded-md">
            <Sparkles className="w-3 h-3 text-[#008C52]" />
            {profileCompletion}% Ready
          </div>
        </div>
        <p className="text-xs text-[#718078] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
