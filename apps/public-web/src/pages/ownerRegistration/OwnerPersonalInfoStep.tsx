import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { OwnerStepHeader } from '../../components/registration/OwnerStepHeader';
import { PhotoUpload } from '../../components/registration/PhotoUpload';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { TextInput } from '../../components/common/TextInput';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';
import { OwnerDesignation } from '../../types';

export const OwnerPersonalInfoStep: React.FC = () => {
  const navigate = useNavigate();
  const { ownerPersonalDetails, updateOwnerPersonalDetails } = useOwnerRegistration();
  const { showToast } = useApp();

  const [fullName, setFullName] = useState(ownerPersonalDetails.fullName || 'Arunachalam K');
  const [email, setEmail] = useState(ownerPersonalDetails.email || '');
  const [photo, setPhoto] = useState(ownerPersonalDetails.profilePhoto || '');
  const [designation, setDesignation] = useState<OwnerDesignation>(
    ownerPersonalDetails.designation || 'Owner'
  );
  const [contactPreference, setContactPreference] = useState<'Phone' | 'Email' | 'Both'>(
    ownerPersonalDetails.contactPreference || 'Both'
  );

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) {
      errs.fullName = 'Full Name is required';
    } else if (fullName.trim().length < 2) {
      errs.fullName = 'Name must be at least 2 characters';
    }

    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errs.email = 'Please enter a valid email address';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    updateOwnerPersonalDetails({
      fullName: fullName.trim(),
      email: email.trim(),
      profilePhoto: photo || undefined,
      designation,
      contactPreference,
    });

    showToast('Personal details saved! Step 1 complete.');
    navigate('/owner/register/business-type');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white overflow-x-hidden">
          <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col">
            {/* Step 1 Header */}
            <OwnerStepHeader
              step={1}
              title="Let's Set Up Your Business Account"
              description="Tell us a little about yourself to get started."
              backFallbackUrl="/login/owner"
            />

            <form onSubmit={handleContinue} className="flex-1 flex flex-col gap-4">
              {/* Profile Photo */}
              <PhotoUpload
                photoUrl={photo}
                onChange={(url) => setPhoto(url)}
                onRemove={() => setPhoto('')}
              />

              {/* Owner Full Name */}
              <TextInput
                label="Owner / Representative Full Name *"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors({ ...errors, fullName: '' });
                }}
                error={errors.fullName}
                required
              />

              {/* Verified Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Mobile Number (Verified)
                </label>
                <div className="h-12 px-3.5 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#008C52]" />
                    <span className="text-xs font-bold text-[#17231D]">
                      +91 {ownerPersonalDetails.phone || '9876543210'}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full border border-[#13A66A]/20">
                    <ShieldCheck className="w-3 h-3 text-[#008C52]" />
                    Verified
                  </span>
                </div>
              </div>

              {/* Email Address * (Compulsory) */}
              <TextInput
                label="Official Email Address *"
                type="email"
                placeholder="e.g. arun.owner@greenbite.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                error={errors.email}
                required
              />

              {/* Designation */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Your Role / Designation in Business *
                </label>
                <select
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value as any)}
                  className="w-full h-12 px-3.5 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none focus:bg-white focus:border-[#008C52]"
                >
                  <option value="Owner">Owner / Proprietor</option>
                  <option value="Founder">Founder / Co-Founder</option>
                  <option value="Managing Director">Managing Director / Partner</option>
                  <option value="HR Manager">HR Manager / Recruiter</option>
                  <option value="Recruitment Manager">Recruitment Manager</option>
                  <option value="Authorized Representative">Authorized Store Representative</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Contact Preference */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Candidate Contact Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Phone', 'Email', 'Both'] as const).map((pref) => {
                    const isSelected = contactPreference === pref;
                    return (
                      <button
                        type="button"
                        key={pref}
                        onClick={() => setContactPreference(pref)}
                        className={`h-10 rounded-xl text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-[#008C52] text-white shadow-xs'
                            : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5] hover:bg-gray-100'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              <StickyBottomBar>
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Business Type
                </PrimaryButton>
              </StickyBottomBar>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
