import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Briefcase,
  DollarSign,
  GraduationCap,
  Code2,
  Building2,
  MapPin,
  HelpCircle,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Eye,
  Send,
  Plus,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { TextInput } from '../../components/common/TextInput';
import { useJobPosting } from '../../context/JobPostingContext';
import { useJob } from '../../context/JobContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';
import { EmploymentType, SalaryType } from '../../types';

const INDUSTRIES = [
  'Information Technology & Software',
  'Fintech & Banking',
  'E-Commerce & Retail',
  'Healthcare & HealthTech',
  'EdTech & Education',
  'Automotive & EV',
  'Manufacturing & Industrial',
  'Marketing & Media',
];

const DEPARTMENTS = [
  'Product & Engineering',
  'UI/UX & Design',
  'Sales & Business Development',
  'Marketing & Growth',
  'Human Resources',
  'Finance & Accounting',
  'Operations & Support',
  'Data & AI',
];

const SKILL_CATALOG = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'Java',
  'SQL',
  'MongoDB',
  'Next.js',
  'Figma',
  'AWS',
  'Docker',
  'Tailwind CSS',
  'REST APIs',
  'Git',
  'Agile',
  'Communication',
  'Team Leadership',
];

const ADVANCED_BENEFITS = [
  'Health Insurance for Family',
  'Annual Performance Bonus',
  'Provident Fund (PF) & Gratuity',
  'Flexible Working Hours',
  'Work From Home Stipend',
  'Paid Sick & Casual Leaves',
  'Learning & Certification Budget',
  'Free Lunch / Refreshments',
];

