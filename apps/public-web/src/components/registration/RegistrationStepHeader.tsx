import React from 'react';
import { Sparkles } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';

interface RegistrationStepHeaderProps {
  step: number; // 1 to 4
  totalSteps?: number;
  title: string;
  description: string;
  onBack?: () => void;
  backFallbackUrl?: string;
}

export const RegistrationStepHeader: React.FC<RegistrationStepHeaderProps> = ({
  step,
  totalSteps = 4,
  title,
  description,
}) => {
  const { profileCompletion, jobType } = useRegistration();

  return (
    <div className="pt-2 pb-5 border-b border-[#E1EAE5]/60 mb-5">
      {/* Centered Registration Heading & Step Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="text-xs sm:text-sm font-extrabold text-[#006B40] bg-[#E7F6EE] px-3.5 py-1.5 rounded-full border border-[#13A66A]/20">
          {jobType === 'PART_TIME' ? 'Part-Time Registration' : 'Full-Time Registration'}
        </h2>
        <span className="text-xs font-bold text-[#718078]">
          Step <strong className="text-[#17231D]">{step}</strong> of {totalSteps}
        </span>
      </div>

      {/* Progress Bar (4 Steps) */}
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
