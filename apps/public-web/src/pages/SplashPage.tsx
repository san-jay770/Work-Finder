import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/language', { replace: true });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <ResponsiveContainer>
      <div className="flex-1 min-h-screen w-full bg-white flex flex-col items-center justify-center px-6 text-center select-none">
        {/* Centered Animated App Logo */}
        <div className="animate-splash-logo mb-5">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden shadow-[0_12px_32px_rgba(0,140,82,0.18)] border border-[#E1EAE5] bg-[#17231D] mx-auto">
            <img
              src="/work-finder-logo.png"
              alt="Work Finder"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Animated Brand Name */}
        <h1 className="animate-splash-name text-3xl sm:text-4xl font-black text-[#17231D] tracking-tight">
          Work <span className="text-[#008C52]">Finder</span>
        </h1>

        {/* Subtle Tagline */}
        <p className="animate-splash-tagline text-xs sm:text-sm font-medium text-[#718078] mt-2 tracking-wide">
          Find Fast. Hire Local.
        </p>
      </div>
    </ResponsiveContainer>
  );
};
