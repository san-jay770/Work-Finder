import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Briefcase, Clock, Sparkles } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useAuth } from '../context/AuthContext';
import { useRegistration } from '../context/RegistrationContext';
import { WorkerJobType } from '../types';

export const WorkerJobTypePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateWorkerJobType } = useAuth();
  const { setJobType } = useRegistration();
  const [selectedType, setSelectedType] = useState<WorkerJobType>(
    user?.jobTypePreference || 'PART_TIME'
  );

  const handleContinue = () => {
    updateWorkerJobType(selectedType);
    setJobType(selectedType);
    // Navigate directly into Phase 2 Worker Registration Wizard
    navigate('/worker/register/personal');
  };

  return (
    <ResponsiveContainer maxWidth="max-w-4xl">
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-8 md:p-10 max-w-3xl mx-auto w-full transition-all">
          {/* Top Back Button */}
          <div className="flex items-center justify-between pb-6 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate('/login/worker')}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
              title="Back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-[#718078]">Job Preference</span>
            <div className="w-10" />
          </div>

          {/* Screen Titles */}
          <div className="text-center mt-6 mb-8 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black text-[#17231D] tracking-tight">
              What type of job are you looking for?
            </h1>
            <p className="text-sm text-[#718078] max-w-md mx-auto">
              Choose one option to get tailored recommendations for you
            </p>
          </div>

          {/* Two Options in Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
            {/* Option 1: Full Time */}
            <button
              type="button"
              onClick={() => setSelectedType('FULL_TIME')}
              className={`p-5 sm:p-6 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between ${
                selectedType === 'FULL_TIME'
                  ? 'border-[#008C52] bg-[#E7F6EE]/40 shadow-md ring-2 ring-[#008C52]/20'
                  : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/50 hover:bg-[#F7FAF8]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                      selectedType === 'FULL_TIME'
                        ? 'bg-[#008C52] text-white shadow-[#008C52]/20'
                        : 'bg-[#F1FAF5] text-[#008C52]'
                    }`}
                  >
                    <Briefcase className="w-7 h-7" />
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedType === 'FULL_TIME'
                        ? 'border-[#008C52] bg-[#008C52] text-white'
                        : 'border-[#CAD7D0] bg-white'
                    }`}
                  >
                    {selectedType === 'FULL_TIME' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#17231D]">Full Time Job</h3>
                <p className="text-xs text-[#718078] mt-2 leading-relaxed">
                  Long term, stable career opportunities with monthly salaries, benefits, and regular business hours.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E1EAE5]/60 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C52]">
                  <Sparkles className="w-3.5 h-3.5" /> Career Growth
                </span>
                <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                  Monthly Pay
                </span>
              </div>
            </button>

            {/* Option 2: Part Time */}
            <button
              type="button"
              onClick={() => setSelectedType('PART_TIME')}
              className={`p-5 sm:p-6 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between ${
                selectedType === 'PART_TIME'
                  ? 'border-[#008C52] bg-[#E7F6EE]/40 shadow-md ring-2 ring-[#008C52]/20'
                  : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/50 hover:bg-[#F7FAF8]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                      selectedType === 'PART_TIME'
                        ? 'bg-[#008C52] text-white shadow-[#008C52]/20'
                        : 'bg-[#F1FAF5] text-[#008C52]'
                    }`}
                  >
                    <Clock className="w-7 h-7" />
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedType === 'PART_TIME'
                        ? 'border-[#008C52] bg-[#008C52] text-white'
                        : 'border-[#CAD7D0] bg-white'
                    }`}
                  >
                    {selectedType === 'PART_TIME' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#17231D]">Part Time Job</h3>
                <p className="text-xs text-[#718078] mt-2 leading-relaxed">
                  Flexible hours, evening shifts, weekend gigs, and study-work balance for students and extra income.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E1EAE5]/60 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C52]">
                  <Sparkles className="w-3.5 h-3.5" /> Flexible Shifts
                </span>
                <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                  Hourly / Daily
                </span>
              </div>
            </button>
          </div>

          {/* Action Button */}
          <div className="max-w-md mx-auto w-full pt-2">
            <PrimaryButton fullWidth withArrow onClick={handleContinue}>
              Continue
            </PrimaryButton>
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
