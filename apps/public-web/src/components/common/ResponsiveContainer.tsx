import React from 'react';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  isDashboard?: boolean;
  maxWidth?: string;
  className?: string;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  isDashboard = false,
  maxWidth,
  className = '',
}) => {
  const containerMaxWidth = maxWidth || (isDashboard ? 'max-w-7xl' : 'max-w-5xl');

  return (
    <div className="w-full max-w-full min-h-screen bg-[#F2F6F4] flex flex-col selection:bg-[#E7F6EE] selection:text-[#006B40] overflow-x-clip overscroll-x-none touch-pan-y">
      <div
        className={`w-full ${containerMaxWidth} mx-auto min-w-0 flex-1 flex flex-col relative bg-[#F7FAF8] md:shadow-[0_0_32px_rgba(20,50,35,0.05)] md:border-x md:border-[#E1EAE5]/80 overflow-x-clip ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

