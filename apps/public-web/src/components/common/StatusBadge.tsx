import React from 'react';
import { CheckCircle2, AlertCircle, Clock, ShieldCheck } from 'lucide-react';

interface StatusBadgeProps {
  label: string;
  type?: 'success' | 'warning' | 'info' | 'verified';
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  type = 'success',
  size = 'sm',
}) => {
  const styles =
    type === 'verified'
      ? 'bg-[#E7F6EE] text-[#006B40] border-[#B9F1CD]'
      : type === 'warning'
      ? 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
      : type === 'info'
      ? 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
      : 'bg-[#E7F6EE] text-[#008C52] border-[#E1EAE5]';

  const icon =
    type === 'verified' ? (
      <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" />
    ) : type === 'warning' ? (
      <Clock className="w-3 h-3 text-[#D97706]" />
    ) : (
      <CheckCircle2 className="w-3 h-3 text-[#008C52]" />
    );

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold rounded-full border ${styles} ${
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      }`}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
};
