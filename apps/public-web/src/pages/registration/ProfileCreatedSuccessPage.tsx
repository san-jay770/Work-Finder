import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Sparkles, MapPin, Briefcase, ArrowRight, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { useRegistration } from '../../context/RegistrationContext';

export const ProfileCreatedSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const { savedProfile, jobType } = useRegistration();

  const handleGoHome = () => {
    if (jobType === 'FULL_TIME') {
      navigate('/home/worker/full-time');
    } else {
      navigate('/home/worker/part-time');
    }
  };

  const name = savedProfile?.personalDetails.fullName || 'Sanjay Kumar';
  const location = savedProfile?.locationPreferences.city || 'Rasipuram';
  const role =
    jobType === 'PART_TIME'
      ? savedProfile?.partTimePreferences?.preferredRole || 'Shop Assistant'
      : savedProfile?.fullTimeProfessionalDetails?.preferredRole || 'Software Developer';

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-6 sm:p-8 bg-white text-center overflow-x-hidden">
          <div className="pt-4" />

          {/* Celebration Central Graphic */}
          <div className="my-auto flex flex-col items-center">
            <div className="relative w-36 h-36 rounded-full bg-[#E7F6EE] flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-lg ring-8 ring-[#D1EFE0]">
                <CheckCircle2 className="w-14 h-14 stroke-[2.2px]" />
              </div>
              <div className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow text-[#008C52]">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
            </div>

            <div className="mt-6 space-y-2 max-w-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full">
                Profile Created Successfully
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#17231D] tracking-tight">
                Your Profile is Ready!
              </h1>
              <p className="text-xs text-[#718078] leading-relaxed">
                We've configured your Work Finder matching engine based on your personal and availability preferences.
              </p>
            </div>

            {/* Profile Snapshot Card */}
            <div className="w-full max-w-md mt-6 p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#17231D]">{name}</span>
                <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                  {jobType === 'PART_TIME' ? 'Part-Time' : 'Full-Time'}
                </span>
              </div>

              <div className="text-xs text-[#718078] space-y-1">
                <p className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#008C52]" /> Target Role: <strong className="text-[#17231D]">{role}</strong>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#008C52]" /> Primary Location: <strong className="text-[#17231D]">{location}</strong>
                </p>
              </div>

              <div className="pt-2 border-t border-[#E1EAE5] flex items-center justify-between text-[11px] text-[#718078]">
                <span>Matching opportunities ready:</span>
                <span className="font-extrabold text-[#008C52]">100% Tailored</span>
              </div>
            </div>
          </div>

          {/* Bottom Go to Home Button */}
          <StickyBottomBar>
            <PrimaryButton fullWidth withArrow onClick={handleGoHome}>
              Go to Home Feed
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
