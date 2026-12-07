import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  RefreshCw,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { VerificationStatus } from '../../types';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';

interface VerificationStatusBadgeProps {
  status: VerificationStatus;
  rejectionReason?: string;
  referenceId?: string;
  onResubmit?: () => void;
  showAdminSimulator?: boolean;
}

export const VerificationStatusBadge: React.FC<VerificationStatusBadgeProps> = ({
  status,
  rejectionReason,
  referenceId = 'JN-VER-94821',
  onResubmit,
  showAdminSimulator = true,
}) => {
  const { setDemoVerificationStatus } = useOwnerRegistration();

  return (
    <div className="space-y-3">
      {/* 1. Status Banner View */}
      {status === 'VERIFIED' && (
        <div className="p-4 rounded-2xl bg-[#E7F6EE] border border-[#008C52] text-[#006B40] flex items-start gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-full bg-[#008C52] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#006B40]">
                Verified Business
              </h4>
              <span className="text-[10px] font-mono text-[#008C52] bg-white px-2 py-0.5 rounded border border-[#008C52]/20">
                {referenceId}
              </span>
            </div>
            <p className="text-xs text-[#17231D] mt-1 leading-relaxed">
              Your business has been verified. You have full access to publish vacancies and hire local talent.
            </p>
          </div>
        </div>
      )}

      {status === 'PENDING' && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 flex items-start gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Business Verification Under Review
              </h4>
              <span className="text-[10px] font-mono text-amber-800 bg-white/80 px-2 py-0.5 rounded border border-amber-200">
                Ref: {referenceId}
              </span>
            </div>
            <p className="text-xs text-amber-900 mt-1 leading-relaxed">
              Your documents are awaiting compliance review. You can create and save job drafts. Public vacancy publishing will be unlocked upon approval.
            </p>
          </div>
        </div>
      )}

      {status === 'REJECTED' && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-300 text-red-900 flex items-start gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
            <XCircle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-800">
              Verification Needs Correction
            </h4>
            <p className="text-xs text-red-900 mt-1 leading-relaxed">
              <strong>Reason:</strong> {rejectionReason || 'Uploaded trade license is blurry or expired.'}
            </p>
            {onResubmit && (
              <button
                type="button"
                onClick={onResubmit}
                className="mt-2.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Resubmit Updated Documents
              </button>
            )}
          </div>
        </div>
      )}

      {status === 'SUSPENDED' && (
        <div className="p-4 rounded-2xl bg-slate-100 border border-slate-300 text-slate-800 flex items-start gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-full bg-slate-700 text-white flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Account Suspended
            </h4>
            <p className="text-xs text-slate-700 mt-1 leading-relaxed">
              Public publishing is blocked due to compliance review. Please contact support to resolve account status.
            </p>
            <a
              href="mailto:support@jobnest.com"
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#008C52] hover:underline"
            >
              Contact Support Desk <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* 2. Interactive Prototype State Simulator */}
      {showAdminSimulator && (
        <div className="p-3 rounded-xl bg-white border border-[#E1EAE5] space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#718078]">
            <span className="font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" />
              [Prototype Tool] Simulate Verification State:
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(['PENDING', 'VERIFIED', 'REJECTED', 'SUSPENDED'] as const).map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => setDemoVerificationStatus(s)}
                className={`py-1 px-1.5 rounded-md text-[10px] font-bold transition text-center ${
                  status === s
                    ? 'bg-[#008C52] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5] hover:bg-gray-100'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
