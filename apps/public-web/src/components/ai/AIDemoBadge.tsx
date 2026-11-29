import React from 'react';
import { Sparkles, Info } from 'lucide-react';

interface AIDemoBadgeProps {
  className?: string;
  showText?: boolean;
}

export const AIDemoBadge: React.FC<AIDemoBadgeProps> = ({ className = '', showText = true }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E7F6EE] text-[#008C52] text-[11px] font-semibold border border-[#008C52]/20 shadow-2xs ${className}`}
      title="Demo AI Mode: Deterministic matching grounded in actual JobNest data models. No live API keys exposed."
    >
      <Sparkles className="w-3.5 h-3.5 text-[#008C52]" />
      {showText && <span>AI Powered (Demo Engine)</span>}
    </span>
  );
};
