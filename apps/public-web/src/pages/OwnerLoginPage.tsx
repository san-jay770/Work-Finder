import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Sparkles, CheckCircle2, Send, Edit2 } from 'lucide-react';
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
  const [phoneError, setPhoneError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState('');

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      showToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    setPhoneError('');
    setOtpError('');
    setSendingOtp(true);

    setTimeout(() => {
      setSendingOtp(false);
      setOtpSent(true);
      showToast('OTP sent! Use demo code: 1234');
    }, 650);
  };

  const handleChangeNumber = () => {
    if (verifyingOtp || otpVerified) return;
    setOtpSent(false);
    setOtpError('');
  };

  const handleVerifyOTP = (code: string) => {
    if (phone.length < 10) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setOtpError('');
    setVerifyingOtp(true);

    setTimeout(() => {
      if (code === '1234') {
        setVerifyingOtp(false);
        setOtpVerified(true);
        const bizName = savedBusinessProfile?.businessName || 'GreenBite Restaurant & Cafe';
        loginAsOwner(phone, bizName);
        showToast('Employer Login successful! Welcome Arun 🎉');

        setTimeout(() => {
          if (savedBusinessProfile?.registrationStatus === 'COMPLETED') {
            navigate('/home/owner');
          } else {
            navigate('/owner/register/personal');
          }
        }, 700);
      } else {
        setVerifyingOtp(false);
        setOtpError('Invalid OTP. Please enter 1234 for demo.');
        showToast('Invalid OTP. Please enter 1234 for demo.');
      }
    }, 550);
  };

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col justify-between bg-white p-4 sm:p-8 md:p-10 w-full">
        <div className="w-full max-w-md mx-auto flex-1 flex flex-col">
          {/* Top Back & Header */}
          <div className="flex items-center justify-between pb-5 border-b border-[#F1FAF5]">
            <button
              type="button"
              onClick={() => navigate('/select-role')}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition shrink-0"
              title="Back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <AppLogo size="sm" showTagline={false} />
            <div className="w-10 shrink-0" />
          </div>

          <div className="space-y-5 mt-6 my-auto py-2">
            <div className="text-center space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full inline-block">
                Employer & Business Portal
              </span>
              <h1 className="text-2xl sm:text-[26px] font-black text-[#17231D] tracking-tight">
                Hire Talent for Your Business
              </h1>
              <p className="text-xs sm:text-sm text-[#718078] max-w-sm mx-auto leading-relaxed">
                Post vacancies in 60s and connect directly with verified local candidates.
              </p>
            </div>

            {/* Mobile Number Card */}
            <form
              onSubmit={handleSendOTP}
              className="p-4 sm:p-5 rounded-3xl bg-[#F8FBF9] border border-[#E1EAE5] shadow-[0_4px_20px_rgba(20,50,35,0.04)] space-y-4"
            >
              <PhoneInput
                value={phone}
                onChange={(val) => {
                  setPhone(val);
                  if (phoneError) setPhoneError('');
                }}
                error={phoneError}
                label="Business Mobile Number"
                disabled={otpSent || sendingOtp}
              />

              <div className="p-2.5 rounded-xl bg-white border border-[#13A66A]/20 flex items-center gap-2 text-xs text-[#006B40]">
                <Sparkles className="w-4 h-4 text-[#008C52] shrink-0" />
                <span>
                  Demo mode active: Tap Send OTP and use code <strong>1234</strong>
                </span>
              </div>

              {!otpSent ? (
                <div className="space-y-2">
                  <PrimaryButton
                    type="submit"
                    fullWidth
                    isLoading={sendingOtp}
                    withArrow={!sendingOtp}
                    className="!h-12 !rounded-2xl"
                  >
                    {sendingOtp ? 'Sending OTP...' : 'Send OTP'}
                  </PrimaryButton>

                  {sendingOtp && (
                    <div className="space-y-1.5 pt-1 animate-fadeIn">
                      <div className="h-1.5 w-full rounded-full bg-[#E1EAE5] overflow-hidden relative">
                        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#008C52] via-[#13A66A] to-[#008C52] animate-otp-sweep" />
                      </div>
                      <p className="text-[11px] font-semibold text-[#006B40] flex items-center justify-center gap-1.5">
                        <Send className="w-3 h-3 text-[#008C52] animate-pulse" />
                        <span>Dispatching 4-digit OTP to +91 {phone}...</span>
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full py-2.5 px-3.5 rounded-2xl bg-[#E7F6EE] border border-[#008C52]/30 text-[#006B40] text-xs font-bold flex items-center justify-between gap-2 animate-slideDownFade">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-[#008C52] text-white flex items-center justify-center animate-popIn shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="truncate">OTP Sent to +91 {phone}</span>
                  </div>
                  {!verifyingOtp && !otpVerified && (
                    <button
                      type="button"
                      onClick={handleChangeNumber}
                      className="text-[11px] font-bold text-[#008C52] hover:underline flex items-center gap-1 shrink-0"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>
              )}
            </form>

            {/* 4-Digit OTP Box Opens Only After Send OTP Click */}
            {otpSent && (
              <div className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E1EAE5] shadow-[0_6px_24px_rgba(0,140,82,0.08)] animate-slideDownFade">
                <OTPInput
                  inline
                  length={4}
                  phoneNumber={`+91 ${phone}`}
                  onVerify={handleVerifyOTP}
                  onResend={() => showToast('New OTP sent! Use demo code: 1234')}
                  verifying={verifyingOtp}
                  verified={otpVerified}
                  errorMessage={otpError}
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="w-full max-w-md mx-auto mt-6 pt-5 border-t border-[#E1EAE5]/60 text-center">
          <p className="text-[11px] text-[#718078] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" /> Verified employer protection guaranteed.
          </p>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
