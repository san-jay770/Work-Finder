import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Store, ShieldCheck, Sparkles, User } from 'lucide-react';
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
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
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
      setStep('otp');
      showToast('OTP sent! Use demo code: 123456');
    }, 600);
  };

  const handleVerifyOTP = (code: string) => {
    if (code === '123456') {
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
      showToast('Invalid OTP. Please enter 123456 for demo.');
    }
  };

  return (
    <ResponsiveContainer maxWidth="max-w-xl">
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-8 max-w-lg mx-auto w-full transition-all">
          {/* Top Back & Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#F1FAF5]">
            <button
              onClick={() => (step === 'otp' ? setStep('phone') : navigate('/select-role'))}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
              title="Back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <AppLogo size="sm" showTagline={false} />
            <div className="w-10" />
          </div>

          {step === 'phone' ? (
            <div className="space-y-6 mt-6">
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

              {/* Form */}
              <form onSubmit={handleSendOTP} className="space-y-4">
                <PhoneInput
                  value={phone}
                  onChange={(val) => setPhone(val)}
                  label="Business Mobile Number"
                />

                {/* Demo Helper Banner */}
                <div className="p-3 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center gap-2.5 text-xs text-[#006B40]">
                  <Sparkles className="w-4 h-4 text-[#008C52] shrink-0" />
                  <span>Demo mode active: Tap Send OTP and use code <strong>123456</strong></span>
                </div>

                <PrimaryButton type="submit" fullWidth isLoading={loading} withArrow>
                  Send OTP
                </PrimaryButton>
              </form>

              {/* Social Login Divider */}
              <div className="relative my-4 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#E1EAE5]" />
                </div>
                <span className="relative bg-white px-3 text-[11px] uppercase tracking-wider text-[#718078] font-bold">
                  OR
                </span>
              </div>

              {/* Google Button */}
              <button
                type="button"
                onClick={() => {
                  loginAsOwner('9876543210', 'GreenBite Cafe');
                  showToast('Logged in with Business Account!');
                  navigate('/owner/register/personal');
                }}
                className="w-full h-12 rounded-xl border border-[#E1EAE5] bg-white hover:bg-[#F7FAF8] flex items-center justify-center gap-2.5 text-xs font-bold text-[#17231D] transition shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                Continue with Google Workspace
              </button>
            </div>
          ) : (
            <div className="space-y-4 mt-6">
              <OTPInput
                phoneNumber={`+91 ${phone}`}
                onVerify={handleVerifyOTP}
                onChangeNumber={() => setStep('phone')}
              />
            </div>
          )}

          {/* Bottom Links */}
          <div className="mt-8 pt-6 border-t border-[#E1EAE5]/60 text-center space-y-2">
            <p className="text-xs text-[#718078]">
              Looking for a job instead?{' '}
              <button
                onClick={() => navigate('/login/worker')}
                className="font-bold text-[#008C52] hover:underline inline-flex items-center gap-1"
              >
                <User className="w-3.5 h-3.5" /> Login as Job Seeker
              </button>
            </p>
            <p className="text-[11px] text-[#718078] flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" /> Verified employer protection guaranteed.
            </p>
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
