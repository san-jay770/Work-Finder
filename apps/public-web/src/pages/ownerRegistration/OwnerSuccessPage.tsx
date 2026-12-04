import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Building2, ShieldCheck, Sparkles, Store } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';

export const OwnerSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const { savedBusinessProfile, businessDetails } = useOwnerRegistration();

  const bizName = savedBusinessProfile?.businessName || businessDetails.businessName || 'GreenBite Restaurant';
  const bizType = savedBusinessProfile?.businessType || 'Restaurant / Hotel';
  const city = savedBusinessProfile?.location.city || 'Rasipuram';
  const status = savedBusinessProfile?.verification.status || 'PENDING';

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
                <Building2 className="w-12 h-12 stroke-[2.2px]" />
              </div>
              <div className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow text-[#008C52]">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
            </div>

            <div className="mt-6 space-y-2 max-w-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full">
                Business Registration Complete
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#17231D] tracking-tight">
                Your Business Profile is Created!
              </h1>
              <p className="text-xs text-[#718078] leading-relaxed">
                Welcome to Work Finder. Start managing your business and prepare your job openings.
              </p>
            </div>

            {/* Profile Snapshot Card */}
            <div className="w-full max-w-md mt-6 p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#17231D]">{bizName}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  {status}
                </span>
              </div>

              <div className="text-xs text-[#718078] space-y-1">
                <p>Type: <strong className="text-[#17231D]">{bizType}</strong></p>
                <p>Primary Location: <strong className="text-[#17231D]">{city}</strong></p>
              </div>

              <div className="pt-2 border-t border-[#E1EAE5] text-[11px] text-amber-800 leading-tight">
                Your business verification is pending. You can create job drafts while we review your details.
              </div>
            </div>
          </div>

          {/* Bottom Button */}
          <StickyBottomBar>
            <PrimaryButton fullWidth withArrow onClick={() => navigate('/home/owner')}>
              Go to Owner Dashboard
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
