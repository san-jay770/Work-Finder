import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Calendar, Mail, User, Phone, AlertCircle, Edit2 } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PhotoUpload } from '../../components/registration/PhotoUpload';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { Modal } from '../../components/common/Modal';
import { OTPInput } from '../../components/auth/OTPInput';
import { PhoneInput } from '../../components/common/PhoneInput';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

export const PersonalInfoStep: React.FC = () => {
  const navigate = useNavigate();
  const { personalDetails, updatePersonalDetails, isMinor } = useRegistration();
  const { showToast } = useApp();

  // Local Form State
  const [fullName, setFullName] = useState(personalDetails.fullName || '');
  const [email, setEmail] = useState(personalDetails.email || '');
  const [dob, setDob] = useState(personalDetails.dateOfBirth || '2004-06-15');
  const [photo, setPhoto] = useState(personalDetails.profilePhoto || '');
  const [gender, setGender] = useState(personalDetails.gender || 'Male');

  // Change phone modal state
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [newPhone, setNewPhone] = useState('');
  const [phoneStep, setPhoneStep] = useState<'input' | 'otp'>('input');

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (!fullName.trim()) {
      errs.fullName = 'Full Name is required';
    } else if (fullName.trim().length < 2) {
      errs.fullName = 'Please enter at least 2 characters';
    }

    if (email && email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errs.email = 'Please enter a valid email address';
      }
    }

    if (!dob) {
      errs.dob = 'Date of birth is required';
    } else {
      const birthDate = new Date(dob);
      const today = new Date();
      if (birthDate > today) {
        errs.dob = 'Date of birth cannot be in the future';
      } else {
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 14) {
          errs.dob = 'Minimum age requirement for work eligibility is 14 years';
        }
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    updatePersonalDetails({
      fullName: fullName.trim(),
      email: email.trim() || undefined,
      dateOfBirth: dob,
      profilePhoto: photo || undefined,
      gender: gender as any,
    });

    showToast('Personal details saved! Step 1 complete.');
    navigate('/worker/register/education');
  };

  const handleVerifyNewPhone = (code: string) => {
    if (code === '123456') {
      updatePersonalDetails({ phone: newPhone });
      setIsPhoneModalOpen(false);
      setPhoneStep('input');
      showToast('Phone number updated and verified! ✅');
    } else {
      showToast('Invalid OTP. Use demo code 123456.');
    }
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-y-auto">
          <div>
            {/* Step 1 Header */}
            <RegistrationStepHeader
              step={1}
              title="Let's Get to Know You"
              description="Enter your personal details to create your JobNest profile."
              backFallbackUrl="/worker/select-job-type"
            />

            <form onSubmit={handleContinue} className="space-y-4">
              {/* Profile Photo Upload */}
              <PhotoUpload
                photoUrl={photo}
                onChange={(url) => {
                  setPhoto(url);
                  updatePersonalDetails({ profilePhoto: url });
                }}
                onRemove={() => {
                  setPhoto('');
                  updatePersonalDetails({ profilePhoto: undefined });
                }}
              />

              {/* Full Name */}
              <TextInput
                label="Full Name *"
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
                      +91 {personalDetails.phone || '9876543210'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full border border-[#13A66A]/20">
                      <ShieldCheck className="w-3 h-3 text-[#008C52]" />
                      Verified
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setNewPhone('');
                      setPhoneStep('input');
                      setIsPhoneModalOpen(true);
                    }}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" />
                    Change
                  </button>
                </div>
              </div>

              {/* Email Address */}
              <TextInput
                label="Email Address (Optional)"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                error={errors.email}
              />

              {/* Date of Birth with Minor Safeguard Indicator */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Date of Birth *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => {
                      setDob(e.target.value);
                      if (errors.dob) setErrors({ ...errors, dob: '' });
                    }}
                    max={new Date().toISOString().split('T')[0]}
                    className={`w-full h-12 px-3.5 text-xs font-medium rounded-xl border bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white ${
                      errors.dob
                        ? 'border-[#DC4C4C]'
                        : 'border-[#E1EAE5] focus:border-[#008C52]'
                    }`}
                  />
                </div>
                {errors.dob && (
                  <p className="text-[11px] text-[#DC4C4C] mt-1 font-medium">{errors.dob}</p>
                )}

                {/* Under 18 Minor Notice */}
                {isMinor && (
                  <div className="mt-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-800">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] leading-relaxed">
                      <strong>Age Protection Notice:</strong> You are under 18 years old. In compliance with safety regulations, night shifts (after 10 PM) and hazardous work are automatically restricted.
                    </p>
                  </div>
                )}
              </div>

              {/* Gender (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Gender (Optional)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['Male', 'Female', 'Other', 'Skip'].map((g) => {
                    const isSelected = gender === g || (g === 'Skip' && !gender);
                    return (
                      <button
                        type="button"
                        key={g}
                        onClick={() => setGender(g === 'Skip' ? undefined : (g as any))}
                        className={`h-10 rounded-xl text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-[#008C52] text-white shadow-xs'
                            : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5] hover:bg-gray-100'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4">
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Education
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>

        {/* Change Phone Modal */}
        <Modal
          isOpen={isPhoneModalOpen}
          onClose={() => setIsPhoneModalOpen(false)}
          title="Change Phone Number"
        >
          {phoneStep === 'input' ? (
            <div className="space-y-4">
              <p className="text-xs text-[#718078]">
                Enter your new mobile number. We will send an OTP verification code.
              </p>
              <PhoneInput
                value={newPhone}
                onChange={(val) => setNewPhone(val)}
                label="New Mobile Number"
              />
              <PrimaryButton
                fullWidth
                onClick={() => {
                  if (newPhone.length >= 10) {
                    setPhoneStep('otp');
                    showToast('Demo OTP sent: 123456');
                  } else {
                    showToast('Enter valid 10-digit number');
                  }
                }}
              >
                Send Verification Code
              </PrimaryButton>
            </div>
          ) : (
            <OTPInput
              phone={newPhone}
              onVerify={handleVerifyNewPhone}
              onChangePhone={() => setPhoneStep('input')}
            />
          )}
        </Modal>
      </ResponsiveContainer>
    </>
  );
};