export const AdvancedHireWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const { verification } = useOwnerRegistration();
  const { showToast } = useApp();
  const { createOrUpdateJob, publishJob } = useJob();
  const {
    advancedHireDraft,
    updateAdvancedHireDraft,
    advancedStep,
    setAdvancedStep,
  } = useJobPosting();

  const [validationError, setValidationError] = useState<string | null>(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');

  const verificationStatus = verification.status || 'NOT_SUBMITTED';
  const isVerified = verificationStatus === 'VERIFIED';
  const totalSteps = 8;

  const validateStep = (stepNumber: number): boolean => {
    setValidationError(null);
    if (stepNumber === 1) {
      if (!advancedHireDraft.title?.trim()) {
        setValidationError('Please enter a Job Title');
        return false;
      }
      if (!advancedHireDraft.department) {
        setValidationError('Please select a Department');
        return false;
      }
    } else if (stepNumber === 2) {
      if (advancedHireDraft.salaryType === 'RANGE' && (!advancedHireDraft.salaryMin || !advancedHireDraft.salaryMax)) {
        setValidationError('Please enter minimum and maximum Annual CTC');
        return false;
      }
    } else if (stepNumber === 4) {
      if (!advancedHireDraft.requiredSkills || advancedHireDraft.requiredSkills.length === 0) {
        setValidationError('Please choose at least 2 required skills');
        return false;
      }
    } else if (stepNumber === 6) {
      if (!advancedHireDraft.city?.trim()) {
        setValidationError('Please specify a Job Location / City');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(advancedStep)) {
      setAdvancedStep(Math.min(totalSteps, advancedStep + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (advancedStep > 1) {
      setAdvancedStep(advancedStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/owner/jobs/create');
    }
  };

  const handleSaveDraft = () => {
    const saved = createOrUpdateJob({
      ...advancedHireDraft,
      postingMode: 'ADVANCED_HIRE',
      publicationStatus: 'DRAFT',
    });
    showToast('Advanced job draft saved successfully!');
    navigate('/owner/jobs');
  };

  const handlePreview = () => {
    const saved = createOrUpdateJob({
      ...advancedHireDraft,
      postingMode: 'ADVANCED_HIRE',
      publicationStatus: advancedHireDraft.publicationStatus || 'DRAFT',
    });
    navigate(`/owner/jobs/preview/${saved.id}`);
  };

  const handlePublish = () => {
    if (!validateStep(advancedStep)) return;

    const saved = createOrUpdateJob({
      ...advancedHireDraft,
      postingMode: 'ADVANCED_HIRE',
    });

    const result = publishJob(saved.id, verificationStatus);

    if (result.success) {
      showToast('🎉 Professional job post published live to candidate searches!');
      navigate('/owner/jobs');
    } else {
      setShowVerificationModal(true);
    }
  };

  const addQuestion = () => {
    if (!newQuestion.trim()) return;
    const existing = advancedHireDraft.screeningQuestions || [];
    updateAdvancedHireDraft({ screeningQuestions: [...existing, newQuestion.trim()] });
    setNewQuestion('');
  };

  const removeQuestion = (idx: number) => {
    const existing = advancedHireDraft.screeningQuestions || [];
    updateAdvancedHireDraft({ screeningQuestions: existing.filter((_, i) => i !== idx) });
  };

  return (
    <ResponsiveContainer>
      <DevicePreviewToggle />

      <div className="flex-1 flex flex-col bg-white">
        {/* Top Header */}
        <div className="sticky top-0 z-30 bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={handleBack}
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                  <Briefcase className="w-3 h-3 text-[#008C52]" />
                  Advanced Hire
                </span>
                <span className="text-xs font-semibold text-[#718078]">
                  Step {advancedStep} of {totalSteps}
                </span>
              </div>
              <h1 className="text-sm font-bold text-[#17231D]">
                {advancedStep === 1 && 'Job Overview'}
                {advancedStep === 2 && 'Compensation & CTC'}
                {advancedStep === 3 && 'Education & Exp'}
                {advancedStep === 4 && 'Required Skills'}
                {advancedStep === 5 && 'Work Mode & Schedule'}
                {advancedStep === 6 && 'Location & Hiring'}
                {advancedStep === 7 && 'Screening & Perks'}
                {advancedStep === 8 && 'Review & Publish'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveDraft}
              className="text-xs font-semibold text-[#718078] hover:text-[#17231D] px-2 py-1 rounded-lg border border-[#E1EAE5] hover:bg-[#F7FAF8]"
            >
              Draft
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#E1EAE5] h-1 flex">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-full flex-1 transition-all duration-300 ${
                i + 1 <= advancedStep ? 'bg-[#008C52]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>

        {/* Validation Alert */}
        {validationError && (
          <div className="m-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="flex-1 p-4 space-y-6">
          {/* STEP 1: Job Overview */}
          {advancedStep === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Job Overview</h2>
                <p className="text-xs text-[#718078]">
                  Provide corporate position details, department, and employment nature.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Job Title <span className="text-red-500">*</span>
                </label>
                <TextInput
                  value={advancedHireDraft.title || ''}
                  onChange={(e) => updateAdvancedHireDraft({ title: e.target.value })}
                  placeholder="e.g. Senior Frontend Engineer (React/TypeScript)"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  value={advancedHireDraft.department || ''}
                  onChange={(e) => updateAdvancedHireDraft({ department: e.target.value })}
                  className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 font-semibold text-[#17231D] focus:border-[#008C52]"
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">Industry</label>
                <select
                  value={advancedHireDraft.category || ''}
                  onChange={(e) => updateAdvancedHireDraft({ category: e.target.value })}
                  className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 font-semibold text-[#17231D] focus:border-[#008C52]"
                >
                  <option value="">Select Industry</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Employment Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Full-Time', 'Part-Time', 'Contract'] as EmploymentType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateAdvancedHireDraft({ employmentType: type })}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                        advancedHireDraft.employmentType === type
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">Vacancies</label>
                  <input
                    type="number"
                    value={advancedHireDraft.vacancies || 1}
                    onChange={(e) =>
                      updateAdvancedHireDraft({ vacancies: parseInt(e.target.value) || 1 })
                    }
                    className="w-full p-2.5 text-xs rounded-xl border border-[#E1EAE5] font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">Role Level</label>
                  <TextInput
                    value={advancedHireDraft.role || 'Software Developer'}
                    onChange={(e) => updateAdvancedHireDraft({ role: e.target.value })}
                    placeholder="Mid-Senior Level"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#17231D]">
                    Job Summary & Description
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate('/owner/ai/job-description')}
                    className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] hover:bg-[#d5eedf] px-2.5 py-1 rounded-lg transition flex items-center gap-1 shadow-2xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Generate with AI</span>
                  </button>
                </div>
                <textarea
                  value={advancedHireDraft.description || ''}
                  onChange={(e) => updateAdvancedHireDraft({ description: e.target.value })}
                  rows={3}
                  className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 focus:outline-none focus:border-[#008C52]"
                  placeholder="Outline the mission and responsibilities of this role..."
                />
              </div>
            </div>
          )}

          {/* STEP 2: Compensation & Benefits */}
          {advancedStep === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Compensation & CTC</h2>
                <p className="text-xs text-[#718078]">
                  Define annual CTC range, variables, and statutory perks.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">Salary Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['RANGE', 'FIXED', 'NEGOTIABLE'] as SalaryType[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateAdvancedHireDraft({ salaryType: st })}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                        advancedHireDraft.salaryType === st
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {advancedHireDraft.salaryType === 'RANGE' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                      Min Annual CTC (₹ / LPA) <span className="text-red-500">*</span>
                    </label>
                    <TextInput
                      value={advancedHireDraft.salaryMin || '450000'}
                      onChange={(e) => updateAdvancedHireDraft({ salaryMin: e.target.value })}
                      placeholder="e.g. 450000 (4.5 LPA)"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                      Max Annual CTC (₹ / LPA) <span className="text-red-500">*</span>
                    </label>
                    <TextInput
                      value={advancedHireDraft.salaryMax || '700000'}
                      onChange={(e) => updateAdvancedHireDraft({ salaryMax: e.target.value })}
                      placeholder="e.g. 700000 (7.0 LPA)"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Variable Pay / Performance Bonus
                </label>
                <TextInput
                  value={advancedHireDraft.variablePay || ''}
                  onChange={(e) => updateAdvancedHireDraft({ variablePay: e.target.value })}
                  placeholder="e.g. ₹50,000 performance incentive + stock options"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Corporate Benefits & Perks
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ADVANCED_BENEFITS.map((benefit) => {
                    const isChecked = (advancedHireDraft.benefits || []).includes(benefit);
                    return (
                      <button
                        key={benefit}
                        type="button"
                        onClick={() => {
                          const current = advancedHireDraft.benefits || [];
                          const updated = isChecked
                            ? current.filter((b) => b !== benefit)
                            : [...current, benefit];
                          updateAdvancedHireDraft({ benefits: updated });
                        }}
                        className={`p-2.5 rounded-xl border text-xs text-left transition ${
                          isChecked
                            ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40] font-semibold'
                            : 'bg-white border-[#E1EAE5] text-[#17231D]'
                        }`}
                      >
                        {isChecked ? '✓ ' : '+ '}
                        {benefit}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Education & Experience */}
          {advancedStep === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Education & Experience</h2>
                <p className="text-xs text-[#718078]">
                  Set qualification criteria and experience bracket.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Minimum Degree
                </label>
                <TextInput
                  value={advancedHireDraft.degree || 'B.E / B.Tech / MCA / B.Sc'}
                  onChange={(e) => updateAdvancedHireDraft({ degree: e.target.value })}
                  placeholder="B.E / B.Tech / B.Sc Computer Science"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                    Min Exp (Years)
                  </label>
                  <TextInput
                    value={advancedHireDraft.minExperienceYears || '1'}
                    onChange={(e) => updateAdvancedHireDraft({ minExperienceYears: e.target.value })}
                    placeholder="1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                    Max Exp (Years)
                  </label>
                  <TextInput
                    value={advancedHireDraft.maxExperienceYears || '3'}
                    onChange={(e) => updateAdvancedHireDraft({ maxExperienceYears: e.target.value })}
                    placeholder="3"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#17231D]">Freshers Eligible?</div>
                  <div className="text-[11px] text-[#718078]">
                    Allow talented fresh graduates with relevant projects to apply.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={advancedHireDraft.fresherEligible || false}
                  onChange={(e) =>
                    updateAdvancedHireDraft({ fresherEligible: e.target.checked })
                  }
                  className="w-5 h-5 accent-[#008C52]"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Required Skills */}
          {advancedStep === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Required Technical Skills</h2>
                <p className="text-xs text-[#718078]">
                  Select the key technologies and skills mandatory for this role.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {SKILL_CATALOG.map((skill) => {
                  const isSelected = (advancedHireDraft.requiredSkills || []).includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => {
                        const current = advancedHireDraft.requiredSkills || [];
                        const updated = isSelected
                          ? current.filter((s) => s !== skill)
                          : [...current, skill];
                        updateAdvancedHireDraft({ requiredSkills: updated });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                        isSelected
                          ? 'bg-[#008C52] border-[#008C52] text-white shadow-xs'
                          : 'bg-white border-[#E1EAE5] text-[#17231D] hover:border-[#008C52]'
                      }`}
                    >
                      {skill} {isSelected && '✓'}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <span className="text-xs text-[#718078]">
                  Selected: {advancedHireDraft.requiredSkills?.length || 0} skills
                </span>
              </div>
            </div>
          )}

          {/* STEP 5: Work Mode & Schedule */}
          {advancedStep === 5 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Work Mode & Schedule</h2>
                <p className="text-xs text-[#718078]">
                  Work arrangement and office expectations.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">Work Mode</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['On-site', 'Hybrid', 'Remote'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updateAdvancedHireDraft({ workMode: mode })}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${
                        advancedHireDraft.workMode === mode
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Expected Joining Timeline
                </label>
                <TextInput
                  value={advancedHireDraft.joiningDate || 'Immediate to 30 Days'}
                  onChange={(e) => updateAdvancedHireDraft({ joiningDate: e.target.value })}
                  placeholder="Immediate to 30 Days"
                />
              </div>
            </div>
          )}

          {/* STEP 6: Location & Recruitment */}
          {advancedStep === 6 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Location & Recruitment Details</h2>
                <p className="text-xs text-[#718078]">
                  Office location, application deadline and recruiter info.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  City / Office Location <span className="text-red-500">*</span>
                </label>
                <TextInput
                  value={advancedHireDraft.city || ''}
                  onChange={(e) => updateAdvancedHireDraft({ city: e.target.value })}
                  placeholder="e.g. Coimbatore, Tamil Nadu / Bangalore"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Office Address
                </label>
                <textarea
                  value={advancedHireDraft.fullAddress || ''}
                  onChange={(e) => updateAdvancedHireDraft({ fullAddress: e.target.value })}
                  rows={2}
                  className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 focus:outline-none focus:border-[#008C52]"
                  placeholder="Tech Park, Block B, 4th Floor..."
                />
              </div>

              <div className="p-3.5 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#17231D]">Resume Required?</div>
                  <div className="text-[11px] text-[#718078]">
                    Require applicants to upload a PDF resume before submitting.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={advancedHireDraft.resumeRequired !== false}
                  onChange={(e) =>
                    updateAdvancedHireDraft({ resumeRequired: e.target.checked })
                  }
                  className="w-5 h-5 accent-[#008C52]"
                />
              </div>
            </div>
          )}

          {/* STEP 7: Screening & Questions */}
          {advancedStep === 7 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Screening Questions</h2>
                <p className="text-xs text-[#718078]">
                  Add custom questions candidates must answer during application.
                </p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="e.g. How many years of hands-on React experience do you have?"
                  className="flex-1 p-2.5 text-xs rounded-xl border border-[#E1EAE5] focus:outline-none focus:border-[#008C52]"
                />
                <button
                  type="button"
                  onClick={addQuestion}
                  className="px-3 py-2.5 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>

              <div className="space-y-2">
                {(advancedHireDraft.screeningQuestions || []).map((q, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between text-xs"
                  >
                    <span className="font-medium text-[#17231D]">{q}</span>
                    <button
                      type="button"
                      onClick={() => removeQuestion(idx)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 8: Review & Publish */}
          {advancedStep === 8 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Review Corporate Job Post</h2>
                <p className="text-xs text-[#718078]">
                  Check all requirements and verification state before publishing.
                </p>
              </div>

              {/* Verification status reminder */}
              <div
                className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                  isVerified
                    ? 'bg-[#E7F6EE] border-[#13A66A]/30 text-[#006B40]'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
              >
                {isVerified ? (
                  <ShieldCheck className="w-5 h-5 text-[#008C52] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div className="text-xs">
                  <div className="font-bold">
                    {isVerified
                      ? 'Verified Business Account'
                      : 'Verification Pending / Required'}
                  </div>
                  <div className="text-[11px] mt-0.5 leading-relaxed">
                    {isVerified
                      ? 'Your listing will go live immediately and appear in Full-Time candidate feeds.'
                      : 'You can save and preview drafts. Live candidate visibility unlocks once business verification is approved.'}
                  </div>
                </div>
              </div>

              {/* Review card */}
              <div className="p-4 rounded-2xl border border-[#E1EAE5] bg-white space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                    {advancedHireDraft.department || 'Engineering'}
                  </span>
                  <h3 className="text-base font-black text-[#17231D] mt-1">
                    {advancedHireDraft.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E1EAE5]">
                  <div>
                    <span className="text-[#718078]">CTC:</span>{' '}
                    <strong>
                      ₹{(Number(advancedHireDraft.salaryMin) / 100000).toFixed(1)}–₹
                      {(Number(advancedHireDraft.salaryMax) / 100000).toFixed(1)} LPA
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#718078]">Experience:</span>{' '}
                    <strong>
                      {advancedHireDraft.minExperienceYears}–{advancedHireDraft.maxExperienceYears} Years
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#718078]">Work Mode:</span>{' '}
                    <strong>{advancedHireDraft.workMode}</strong>
                  </div>
                  <div>
                    <span className="text-[#718078]">Location:</span>{' '}
                    <strong>{advancedHireDraft.city}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E1EAE5]">
                  <span className="text-[11px] font-bold text-[#718078] block mb-1">
                    Required Skills:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {advancedHireDraft.requiredSkills?.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] bg-[#E7F6EE] text-[#006B40] px-2 py-0.5 rounded-md font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions Bar */}
        <div className="mt-auto bg-white border-t border-[#E1EAE5] p-4 flex items-center justify-between gap-3 w-full">
          {advancedStep < totalSteps ? (
            <>
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-3 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078] hover:bg-gray-50 transition"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 py-3 px-4 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#006B40] transition shadow-md"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="w-full flex items-center gap-2">
              <button
                type="button"
                onClick={handlePreview}
                className="flex-1 py-3 rounded-xl border border-[#008C52] text-[#008C52] text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#E7F6EE] transition"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                onClick={handlePublish}
                className="flex-1 py-3 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#006B40] transition shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publish Job</span>
              </button>
            </div>
          )}
        </div>

        {/* Verification Alert Modal */}
        {showVerificationModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
            <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-lg font-black text-[#17231D]">
                  Verification Required to Publish Live
                </h3>
                <p className="text-xs text-[#718078] mt-1 leading-relaxed">
                  Your job has been saved to your dashboard as a Draft. To broadcast this job live
                  to candidate search feeds, complete your business verification.
                </p>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl text-left text-xs space-y-1">
                <div className="font-bold text-[#17231D]">Current Status:</div>
                <div className="text-amber-700 font-semibold uppercase tracking-wide">
                  {verificationStatus.replace('_', ' ')}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => navigate('/owner-registration/verification')}
                  className="w-full py-3 rounded-xl bg-[#008C52] text-white font-bold text-xs hover:bg-[#006B40] transition shadow-md"
                >
                  Complete Verification Now
                </button>
                <button
                  onClick={() => {
                    setShowVerificationModal(false);
                    navigate('/owner/jobs');
                  }}
                  className="w-full py-2.5 rounded-xl border border-[#E1EAE5] text-[#718078] font-bold text-xs hover:bg-gray-50 transition"
                >
                  View My Jobs Drafts
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ResponsiveContainer>
  );
};
