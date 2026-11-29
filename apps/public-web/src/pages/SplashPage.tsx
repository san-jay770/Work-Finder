import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { AppLogo } from '../components/common/AppLogo';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Briefcase, GraduationCap, Sparkles, Building, Store } from 'lucide-react';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <ResponsiveContainer maxWidth="max-w-xl">
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-10 max-w-lg mx-auto w-full text-center transition-all">
          {/* Top Logo */}
          <div className="flex flex-col items-center">
            <AppLogo size="lg" />
          </div>

          {/* Central Hero Illustration */}
          <div className="my-6 py-4 flex flex-col items-center relative">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#E7F6EE]/60 flex items-center justify-center">
              {/* Decorative floating badges */}
              <div className="absolute top-4 left-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-md animate-bounce">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="absolute top-6 right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#13A66A] text-white flex items-center justify-center shadow-md">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="absolute bottom-6 left-6 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#006B40] text-white flex items-center justify-center shadow-md">
                <Store className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="absolute bottom-8 right-6 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-md">
                <Building className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>

              {/* Center Character Vector Graphic */}
              <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-[#D1EFE0] to-[#E7F6EE] flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
                {/* Modern Avatar / Seeker Silhouette */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#008C52] text-white flex items-center justify-center font-black text-2xl sm:text-3xl shadow-lg ring-4 ring-white">
                  WF
                </div>
                <div className="mt-2 text-[11px] sm:text-xs font-bold text-[#006B40] bg-white px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#008C52]" />
                  Verified Opportunities
                </div>
              </div>
            </div>

            {/* Headline and Tagline */}
            <div className="mt-6 space-y-2 max-w-sm">
              <h2 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight leading-snug">
                Find the right job,
                <br />
                <span className="text-[#008C52]">for your next chapter.</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#718078] leading-relaxed">
                Connect with local shops, emerging startups & corporate enterprises.
              </p>
            </div>

            {/* Pagination Dots (3 Dots - First Active) */}
            <div className="flex items-center gap-2 mt-6">
              <span className="w-6 h-2 rounded-full bg-[#008C52] transition-all" />
              <span className="w-2 h-2 rounded-full bg-[#CAD7D0]" />
              <span className="w-2 h-2 rounded-full bg-[#CAD7D0]" />
            </div>
          </div>

          {/* Bottom CTA Button */}
          <div className="w-full pt-2">
            <PrimaryButton
              fullWidth
              withArrow
              onClick={() => navigate('/language')}
            >
              Get Started
            </PrimaryButton>
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
