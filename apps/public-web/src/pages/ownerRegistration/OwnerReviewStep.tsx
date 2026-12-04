import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Building2,
  MapPin,
  ShieldCheck,
  Edit2,
  Phone,
  Mail,
  FileText,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { OwnerStepHeader } from '../../components/registration/OwnerStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';

export const OwnerReviewStep: React.FC = () => {
  const navigate = useNavigate();
  const {
    ownerPersonalDetails,
    businessType,
    businessDetails,
    location,
    verification,
    createBusinessProfile,
  } = useOwnerRegistration();
  const { showToast } = useApp();

  const handleCreateProfile = () => {
    createBusinessProfile();
    showToast('Business profile created successfully! 🎉');
    navigate('/owner/register/success');
  };

  const branches = location.branches || [];
  const documents = verification.documents || [];

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-x-hidden">
          <div>
            {/* Step 6 Header */}
            <OwnerStepHeader
              step={6}
              title="Review Your Business Profile"
              description="Please confirm your details before creating your business account."
              backFallbackUrl="/owner/register/verification"
            />

            <div className="space-y-4">
              {/* CARD 1 – Owner Details */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Owner & Signatory</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/owner/register/personal')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="text-xs space-y-1 text-[#718078]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#17231D] text-sm">
                      {ownerPersonalDetails.fullName}
                    </span>
                    <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                      {ownerPersonalDetails.designation}
                    </span>
                  </div>
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#008C52]" /> +91 {ownerPersonalDetails.phone}{' '}
                    <span className="text-[#008C52] font-semibold">(Verified)</span>
                  </p>
                  {ownerPersonalDetails.email && (
                    <p className="flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-[#008C52]" /> {ownerPersonalDetails.email}
                    </p>
                  )}
                </div>
              </div>

              {/* CARD 2 – Business Information */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Business Information</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/owner/register/business-details')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="text-xs space-y-1.5 text-[#718078]">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[#17231D] text-sm">{businessDetails.businessName}</h4>
                    <span className="text-[10px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded">
                      {businessType}
                    </span>
                  </div>
                  <p>Category: {businessDetails.businessCategory} • Team: {businessDetails.employeeCount}</p>
                  <p className="text-[11px] italic bg-[#F7FAF8] p-2 rounded-lg">
                    "{businessDetails.businessDescription}"
                  </p>
                </div>
              </div>

              {/* CARD 3 – Business Location */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Location & Branches</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/owner/register/location')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="text-xs space-y-1 text-[#718078]">
                  <p className="font-bold text-[#17231D]">{location.fullAddress}</p>
                  <p>{location.city}, {location.district}, {location.state} • PIN: {location.pincode}</p>
                  {branches.length > 1 && (
                    <p className="text-[#008C52] font-semibold pt-1">
                      + {branches.length - 1} Additional Branch registered
                    </p>
                  )}
                </div>
              </div>

              {/* CARD 4 – Verification Documents */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Verification Status</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/owner/register/verification')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#718078]">Current Submission:</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      {verification.status || 'PENDING'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {documents.map((doc) => (
                      <div
                        key={doc.documentId}
                        className="flex items-center gap-2 text-[11px] text-[#17231D] bg-[#F7FAF8] p-2 rounded-lg"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#008C52]" />
                        <span className="font-semibold">{doc.documentType}</span>
                        <span className="text-[#718078] ml-auto">({doc.fileSize})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <PrimaryButton fullWidth onClick={handleCreateProfile}>
              Create Business Profile
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
