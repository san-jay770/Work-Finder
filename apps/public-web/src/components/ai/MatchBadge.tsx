import React, { useState } from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import { AIJobMatch } from '../../types/ai';
import { MatchExplanationModal } from './MatchExplanationModal';

interface MatchBadgeProps {
  match?: AIJobMatch;
  jobTitle?: string;
  businessName?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  clickable?: boolean;
}

export const MatchBadge: React.FC<MatchBadgeProps> = ({
  match,
  jobTitle,
  businessName,
  size = 'md',
  className = '',
  clickable = true,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!match) return null;

  const score = match.overallScore;
  let bg = 'bg-[#E7F6EE] text-[#008C52] border-[#008C52]/30';
  if (score < 70) {
    bg = 'bg-amber-50 text-amber-800 border-amber-200';
  } else if (score < 50) {
    bg = 'bg-gray-100 text-gray-700 border-gray-200';
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          if (clickable) {
            e.stopPropagation();
            setIsModalOpen(true);
          }
        }}
        className={`inline-flex items-center gap-1.5 rounded-full font-bold border transition-all ${bg} ${sizeClasses[size]} ${
          clickable ? 'hover:shadow-xs hover:scale-102 cursor-pointer' : ''
        } ${className}`}
        title="Click to view explainable match breakdown"
      >
        <Sparkles className="w-3.5 h-3.5 shrink-0" />
        <span>{score}% Match</span>
        {clickable && <HelpCircle className="w-3 h-3 opacity-60 hover:opacity-100" />}
      </button>

      {isModalOpen && (
        <MatchExplanationModal
          match={match}
          jobTitle={jobTitle}
          businessName={businessName}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};
