import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2, AlertTriangle, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { PhoneInput } from '../../components/common/PhoneInput';
import { AppLogo } from '../../components/common/AppLogo';

export const AccountDeletionPage: React.FC = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [accountType, setAccountType] = useState<'WORKER' | 'OWNER'>('WORKER');
  const [reason, setReason] = useState('Found a job through Work Finder');
  const [step, setStep] = useState<'request' | 'confirm' | 'submitted'>('request');
  const [ticketId, setTicketId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setTicketId(`DEL-${Date.now().toString(36).toUpperCase()}`);
      setStep('submitted');
    }, 800);
  };

  return (
    <ResponsiveContainer maxWidth="max-w-3xl">
      <div className="py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-10">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <AppLogo size="sm" showTagline={false} />
            <div className="w-10" />
          </div>

          <div className="mt-8 space-y-6 text-[#17231D]">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626] bg-[#FEE2E2] px-3 py-1 rounded-full inline-block">
                Google Play Policy &amp; DPDP Compliant
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Work Finder Account Deletion Portal
              </h1>
              <p className="text-xs sm:text-sm text-[#718078] max-w-lg mx-auto">
                Request permanent deletion of your Work Finder account and personal data. This portal is publicly accessible without requiring app login.
              </p>
            </div>

            {step === 'request' && (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto mt-6">
                {/* Deletion Warning Banner */}
                <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#92400E] leading-relaxed space-y-1">
                    <p className="font-bold">What happens when your account is deleted?</p>
                    <p>• Your personal profile, resume, education, and career details are permanently deleted.</p>
                    <p>• All active job applications, interview history, and chat messages are expunged.</p>
                    <p>• In accordance with Indian tax regulations, business invoice records are archived for legal compliance.</p>
                  </div>
                </div>

                {/* Account Type Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#17231D]">Account Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAccountType('WORKER')}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${
                        accountType === 'WORKER'
                          ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                          : 'border-[#E1EAE5] bg-white text-[#718078]'
                      }`}
                    >
                      Worker / Job Seeker
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType('OWNER')}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${
                        accountType === 'OWNER'
                          ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                          : 'border-[#E1EAE5] bg-white text-[#718078]'
                      }`}
                    >
                      Employer / Owner
                    </button>
                  </div>
                </div>

                {/* Registered Phone */}
                <PhoneInput
                  value={phoneNumber}
                  onChange={(val) => setPhoneNumber(val)}
                  label="Registered Mobile Number"
                />

                {/* Reason Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#17231D]">Reason for Leaving (Optional)</label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full h-12 px-3 rounded-xl border border-[#E1EAE5] bg-white text-xs text-[#17231D] focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52] outline-none"
                  >
                    <option value="Found a job through JobNest">Found a job through JobNest 🎉</option>
                    <option value="No longer looking for jobs in this area">No longer looking for jobs in this area</option>
                    <option value="Privacy concerns">Privacy concerns</option>
                    <option value="Switching phone number">Switching phone number</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={phoneNumber.length < 10 || isLoading}
                    className="w-full h-12 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    {isLoading ? 'Submitting Request...' : 'Submit Permanent Deletion Request'}
                  </button>
                </div>
              </form>
            )}

            {step === 'submitted' && (
              <div className="text-center py-8 space-y-4 max-w-md mx-auto">
                <div className="w-16 h-16 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#17231D]">
                  Deletion Request Confirmed
                </h3>
                <p className="text-xs text-[#718078] leading-relaxed">
                  Your request has been registered under Tracking ID <strong className="text-[#17231D] font-mono">{ticketId}</strong>.
                  A verification confirmation SMS has been dispatched to <strong>+91 {phoneNumber}</strong>.
                </p>
                <div className="p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-left text-xs text-[#4A5550] space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#17231D]">
                    <Clock className="w-4 h-4 text-[#008C52]" />
                    <span>Timeline & Next Steps</span>
                  </div>
                  <p>• <strong>Immediate:</strong> Your profile is unlisted from active discovery searches.</p>
                  <p>• <strong>Within 48 hours:</strong> Resumes and uploaded documents are permanently expunged from private object storage.</p>
                  <p>• <strong>30-Day Window:</strong> Complete data purging concludes in compliance with Indian DPDP frameworks.</p>
                </div>
                <div className="pt-4">
                  <PrimaryButton fullWidth onClick={() => navigate('/splash')}>
                    Return to JobNest Home
                  </PrimaryButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
