import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  GraduationCap,
  Briefcase,
  MapPin,
  Edit2,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  Calendar,
  Clock,
  FileText,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

export const ReviewProfileStep: React.FC = () => {
  const navigate = useNavigate();
  const {
    personalDetails,
    education,
    partTimePreferences,
    fullTimeProfessionalDetails,
    locationPreferences,
    profileCompletion,
    jobType,
    createWorkerProfile,
    isMinor,
  } = useRegistration();

  const { showToast } = useApp();

  const handleCreateProfile = () => {
    createWorkerProfile();
    showToast('Your JobNest profile was created successfully! 🎉');
    navigate('/worker/profile-created');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-x-hidden">
          <div>
            {/* Step 5 Header */}
            <RegistrationStepHeader
              step={5}
              title="Review Your Profile"
              description="Check your information before creating your JobNest profile."
              backFallbackUrl="/worker/register/location"
            />

            {/* Profile Health Bar */}
            <div className="mb-4 p-3.5 rounded-2xl bg-gradient-to-r from-[#E7F6EE] to-[#F1FAF5] border border-[#13A66A]/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#008C52] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                  {profileCompletion}%
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#006B40]">Profile Strength: Excellent</h4>
                  <p className="text-[11px] text-[#718078]">
                    {jobType === 'PART_TIME' ? 'Part-Time Candidate' : 'Full-Time Professional'}
                  </p>
                </div>
              </div>

              <span className="text-[11px] font-bold text-[#008C52] bg-white px-2.5 py-1 rounded-full border border-[#008C52]/20 flex items-center gap-1 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" /> Verified Phone
              </span>
            </div>

            <div className="space-y-4">
              {/* CARD 1: Personal Information */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Personal Information</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/worker/register/personal')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold text-base shrink-0 border border-[#008C52]/30">
                    {personalDetails.profilePhoto ? (
                      <img src={personalDetails.profilePhoto} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      personalDetails.fullName?.slice(0, 2).toUpperCase() || 'SJ'
                    )}
                  </div>
                  <div className="space-y-1 text-xs text-[#718078]">
                    <h4 className="font-bold text-[#17231D] text-sm">{personalDetails.fullName}</h4>
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-[#008C52]" /> +91 {personalDetails.phone}
                    </p>
                    {personalDetails.email && (
                      <p className="flex items-center gap-1.5">
                        <Mail className="w-3 h-3 text-[#008C52]" /> {personalDetails.email}
                      </p>
                    )}
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-[#008C52]" /> DOB: {personalDetails.dateOfBirth}
                      {isMinor && <span className="text-amber-700 font-bold ml-1">(Minor: 14-17)</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* CARD 2: Education Details */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Education Background</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/worker/register/education')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="text-xs space-y-1.5 text-[#718078]">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E7F6EE] text-[#006B40] uppercase">
                    {education.category?.replace('_', ' ')}
                  </span>

                  {education.category === 'COLLEGE_STUDENT' && (
                    <>
                      <h4 className="font-bold text-[#17231D]">{education.college?.collegeName}</h4>
                      <p>
                        {education.college?.degree} in {education.college?.department} ({education.college?.currentYear})
                      </p>
                      <p>Graduating in {education.college?.graduationYear} • {education.college?.studyTiming}</p>
                    </>
                  )}

                  {education.category === 'SCHOOL_STUDENT' && (
                    <>
                      <h4 className="font-bold text-[#17231D]">{education.school?.schoolName}</h4>
                      <p>
                        {education.school?.currentStandard} ({education.school?.groupStream})
                      </p>
                      <p>Timing: {education.school?.schoolWorkingHours}</p>
                    </>
                  )}

                  {education.category === 'GRADUATE' && (
                    <>
                      <h4 className="font-bold text-[#17231D]">{education.graduate?.degree}</h4>
                      <p>{education.graduate?.collegeUniversity} • Passing Year {education.graduate?.passingYear}</p>
                      {education.graduate?.cgpaPercentage && <p>Score: {education.graduate?.cgpaPercentage}</p>}
                    </>
                  )}

                  {education.category === 'NOT_STUDYING' && (
                    <>
                      <h4 className="font-bold text-[#17231D]">
                        {education.notStudying?.highestEducationCompleted}
                      </h4>
                      <p>Skills: {education.notStudying?.skills.join(', ')}</p>
                    </>
                  )}
                </div>
              </div>

              {/* CARD 3: Job Preferences / Professional */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">
                      {jobType === 'PART_TIME' ? 'Part-Time Preferences' : 'Career & Experience'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        jobType === 'PART_TIME'
                          ? '/worker/register/part-time-preferences'
                          : '/worker/register/full-time-professional'
                      )
                    }
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                {jobType === 'PART_TIME' ? (
                  <div className="text-xs space-y-1.5 text-[#718078]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#17231D]">
                        Role: {partTimePreferences.preferredRole}
                      </span>
                      <span className="font-black text-[#008C52]">
                        ₹{partTimePreferences.expectedSalaryMin} - ₹{partTimePreferences.expectedSalaryMax}{' '}
                        {partTimePreferences.salaryFrequency}
                      </span>
                    </div>

                    <p>
                      <strong>Categories:</strong> {partTimePreferences.jobCategories?.join(', ')}
                    </p>
                    <p className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#008C52]" />
                      Hours: {partTimePreferences.workingHoursType}
                    </p>
                    <p>
                      <strong>Available Days:</strong> {partTimePreferences.availableDays?.join(', ')}
                    </p>
                    <p>
                      <strong>Joining:</strong> {partTimePreferences.joiningAvailability}
                    </p>
                  </div>
                ) : (
                  <div className="text-xs space-y-2 text-[#718078]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#17231D] text-sm">
                        {fullTimeProfessionalDetails.preferredRole}
                      </span>
                      <span className="font-black text-[#008C52]">
                        {fullTimeProfessionalDetails.expectedSalary}
                      </span>
                    </div>

                    <p>
                      <strong>Experience:</strong> {fullTimeProfessionalDetails.experienceLevel} (
                      {fullTimeProfessionalDetails.employmentStatus})
                    </p>

                    <div>
                      <strong className="block mb-1 text-[#17231D]">Skills:</strong>
                      <div className="flex flex-wrap gap-1">
                        {fullTimeProfessionalDetails.skills?.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#E7F6EE] text-[#006B40]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {fullTimeProfessionalDetails.resumeFile && (
                      <p className="flex items-center gap-1.5 text-[#008C52] font-semibold">
                        <FileText className="w-3.5 h-3.5" />
                        Resume attached: {fullTimeProfessionalDetails.resumeFile.name}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* CARD 4: Location & Work Radius */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E1EAE5]/60 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#008C52]" />
                    <h3 className="text-xs font-bold text-[#17231D]">Location & Radius</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/worker/register/location')}
                    className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="text-xs space-y-1 text-[#718078]">
                  <p className="font-bold text-[#17231D]">
                    {locationPreferences.city}, {locationPreferences.district}, {locationPreferences.state}
                  </p>
                  <p>{locationPreferences.areaLocality} • Pincode: {locationPreferences.pincode}</p>
                  <p className="text-[#008C52] font-semibold">
                    📍 Search Radius: {locationPreferences.travelDistanceRadius}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Submit CTA */}
          <StickyBottomBar>
            <PrimaryButton fullWidth onClick={handleCreateProfile}>
              Create My Profile
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
