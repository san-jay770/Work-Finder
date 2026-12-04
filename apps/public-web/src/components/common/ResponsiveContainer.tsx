import React from 'react';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  isDashboard?: boolean;
  maxWidth?: string;
  className?: string;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className="w-full max-w-full min-h-screen bg-[#F7FAF8] flex flex-col selection:bg-[#E7F6EE] selection:text-[#006B40] overflow-x-clip overscroll-x-none touch-pan-y">
      <div
        className={`w-full max-w-full min-w-0 flex-1 flex flex-col relative overflow-x-clip ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

