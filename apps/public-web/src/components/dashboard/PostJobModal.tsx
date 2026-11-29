import React, { useState } from 'react';
import { PlusCircle, Sparkles, Store, Building2, Check, Clock, ShieldCheck, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { Modal } from '../common/Modal';
import { PrimaryButton } from '../common/PrimaryButton';
import { TextInput } from '../common/TextInput';

export const PostJobModal: React.FC = () => {
  const { isPostJobModalOpen, setIsPostJobModalOpen, showToast } = useApp();
  const { verification, businessDetails } = useOwnerRegistration();
  const [mode, setMode] = useState<'quick' | 'advanced'>('quick');

  const status = verification.status || 'PENDING';
  const isVerified = status === 'VERIFIED';
  const isSuspended = status === 'SUSPENDED';
  const isRejected = status === 'REJECTED';

  // Form states
  const [jobTitle, setJobTitle] = useState('Evening Tea Stall Assistant');
  const [businessName, setBusinessName] = useState(businessDetails.businessName || 'GreenBite Restaurant');
  const [dailyWage, setDailyWage] = useState('₹400');
  const [timing, setTiming] = useState('5:00 PM – 10:00 PM');
  const [vacancies, setVacancies] = useState('2');
  const [city, setCity] = useState('Rasipuram');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isSuspended || isRejected) {
      showToast('Cannot publish while account is suspended or rejected.');
      return;
    }

    if (!isVerified) {
      showToast(`Job "${jobTitle}" saved as Draft! (Verification Pending) 📝`);
    } else {
      showToast(`Vacancy "${jobTitle}" published instantly to candidate feeds! 🚀`);
    }
    setIsPostJobModalOpen(false);
  };

  return (
    <Modal
      isOpen={isPostJobModalOpen}
      onClose={() => setIsPostJobModalOpen(false)}
      title="Post a New Vacancy"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Verification Status Warning / Draft notice */}
        {!isVerified && (
          <div
            className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
              status === 'PENDING'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Verification Status: {status}</strong>
              <p className="text-[11px] mt-0.5">
                {status === 'PENDING'
                  ? 'Your business verification is under review. This job will be saved as a Draft. Public vacancy publishing will be activated upon approval.'
                  : 'Public job publishing is disabled until business documents are resubmitted and verified.'}
              </p>
            </div>
          </div>
        )}

        {/* Mode Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#F7FAF8] rounded-xl border border-[#E1EAE5]">
          <button
            type="button"
            onClick={() => setMode('quick')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mode === 'quick'
                ? 'bg-[#008C52] text-white shadow-sm'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            Mode A: Quick Hire (60s)
          </button>
          <button
            type="button"
            onClick={() => setMode('advanced')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mode === 'advanced'
                ? 'bg-[#008C52] text-white shadow-sm'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Mode B: Corporate Hire
          </button>
        </div>

        {mode === 'quick' ? (
          <div className="space-y-3">
            <TextInput
              label="Job Role / Title *"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Tea Master Helper, Cashier, Billing"
              required
            />

            <TextInput
              label="Business / Shop Name *"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. GreenBite Restaurant & Cafe"
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <TextInput
                label="Daily Wage / Payout *"
                value={dailyWage}
                onChange={(e) => setDailyWage(e.target.value)}
                placeholder="e.g. ₹400 / day"
                required
              />
              <TextInput
                label="Vacancies *"
                type="number"
                value={vacancies}
                onChange={(e) => setVacancies(e.target.value)}
                placeholder="e.g. 2"
                required
              />
            </div>

            <TextInput
              label="Working Shift Timing *"
              value={timing}
              onChange={(e) => setTiming(e.target.value)}
              placeholder="e.g. 5:00 PM – 10:00 PM (Evening)"
              required
            />

            <TextInput
              label="Location / Town *"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Rasipuram, Namakkal"
              required
            />
          </div>
        ) : (
          <div className="space-y-3">
            <TextInput
              label="Corporate Position Title *"
              placeholder="e.g. Senior Frontend Engineer, Store Manager"
              required
            />
            <TextInput
              label="Company Name *"
              placeholder="e.g. TechNova Solutions"
              required
            />
            <div className="grid grid-cols-2 gap-3">
              <TextInput
                label="Annual CTC / Salary"
                placeholder="e.g. ₹4.5 - ₹7 LPA"
                required
              />
              <TextInput
                label="Experience Level"
                placeholder="e.g. 1-3 Years"
                required
              />
            </div>
            <TextInput
              label="Required Skills (Comma separated)"
              placeholder="React, TypeScript, Customer Service"
            />
          </div>
        )}

        {/* Compliance check */}
        <div className="p-2.5 rounded-lg bg-gray-50 border border-[#E1EAE5] flex items-center gap-2 text-[11px] text-[#718078]">
          <ShieldCheck className="w-4 h-4 text-[#008C52] shrink-0" />
          <span>Postings comply with fair wage policies and minor work safety regulations.</span>
        </div>

        <PrimaryButton type="submit" fullWidth disabled={isSuspended || isRejected}>
          {isVerified ? 'Publish Vacancy Instantly' : 'Save as Job Draft'}
        </PrimaryButton>
      </form>
    </Modal>
  );
};
