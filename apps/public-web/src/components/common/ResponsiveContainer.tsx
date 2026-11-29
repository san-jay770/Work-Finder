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
  const containerMaxWidth = maxWidth || (isDashboard ? 'max-w-7xl' : 'max-w-4xl');

  return (
    <div className="w-full min-h-screen bg-[#F7FAF8] flex flex-col selection:bg-[#E7F6EE] selection:text-[#006B40]">
      <div
        className={`w-full flex-1 flex flex-col ${containerMaxWidth} mx-auto relative ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

