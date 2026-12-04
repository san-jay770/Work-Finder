import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Building, FileText, Check, DollarSign } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { TextInput } from '../../components/common/TextInput';
import { ChipSelector } from '../../components/registration/ChipSelector';
import { ResumeUpload } from '../../components/registration/ResumeUpload';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

const COMMON_ROLES = [
  'Software Developer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Analyst',
  'AI Engineer',
  'Machine Learning Engineer',
  'Product Manager',
  'Business Analyst',
  'UI/UX Designer',
  'Digital Marketing Executive',
  'HR Executive',
  'Accountant',
  'Sales Executive',
];

const COMMON_SKILLS = [
  'React',
  'Node.js',
  'TypeScript',
  'JavaScript',
  'Python',
  'Java',
  'SQL',
  'Excel',
  'Figma',
  'Tailwind CSS',
  'Communication',
  'Management',
  'Marketing',
  'Data Analysis',
];

const SALARY_RANGES = [
  'Below ₹3 LPA',
  '₹3–5 LPA',
  '₹5–8 LPA',
  '₹8–12 LPA',
  '₹12–20 LPA',
  'Above ₹20 LPA',
  'Negotiable',
];

export const FullTimeProfessionalStep: React.FC = () => {
  const navigate = useNavigate();
  const { fullTimeProfessionalDetails, updateFullTimeProfessionalDetails } = useRegistration();
  const { showToast } = useApp();

  const [role, setRole] = useState(fullTimeProfessionalDetails.preferredRole || 'Software Developer');
  const [customRole, setCustomRole] = useState(fullTimeProfessionalDetails.customRole || '');
  const [status, setStatus] = useState<any>(
    fullTimeProfessionalDetails.employmentStatus || 'Looking for Better Opportunities'
  );
  const [expLevel, setExpLevel] = useState<any>(fullTimeProfessionalDetails.experienceLevel || '1–3 Years');

  // Previous company fields (conditional)
  const [prevCompany, setPrevCompany] = useState(fullTimeProfessionalDetails.previousCompany || '');
  const [prevTitle, setPrevTitle] = useState(fullTimeProfessionalDetails.previousJobTitle || '');
  const [prevYears, setPrevYears] = useState(fullTimeProfessionalDetails.yearsOfExperience || '');
  const [prevResp, setPrevResp] = useState(fullTimeProfessionalDetails.previousResponsibilities || '');

  const [skills, setSkills] = useState<string[]>(
    fullTimeProfessionalDetails.skills || ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'SQL']
  );

  const [resume, setResume] = useState<any>(fullTimeProfessionalDetails.resumeFile);
  const [salaryType, setSalaryType] = useState<'Annual CTC' | 'Monthly'>(
    fullTimeProfessionalDetails.salaryType || 'Annual CTC'
  );
  const [salary, setSalary] = useState(fullTimeProfessionalDetails.expectedSalary || '₹4.5 - ₹7 LPA');

  const [empTypes, setEmpTypes] = useState<any[]>(
    fullTimeProfessionalDetails.preferredEmployment || ['Full-Time', 'On-site', 'Hybrid']
  );
  const [joining, setJoining] = useState<any>(fullTimeProfessionalDetails.joiningAvailability || 'Within 15 Days');

  const [error, setError] = useState('');

  const hasExperience = expLevel !== 'No Experience';

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (!role && !customRole) {
      setError('Please select or specify a preferred job role.');
      return;
    }

    if (skills.length === 0) {
      setError('Please select at least 2 relevant skills.');
      return;
    }

    updateFullTimeProfessionalDetails({
      preferredRole: customRole ? customRole.trim() : role,
      customRole: customRole.trim() || undefined,
      employmentStatus: status,
      experienceLevel: expLevel,
      previousCompany: hasExperience ? prevCompany.trim() : undefined,
      previousJobTitle: hasExperience ? prevTitle.trim() : undefined,
      yearsOfExperience: hasExperience ? prevYears.trim() : undefined,
      previousResponsibilities: hasExperience ? prevResp.trim() : undefined,
      skills,
      resumeFile: resume,
      salaryType,
      expectedSalary: salary,
      preferredEmployment: empTypes,
      joiningAvailability: joining,
    });

    showToast('Professional details saved! Step 3 complete.');
    navigate('/worker/register/location');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-x-hidden">
          <div className="flex-1 flex flex-col">
            {/* Step 3 Header */}
            <RegistrationStepHeader
              step={3}
              title="Tell Us About Your Career"
              description="Help us understand your professional interests and experience."
              backFallbackUrl="/worker/register/education"
            />

            <form onSubmit={handleContinue} className="flex-1 flex flex-col gap-5">
              {/* A. Preferred Job Role */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Job Role *
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {COMMON_ROLES.slice(0, 8).map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => {
                        setRole(r);
                        setCustomRole('');
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                        role === r && !customRole
                          ? 'bg-[#008C52] text-white font-bold'
                          : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <TextInput
                  placeholder="Or type a custom role (e.g. React Native Engineer)"
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                />
              </div>

              {/* B. Employment Status & Experience Level */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Employment Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                  >
                    <option value="Fresher">Fresher</option>
                    <option value="Currently Working">Currently Working</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Looking for Better Opportunities">Looking for Opportunities</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Experience Level *
                  </label>
                  <select
                    value={expLevel}
                    onChange={(e) => setExpLevel(e.target.value as any)}
                    className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                  >
                    <option value="No Experience">No Experience (Fresher)</option>
                    <option value="Less than 1 Year">Less than 1 Year</option>
                    <option value="1–3 Years">1–3 Years</option>
                    <option value="3–5 Years">3–5 Years</option>
                    <option value="5–10 Years">5–10 Years</option>
                    <option value="10+ Years">10+ Years</option>
                  </select>
                </div>
              </div>

              {/* D. Previous Experience (Conditional) */}
              {hasExperience && (
                <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    Previous Employment
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Previous Company"
                      value={prevCompany}
                      onChange={(e) => setPrevCompany(e.target.value)}
                      placeholder="e.g. Cognizant / Startup"
                    />
                    <TextInput
                      label="Previous Designation"
                      value={prevTitle}
                      onChange={(e) => setPrevTitle(e.target.value)}
                      placeholder="e.g. Junior Developer"
                    />
                  </div>
                  <TextInput
                    label="Key Responsibilities (Optional)"
                    value={prevResp}
                    onChange={(e) => setPrevResp(e.target.value)}
                    placeholder="e.g. Developed responsive web apps with React and REST APIs"
                  />
                </div>
              )}

              {/* E. Skills Multi-Select */}
              <ChipSelector
                label="Key Technical & Professional Skills *"
                options={COMMON_SKILLS}
                selected={skills}
                onChange={setSkills}
                customPlaceholder="Add custom skill (e.g. Docker, Redux)..."
                required
              />

              {/* F. Resume Upload */}
              <ResumeUpload
                resume={resume}
                onUpload={(meta) => setResume(meta)}
                onRemove={() => setResume(undefined)}
              />

              {/* G. Expected Salary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#17231D]">
                    Expected Compensation
                  </label>
                  <div className="flex gap-2 text-xs">
                    {(['Annual CTC', 'Monthly'] as const).map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setSalaryType(t)}
                        className={`px-2.5 py-0.5 rounded-md font-semibold text-[11px] ${
                          salaryType === t
                            ? 'bg-[#008C52] text-white'
                            : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {SALARY_RANGES.map((rng) => (
                    <button
                      type="button"
                      key={rng}
                      onClick={() => setSalary(rng)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        salary === rng
                          ? 'bg-[#008C52] text-white'
                          : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5]'
                      }`}
                    >
                      {rng}
                    </button>
                  ))}
                </div>
              </div>

              {/* H. Preferred Employment Types */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Work Modes & Types
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {['Full-Time', 'Contract', 'Remote', 'Hybrid', 'On-site'].map((mode) => {
                    const isSelected = empTypes.includes(mode);
                    return (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => {
                          if (isSelected) {
                            if (empTypes.length > 1) {
                              setEmpTypes(empTypes.filter((m) => m !== mode));
                            }
                          } else {
                            setEmpTypes([...empTypes, mode]);
                          }
                        }}
                        className={`h-9 rounded-lg text-xs font-semibold transition flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#008C52] text-white'
                            : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5]'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* I. Joining Availability */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Joining Availability
                </label>
                <select
                  value={joining}
                  onChange={(e) => setJoining(e.target.value as any)}
                  className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                >
                  <option value="Immediate">Immediate Joining</option>
                  <option value="Within 15 Days">Within 15 Days</option>
                  <option value="Within 30 Days">Within 30 Days</option>
                  <option value="Within 60 Days">Within 60 Days</option>
                  <option value="Notice Period">Notice Period (Serving)</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>

              {error && <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>}

              <StickyBottomBar>
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Location & Availability
                </PrimaryButton>
              </StickyBottomBar>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
