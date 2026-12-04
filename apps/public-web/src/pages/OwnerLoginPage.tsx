import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { AppLogo } from '../components/common/AppLogo';
import { PhoneInput } from '../components/common/PhoneInput';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { OTPInput } from '../components/auth/OTPInput';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useOwnerRegistration } from '../context/OwnerRegistrationContext';

export const OwnerLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsOwner } = useAuth();
  const { showToast } = useApp();
  const { savedBusinessProfile } = useOwnerRegistration();

  const [phone, setPhone] = useState('9876543210');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      showToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      showToast('OTP sent! Use demo code: 1234');
    }, 400);
  };

  const handleVerifyOTP = (code: string) => {
    if (phone.length < 10) {
      showToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (code === '1234') {
      const bizName = savedBusinessProfile?.businessName || 'GreenBite Restaurant & Cafe';
      loginAsOwner(phone, bizName);
      showToast('Employer Login successful! Welcome Arun 🎉');

      // If business profile already completed, go to Owner Home; otherwise go to wizard
      if (savedBusinessProfile?.registrationStatus === 'COMPLETED') {
        navigate('/home/owner');
      } else {
        navigate('/owner/register/personal');
      }
    } else {
      showToast('Invalid OTP. Please enter 1234 for demo.');
    }
  };

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col justify-between bg-white p-5 sm:p-8 md:p-10 w-full transition-all">
        <div>
          {/* Top Back & Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate('/select-role')}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
              title="Back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <AppLogo size="sm" showTagline={false} />
            <div className="w-10" />
          </div>

          <div className="space-y-5 mt-6">
            <div className="text-center space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full inline-block">
                Employer & Business Portal
              </span>
              <h1 className="text-2xl font-black text-[#17231D] tracking-tight">
                Hire Talent for Your Business
              </h1>
              <p className="text-xs sm:text-sm text-[#718078] max-w-sm mx-auto">
                Post vacancies in 60s and connect directly with verified local candidates.
              </p>
            </div>

            {/* Mobile Number + Send OTP Button Below */}
            <form onSubmit={handleSendOTP} className="space-y-3">
              <PhoneInput
                value={phone}
                onChange={(val) => setPhone(val)}
                label="Business Mobile Number"
              />

              <div className="p-2.5 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center gap-2 text-xs text-[#006B40]">
                <Sparkles className="w-4 h-4 text-[#008C52] shrink-0" />
                <span>Demo mode active: Tap Send OTP and use code <strong>1234</strong></span>
              </div>

              {!otpSent ? (
                <PrimaryButton type="submit" fullWidth isLoading={loading} withArrow>
                  Send OTP
                </PrimaryButton>
              ) : (
                <div className="w-full py-2.5 px-4 rounded-xl bg-[#E7F6EE] border border-[#008C52]/30 text-[#006B40] text-xs font-bold flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008C52]" />
                  <span>OTP Sent</span>
                </div>
              )}
            </form>

            {/* 4-Digit OTP Box Opens Only After Send OTP Click */}
            {otpSent && (
              <div className="pt-4 border-t border-[#E1EAE5] animate-fadeIn">
                <OTPInput
                  inline
                  length={4}
                  phoneNumber={`+91 ${phone}`}
                  onVerify={handleVerifyOTP}
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="mt-6 pt-5 border-t border-[#E1EAE5]/60 text-center">
          <p className="text-[11px] text-[#718078] flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" /> Verified employer protection guaranteed.
          </p>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
