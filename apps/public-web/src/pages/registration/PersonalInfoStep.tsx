import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Phone, AlertCircle } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PhotoUpload } from '../../components/registration/PhotoUpload';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { TextInput } from '../../components/common/TextInput';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

export const PersonalInfoStep: React.FC = () => {
  const navigate = useNavigate();
  const { personalDetails, updatePersonalDetails, isMinor } = useRegistration();
  const { showToast } = useApp();

  const existingParts = (personalDetails.fullName || '').trim().split(/\s+/);
  const defaultFirst = personalDetails.firstName ?? (existingParts[0] || '');
  const defaultLast =
    personalDetails.lastName ?? (existingParts.length > 1 ? existingParts.slice(1).join(' ') : '');

  // Local Form State
  const [firstName, setFirstName] = useState(defaultFirst);
  const [lastName, setLastName] = useState(defaultLast);
  const [email, setEmail] = useState(personalDetails.email || '');
  const [dob, setDob] = useState(personalDetails.dateOfBirth || '2004-06-15');
  const [photo, setPhoto] = useState(personalDetails.profilePhoto || '');
  const [gender, setGender] = useState<string>(personalDetails.gender || '');

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (!photo) {
      errs.photo = 'Profile photo is required';
    }

    if (!firstName.trim()) {
      errs.firstName = 'First name is required';
    } else if (firstName.trim().length < 2) {
      errs.firstName = 'Please enter at least 2 characters';
    }

    if (!lastName.trim()) {
      errs.lastName = 'Last name is required';
    }

    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else {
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

    if (!gender) {
      errs.gender = 'Please select your gender';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please complete all required fields.');
      return;
    }

    const combinedFullName = `${firstName.trim()} ${lastName.trim()}`.trim();

    updatePersonalDetails({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      fullName: combinedFullName,
      email: email.trim(),
      dateOfBirth: dob,
      profilePhoto: photo,
      gender: gender as any,
    });

    showToast('Personal details saved! Step 1 complete.');
    navigate('/worker/register/education');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-x-hidden">
          <div className="flex-1 flex flex-col">
            {/* Step 1 Header */}
            <RegistrationStepHeader
              step={1}
              title="Let's Get to Know You"
              description="Enter your personal details to create your Work Finder profile."
              backFallbackUrl="/worker/select-job-type"
            />

            <form onSubmit={handleContinue} className="flex-1 flex flex-col gap-4">
              {/* Centered Compulsory Profile Photo with Crop & Edit */}
              <PhotoUpload
                photoUrl={photo}
                onChange={(url) => {
                  setPhoto(url);
                  updatePersonalDetails({ profilePhoto: url });
                  if (errors.photo) setErrors({ ...errors, photo: '' });
                }}
                error={errors.photo}
              />

              {/* First Name & Last Name (Stacked Vertically) */}
              <div className="space-y-4">
                <TextInput
                  label="First Name *"
                  placeholder="Enter first name"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (errors.firstName) setErrors({ ...errors, firstName: '' });
                  }}
                  error={errors.firstName}
                  required
                />
                <TextInput
                  label="Last Name *"
                  placeholder="Enter last name"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (errors.lastName) setErrors({ ...errors, lastName: '' });
                  }}
                  error={errors.lastName}
                  required
                />
              </div>

              {/* Verified Mobile Number (Read-only, no Change button) */}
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
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full border border-[#13A66A]/20">
                    <ShieldCheck className="w-3 h-3 text-[#008C52]" />
                    Verified
                  </span>
                </div>
              </div>

              {/* Email Address * (Compulsory) */}
              <TextInput
                label="Email Address *"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                error={errors.email}
                required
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

              {/* Gender * (Compulsory Dropdown) */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Gender *
                </label>
                <select
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value);
                    if (errors.gender) setErrors({ ...errors, gender: '' });
                  }}
                  className={`w-full h-12 px-3.5 text-xs font-medium rounded-xl border bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white ${
                    errors.gender
                      ? 'border-[#DC4C4C]'
                      : 'border-[#E1EAE5] focus:border-[#008C52]'
                  }`}
                >
                  <option value="" disabled>
                    Select Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Others">Others</option>
                </select>
                {errors.gender && (
                  <p className="text-[11px] text-[#DC4C4C] mt-1 font-medium">{errors.gender}</p>
                )}
              </div>

              <StickyBottomBar>
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Education
                </PrimaryButton>
              </StickyBottomBar>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
