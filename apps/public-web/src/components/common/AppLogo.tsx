import React from 'react';

export interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg';
  withTagline?: boolean;
  showTagline?: boolean;
  showIcon?: boolean;
  centered?: boolean;
  textClassName?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({
  size = 'md',
  withTagline = false,
  showTagline = false,
  showIcon = true,
  centered = false,
  textClassName = '',
}) => {
  const displayTagline = withTagline || showTagline;
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 44 : 32;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <div className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start'}`}>
      <div className="flex items-center gap-2.5">
        {showIcon && (
          <div
            className="rounded-xl overflow-hidden shrink-0 shadow-sm border border-[#E1EAE5]/60 bg-[#17231D]"
            style={{ width: iconSize, height: iconSize }}
          >
            <img
              src="/work-finder-logo.png"
              alt="Work Finder"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <span className={`font-extrabold text-[#17231D] tracking-tight ${textSize} ${textClassName}`}>
          Work <span className="text-[#008C52]">Finder</span>
        </span>
      </div>
      {displayTagline && (
        <p className="text-xs font-medium text-[#718078] mt-1 tracking-wide">
          Find Fast. Hire Local.
        </p>
      )}
    </div>
  );
};
