import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Briefcase, ChevronLeft, ShieldCheck, AlertCircle, ArrowRight, Store, Building2 } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';

export const JobPostingModeSelectPage: React.FC = () => {
  const navigate = useNavigate();
  const { verification, savedBusinessProfile } = useOwnerRegistration();
  const { showToast } = useApp();

  const status = savedBusinessProfile?.verification.status || verification.status || 'PENDING';
  const isVerified = status === 'VERIFIED';

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-y-auto">
          <div>
            {/* Top Back Header */}
            <div className="pt-2 pb-4 flex items-center justify-between border-b border-[#E1EAE5]/60 mb-5">
              <button
                type="button"
                onClick={() => navigate('/home/owner')}
                className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <span className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-1 rounded-full">
                Employer Hiring Portal
              </span>
            </div>

            {/* Titles */}
            <div className="space-y-1 mb-5">
              <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                How Would You Like to Hire?
              </h1>
              <p className="text-xs text-[#718078]">
                Choose a hiring method that suits your business.
              </p>
            </div>

            {/* Verification Gate Banner */}
            {!isVerified ? (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 mb-5 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <strong>Verification Status: {status}</strong>
                  <p className="text-[11px] text-amber-800 mt-0.5">
                    You can create and save job drafts. Once your business documents are verified, your jobs will be published live to worker discovery feeds.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#006B40] mb-5 flex items-center gap-2 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#008C52]" />
                <span>Verified Business Account: Full instant public job publishing enabled.</span>
              </div>
            )}

            {/* Two Large Mode Cards */}
            <div className="space-y-4">
              {/* CARD 1: QUICK HIRE */}
              <div className="p-5 rounded-2xl border-2 border-[#E1EAE5] bg-white hover:border-[#008C52] transition hover:shadow-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold">
                      <Zap className="w-6 h-6 stroke-[2.2px]" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006B40]">
                      Takes ~60s • Hyperlocal
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#17231D]">Quick Hire</h3>
                  <p className="text-xs text-[#718078] mt-1 leading-relaxed">
                    Post a local job in a few simple steps and find workers quickly.
                  </p>

                  <div className="mt-3 pt-3 border-t border-[#E1EAE5]/60">
                    <span className="text-[11px] font-semibold text-[#17231D] block mb-1">
                      Suitable For:
                    </span>
                    <div className="flex flex-wrap gap-1.5 text-[10px] text-[#718078]">
                      {[
                        'Tea Shops',
                        'Restaurants',
                        'Supermarkets',
                        'Retail Stores',
                        'Delivery',
                        'Warehouses',
                        'Small Businesses',
                      ].map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-[#F7FAF8] rounded border border-[#E1EAE5]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  <PrimaryButton
                    fullWidth
                    withArrow
                    onClick={() => navigate('/owner/jobs/quick-hire')}
                  >
                    Start Quick Hire
                  </PrimaryButton>
                </div>
              </div>

              {/* CARD 2: ADVANCED HIRE */}
              <div className="p-5 rounded-2xl border-2 border-[#E1EAE5] bg-white hover:border-[#008C52] transition hover:shadow-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                      <Briefcase className="w-6 h-6 stroke-[2.2px]" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      Corporate & Professional
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#17231D]">Advanced Hire</h3>
                  <p className="text-xs text-[#718078] mt-1 leading-relaxed">
                    Create detailed job listings and hire qualified professionals.
                  </p>

                  <div className="mt-3 pt-3 border-t border-[#E1EAE5]/60">
                    <span className="text-[11px] font-semibold text-[#17231D] block mb-1">
                      Suitable For:
                    </span>
                    <div className="flex flex-wrap gap-1.5 text-[10px] text-[#718078]">
                      {[
                        'IT Companies',
                        'Startups',
                        'Corporate Companies',
                        'HR Teams',
                        'Recruitment Agencies',
                      ].map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-[#F7FAF8] rounded border border-[#E1EAE5]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/owner/jobs/advanced-hire')}
                    className="w-full h-12 rounded-xl bg-[#008C52] hover:bg-[#006B40] text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span>Start Advanced Hire</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom link to My Jobs */}
          <div className="pt-6 pb-2 text-center">
            <button
              onClick={() => navigate('/owner/jobs')}
              className="text-xs font-semibold text-[#008C52] hover:underline"
            >
              View existing postings in My Jobs →
            </button>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
