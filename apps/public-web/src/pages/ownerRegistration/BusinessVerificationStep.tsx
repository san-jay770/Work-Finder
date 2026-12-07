import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { OwnerStepHeader } from '../../components/registration/OwnerStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { DocumentUpload } from '../../components/registration/DocumentUpload';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';

export const BusinessVerificationStep: React.FC = () => {
  const navigate = useNavigate();
  const {
    businessType,
    verification,
    addDocument,
    removeDocument,
    submitForVerification,
  } = useOwnerRegistration();
  const { showToast } = useApp();

  const [declarationAccepted, setDeclarationAccepted] = useState(
    verification.declarationAccepted ?? true
  );
  const [error, setError] = useState('');

  const documents = verification.documents || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (documents.length === 0) {
      setError('Please attach at least one business verification document.');
      return;
    }

    if (!declarationAccepted) {
      setError('Please accept the accuracy declaration before submitting.');
      return;
    }

    submitForVerification();
    showToast('Verification submitted! Status set to PENDING.');
    navigate('/owner/register/review');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white overflow-x-hidden">
          <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col">
            {/* Step 5 Header */}
            <OwnerStepHeader
              step={5}
              title="Verify Your Business"
              description="Complete business verification to publish jobs and build trust with workers."
              backFallbackUrl="/owner/register/location"
            />

            {/* Prominent Information Notice Panel as required by prompt */}
            <div className="mb-4 p-4 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/30 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#008C52] shrink-0 mt-0.5" />
              <div className="text-xs text-[#006B40] leading-relaxed">
                <strong>Instant Dashboard Access:</strong> Your employer dashboard is available while verification is pending. You can save job drafts immediately. Public vacancy publishing will be enabled upon approval.
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4">
              {/* Document Upload Component */}
              <DocumentUpload
                documents={documents}
                businessType={businessType}
                onAddDocument={(doc) => {
                  addDocument(doc);
                  setError('');
                }}
                onRemoveDocument={(id) => removeDocument(id)}
              />

              {/* Verification Declaration Checkbox */}
              <div className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={declarationAccepted}
                    onChange={(e) => {
                      setDeclarationAccepted(e.target.checked);
                      if (e.target.checked) setError('');
                    }}
                    className="mt-0.5 rounded text-[#008C52] focus:ring-[#008C52]"
                  />
                  <span className="text-xs text-[#17231D] leading-relaxed font-medium">
                    I confirm that the information and documents submitted belong to my business and are accurate.
                  </span>
                </label>
              </div>

              {error && <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>}

              <StickyBottomBar>
                <PrimaryButton type="submit" fullWidth withArrow>
                  Submit for Verification
                </PrimaryButton>
              </StickyBottomBar>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
