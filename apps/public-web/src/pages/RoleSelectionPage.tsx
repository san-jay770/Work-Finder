import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Store, ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { AppLogo } from '../components/common/AppLogo';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

export const RoleSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const { switchRole } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('worker');

  const handleContinue = () => {
    switchRole(selectedRole);
    if (selectedRole === 'worker') {
      navigate('/login/worker');
    } else {
      navigate('/login/owner');
    }
  };

  return (
    <ResponsiveContainer maxWidth="max-w-4xl">
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-8 md:p-10 max-w-3xl mx-auto w-full transition-all">
          {/* Top Bar Navigation */}
          <div className="flex items-center justify-between pb-6 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate('/language')}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
              title="Back to Language Selection"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <AppLogo size="sm" showTagline={false} />
            <div className="w-10" /> {/* Spacer */}
          </div>

          {/* Screen Title & Subtitle */}
          <div className="text-center mt-6 mb-8 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full inline-block">
              Choose Account Type
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#17231D] tracking-tight">
              How will you use Work Finder?
            </h1>
            <p className="text-sm text-[#718078] max-w-md mx-auto">
              Select your role to get a tailored marketplace experience
            </p>
          </div>

          {/* 2-Column Responsive Role Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
            {/* Worker Option */}
            <button
              type="button"
              onClick={() => setSelectedRole('worker')}
              className={`p-5 sm:p-6 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between ${
                selectedRole === 'worker'
                  ? 'border-[#008C52] bg-[#E7F6EE]/40 shadow-md ring-2 ring-[#008C52]/20'
                  : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/50 hover:bg-[#F7FAF8]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                      selectedRole === 'worker'
                        ? 'bg-[#008C52] text-white shadow-[#008C52]/20'
                        : 'bg-[#F1FAF5] text-[#008C52]'
                    }`}
                  >
                    <User className="w-7 h-7" />
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedRole === 'worker'
                        ? 'border-[#008C52] bg-[#008C52] text-white'
                        : 'border-[#CAD7D0] bg-white'
                    }`}
                  >
                    {selectedRole === 'worker' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#17231D]">
                  I'm Looking for a Job
                </h3>
                <p className="text-xs text-[#718078] mt-2 leading-relaxed">
                  College students, freshers, part-time evening workers, or experienced professionals.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E1EAE5]/60 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C52]">
                  <Sparkles className="w-3.5 h-3.5" /> Part-Time & Full-Time
                </span>
                <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                  100% Free
                </span>
              </div>
            </button>

            {/* Owner Option */}
            <button
              type="button"
              onClick={() => setSelectedRole('owner')}
              className={`p-5 sm:p-6 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between ${
                selectedRole === 'owner'
                  ? 'border-[#008C52] bg-[#E7F6EE]/40 shadow-md ring-2 ring-[#008C52]/20'
                  : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/50 hover:bg-[#F7FAF8]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                      selectedRole === 'owner'
                        ? 'bg-[#008C52] text-white shadow-[#008C52]/20'
                        : 'bg-[#F1FAF5] text-[#008C52]'
                    }`}
                  >
                    <Store className="w-7 h-7" />
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedRole === 'owner'
                        ? 'border-[#008C52] bg-[#008C52] text-white'
                        : 'border-[#CAD7D0] bg-white'
                    }`}
                  >
                    {selectedRole === 'owner' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#17231D]">
                  I'm an Employer / Owner
                </h3>
                <p className="text-xs text-[#718078] mt-2 leading-relaxed">
                  Tea shops, supermarkets, bakeries, delivery businesses, startups, and corporate HRs.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E1EAE5]/60 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C52]">
                  <Store className="w-3.5 h-3.5" /> Post in 60s
                </span>
                <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                  Hire Faster
                </span>
              </div>
            </button>
          </div>

          {/* Action CTA & Admin Link */}
          <div className="max-w-md mx-auto w-full space-y-4 pt-2">
            <PrimaryButton fullWidth withArrow onClick={handleContinue}>
              Continue as {selectedRole === 'worker' ? 'Worker' : 'Employer / Owner'}
            </PrimaryButton>

            <div className="text-center pt-2">
              <button
                onClick={() => navigate('/admin')}
                className="text-xs font-semibold text-[#718078] hover:text-[#008C52] transition flex items-center justify-center gap-1.5 mx-auto"
              >
                <ShieldCheck className="w-4 h-4 text-[#008C52]" />
                Go to Platform Admin Dashboard →
              </button>
            </div>

            {/* Legal Links for Play Store & DPDP Compliance */}
            <div className="flex items-center justify-center gap-3 pt-4 border-t border-[#F1FAF5] text-[11px] text-[#718078]">
              <button onClick={() => navigate('/privacy-policy')} className="hover:text-[#008C52] hover:underline">
                Privacy Policy
              </button>
              <span>•</span>
              <button onClick={() => navigate('/terms')} className="hover:text-[#008C52] hover:underline">
                Terms of Service
              </button>
              <span>•</span>
              <button onClick={() => navigate('/delete-account')} className="hover:text-[#D9383A] hover:underline">
                Account Deletion
              </button>
            </div>
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};

