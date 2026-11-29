import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Rocket, Sparkles, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { useAuth } from '../context/AuthContext';

export const ProfileSetupLoadingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [progress, setProgress] = useState(15);

  const targetType = searchParams.get('type') || (user?.jobTypePreference === 'FULL_TIME' ? 'full-time' : 'part-time');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
    }, 450);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        if (targetType === 'full-time') {
          navigate('/home/worker/full-time');
        } else {
          navigate('/home/worker/part-time');
        }
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, navigate, targetType]);

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 bg-white text-center">
          <div className="pt-8" />

          {/* Central Rocket Setup Graphic matching Reference Screen 6 */}
          <div className="my-auto flex flex-col items-center">
            <div className="relative w-48 h-48 rounded-full bg-[#E7F6EE]/60 flex items-center justify-center">
              {/* Pulsing rings */}
              <div className="absolute w-40 h-40 rounded-full border-2 border-[#13A66A]/30 animate-ping opacity-20" />

              {/* Rocket icon */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#008C52] to-[#13A66A] text-white flex items-center justify-center shadow-lg ring-8 ring-white transform hover:scale-105 transition">
                <Rocket className="w-12 h-12 stroke-[2.2px] -rotate-45" />
              </div>

              {/* Sparkle badge */}
              <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-sm text-[#008C52]">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
            </div>

            {/* Titles */}
            <div className="mt-8 space-y-2 max-w-xs">
              <h2 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                Setting Up Your Profile...
              </h2>
              <p className="text-xs text-[#718078] leading-relaxed">
                We're personalizing your job feed based on your details.
              </p>
            </div>

            {/* Smooth Progress Bar */}
            <div className="w-full max-w-xs mt-8">
              <div className="h-2.5 w-full bg-[#E1EAE5] rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-[#008C52] to-[#13A66A] rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[11px] text-[#718078] font-semibold mt-2 px-1">
                <span>Matching algorithms active</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>

          {/* Bottom Manual Skip */}
          <div className="pb-4">
            <button
              onClick={() => {
                if (targetType === 'full-time') {
                  navigate('/home/worker/full-time');
                } else {
                  navigate('/home/worker/part-time');
                }
              }}
              className="text-xs font-bold text-[#008C52] hover:underline"
            >
              Skip & View Opportunities →
            </button>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
