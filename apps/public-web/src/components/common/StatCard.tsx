import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: string;
  highlightColor?: string;
  subtext?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  trend,
  highlightColor = 'bg-[#E7F6EE] text-[#008C52]',
  subtext,
}) => {
  return (
    <div className="bg-white rounded-[14px] border border-[#E1EAE5] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(20,50,35,0.04)] flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-semibold text-[#718078] truncate">{label}</span>
        {icon && (
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${highlightColor}`}>
            {icon}
          </div>
        )}
      </div>
      <div>
        <div className="text-2xl font-extrabold text-[#17231D] tracking-tight">{value}</div>
        {(trend || subtext) && (
          <p className="text-[11px] text-[#718078] mt-1 font-medium">
            {trend && <span className="text-[#008C52] font-semibold mr-1">{trend}</span>}
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
};
