import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { useApp } from '../context/AppContext';
import { AppLanguage } from '../types';

interface LanguageOption {
  code: AppLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
];

export const LanguagePage: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, showToast } = useApp();

  const handleContinue = () => {
    showToast(`Language set to ${LANGUAGES.find((l) => l.code === language)?.name}`);
    // As explicitly requested: After selecting language, go to role selection (Worker or Owner)
    navigate('/select-role');
  };

  return (
    <ResponsiveContainer maxWidth="max-w-3xl">
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-8 max-w-2xl mx-auto w-full transition-all">
          {/* Top Back Button */}
          <div className="flex items-center justify-between pb-4 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate('/splash')}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-[#718078]">Step 1 of Onboarding</span>
            <div className="w-10" />
          </div>

          {/* Screen Titles */}
          <div className="text-center mt-6 mb-6 space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
              Select Language
            </h1>
            <p className="text-xs sm:text-sm text-[#718078]">
              Choose your preferred language to continue
            </p>
          </div>

          {/* Language Options List / Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-[#008C52] bg-[#E7F6EE]/30 text-[#006B40] shadow-sm ring-1 ring-[#008C52]'
                      : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/50 text-[#17231D]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" role="img" aria-label={lang.name}>
                      {lang.flag}
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-bold">{lang.nativeName}</div>
                      <div className="text-[11px] text-[#718078]">{lang.name}</div>
                    </div>
                  </div>

                  {/* Radio Indicator */}
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      isSelected
                        ? 'border-[#008C52] bg-[#008C52] text-white'
                        : 'border-[#CAD7D0] bg-white'
                    }`}
                  >
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Button */}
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
