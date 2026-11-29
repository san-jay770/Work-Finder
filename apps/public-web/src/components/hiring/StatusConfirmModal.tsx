import React, { useState } from 'react';
import { Star, XCircle, CheckCircle, Award, AlertTriangle, X } from 'lucide-react';
import { ApplicationStatus } from '../../types/jobs';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

interface StatusConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason?: string) => void;
  actionType: 'SHORTLIST' | 'REJECT' | 'SELECT' | 'HIRE';
  candidateName: string;
  jobTitle: string;
}

export const StatusConfirmModal: React.FC<StatusConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  actionType,
  candidateName,
  jobTitle,
}) => {
  const [rejectReason, setRejectReason] = useState<string>('Skills or experience mismatch for this specific shift');
  const [customReason, setCustomReason] = useState<string>('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (actionType === 'REJECT') {
      const finalReason = rejectReason === 'Other' ? customReason : rejectReason;
      onConfirm(finalReason);
    } else {
      onConfirm();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-[#E1EAE5] flex items-center justify-between bg-[#F7FAF8]">
          <div className="flex items-center gap-2.5">
            {actionType === 'SHORTLIST' && (
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Star className="w-5 h-5 fill-amber-500 text-amber-600" />
              </div>
            )}
            {actionType === 'REJECT' && (
              <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                <XCircle className="w-5 h-5" />
              </div>
            )}
            {actionType === 'SELECT' && (
              <div className="w-9 h-9 rounded-xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                <CheckCircle className="w-5 h-5" />
              </div>
            )}
            {actionType === 'HIRE' && (
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
            )}
            <div>
              <h3 className="text-base font-bold text-[#17231D]">
                {actionType === 'SHORTLIST' && 'Shortlist this candidate?'}
                {actionType === 'REJECT' && 'Reject this application?'}
                {actionType === 'SELECT' && 'Select Candidate?'}
                {actionType === 'HIRE' && 'Confirm Final Hire?'}
              </h3>
              <p className="text-xs text-[#718078]">{candidateName} • {jobTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {actionType === 'SHORTLIST' && (
            <p className="text-xs text-[#718078] leading-relaxed">
              This candidate will move to your shortlisted list. They will receive a notification that their profile matches your job opening, and you can schedule an interview or initiate in-app chat.
            </p>
          )}

          {actionType === 'REJECT' && (
            <div className="space-y-3">
              <p className="text-xs text-[#718078] leading-relaxed">
                Please select an internal reason for this rejection. Worker will receive a polite, professional notification that the application round has concluded.
              </p>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Internal Reason
                </label>
                <div className="space-y-2">
                  {[
                    'Skills or experience mismatch for this specific shift',
                    'Position has already been filled by earlier walk-in',
                    'Work timing or location distance mismatch',
                    'Other',
                  ].map((r) => (
                    <label
                      key={r}
                      className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E1EAE5] hover:bg-[#F7FAF8] cursor-pointer text-xs"
                    >
                      <input
                        type="radio"
                        name="rejectReason"
                        checked={rejectReason === r}
                        onChange={() => setRejectReason(r)}
                        className="accent-[#008C52]"
                      />
                      <span className="font-medium text-[#17231D]">{r}</span>
                    </label>
                  ))}
                </div>
              </div>

              {rejectReason === 'Other' && (
                <div>
                  <textarea
                    rows={2}
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    placeholder="Enter internal reason..."
                    className="w-full p-2.5 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {actionType === 'SELECT' && (
            <p className="text-xs text-[#718078] leading-relaxed">
              Mark {candidateName} as officially selected for {jobTitle}. The candidate will receive a selection celebration notification with direct chat access for onboarding.
            </p>
          )}

          {actionType === 'HIRE' && (
            <p className="text-xs text-[#718078] leading-relaxed">
              Confirm that {candidateName} has formally joined your team. This marks the candidate as Hired and updates your business hiring statistics.
            </p>
          )}

          {/* Action buttons */}
          <div className="flex gap-2.5 pt-2">
            <SecondaryButton fullWidth onClick={onClose}>
              Cancel
            </SecondaryButton>
            {actionType === 'REJECT' ? (
              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 h-12 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition shadow-sm"
              >
                Confirm Rejection
              </button>
            ) : (
              <PrimaryButton fullWidth onClick={handleConfirm}>
                {actionType === 'SHORTLIST' && 'Confirm Shortlist'}
                {actionType === 'SELECT' && 'Confirm Selection'}
                {actionType === 'HIRE' && 'Confirm Hired'}
              </PrimaryButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
