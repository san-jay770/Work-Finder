import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Check,
  AlertCircle,
  Clock,
  MapPin,
  DollarSign,
  ShieldCheck,
  Briefcase,
  Users,
  Eye,
  Save,
  Send,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { SecondaryButton } from '../../components/common/SecondaryButton';
import { TextInput } from '../../components/common/TextInput';
import { useJobPosting } from '../../context/JobPostingContext';
import { useJob } from '../../context/JobContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';
import { PaymentFrequency, SalaryType } from '../../types';

const CATEGORIES = [
  'Tea Shop',
  'Restaurant & Cafe',
  'Supermarket & Grocery',
  'Retail Store',
  'Delivery & Logistics',
  'Bakery & Sweets',
  'Hotel & Hospitality',
  'Automobile & Garage',
  'Salon & Beauty',
  'Other Local Business',
];

const PRESET_ROLES = [
  'Tea Master / Assistant',
  'Cashier & Billing',
  'Store Assistant',
  'Delivery Partner',
  'Kitchen Helper / Cook',
  'Waiter / Service Staff',
  'Cleaning & Housekeeping',
  'Sales Associate',
  'Stock & Inventory Staff',
];

const COMMON_BENEFITS = [
  'Food Provided',
  'Accommodation Available',
  'Daily Cash Payout',
  'Overtime Pay',
  'Tips Eligible',
  'Travel Allowance',
  'Uniform Provided',
];

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const SHIFT_TYPES = ['Morning', 'Evening', 'Night', 'Flexible', 'Full Day (Split)'];

const EDUCATION_OPTIONS = [
  'No Formal Education Required',
  '10th Standard',
  '12th Standard / Diploma',
  'Any Degree / Graduate',
];

const EXPERIENCE_OPTIONS = [
  'Fresher / No Experience',
  'Less than 1 Year',
  '1–2 Years',
  '3+ Years',
];

const SKILL_SUGGESTIONS = [
  'Customer Handling',
  'Cash & Billing',
  'Tea / Coffee Making',
  'Two-Wheeler Driving',
  'Food Preparation',
  'Store Cleaning',
  'Product Packing',
  'Punctuality',
  'Basic Calculation',
];

const LANGUAGES = ['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada'];

const RADIUS_OPTIONS = ['Within 2 KM', 'Within 5 KM', 'Within 10 KM', 'Within 25 KM'];

export const QuickHireWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const { verification } = useOwnerRegistration();
  const { showToast } = useApp();
  const { createOrUpdateJob, publishJob } = useJob();
  const { quickHireDraft, updateQuickHireDraft, quickStep, setQuickStep } = useJobPosting();

  const [validationError, setValidationError] = useState<string | null>(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const verificationStatus = verification.status || 'NOT_SUBMITTED';
  const isVerified = verificationStatus === 'VERIFIED';

  const totalSteps = 6;

  // Step validation
  const validateStep = (stepNumber: number): boolean => {
    setValidationError(null);
    if (stepNumber === 1) {
      if (!quickHireDraft.title?.trim()) {
        setValidationError('Please enter a Job Title');
        return false;
      }
      if (!quickHireDraft.category) {
        setValidationError('Please select a business category');
        return false;
      }
    } else if (stepNumber === 2) {
      if (quickHireDraft.salaryType === 'FIXED' && !quickHireDraft.salaryAmount) {
        setValidationError('Please enter salary amount');
        return false;
      }
      if (quickHireDraft.salaryType === 'RANGE' && (!quickHireDraft.salaryMin || !quickHireDraft.salaryMax)) {
        setValidationError('Please enter minimum and maximum salary range');
        return false;
      }
    } else if (stepNumber === 3) {
      if (!quickHireDraft.workingDays || quickHireDraft.workingDays.length === 0) {
        setValidationError('Please select at least one working day');
        return false;
      }
    } else if (stepNumber === 5) {
      if (!quickHireDraft.city?.trim()) {
        setValidationError('Please enter location or city');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(quickStep)) {
      setQuickStep(Math.min(totalSteps, quickStep + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (quickStep > 1) {
      setQuickStep(quickStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/owner/jobs/create');
    }
  };

  const handleSaveDraft = () => {
    const saved = createOrUpdateJob({
      ...quickHireDraft,
      postingMode: 'QUICK_HIRE',
      employmentType: 'Part-Time',
      publicationStatus: 'DRAFT',
    });
    showToast('Job draft saved successfully!');
    navigate('/owner/jobs');
  };

  const handlePreview = () => {
    const saved = createOrUpdateJob({
      ...quickHireDraft,
      postingMode: 'QUICK_HIRE',
      employmentType: 'Part-Time',
      publicationStatus: quickHireDraft.publicationStatus || 'DRAFT',
    });
    navigate(`/owner/jobs/preview/${saved.id}`);
  };

  const handlePublish = () => {
    if (!validateStep(quickStep)) return;

    const saved = createOrUpdateJob({
      ...quickHireDraft,
      postingMode: 'QUICK_HIRE',
      employmentType: 'Part-Time',
    });

    const result = publishJob(saved.id, verificationStatus);

    if (result.success) {
      showToast('🎉 Job published live to candidate feeds!');
      navigate('/owner/jobs');
    } else {
      setShowVerificationModal(true);
    }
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
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                  <Zap className="w-3 h-3 fill-current" />
                  Quick Hire
                </span>
                <span className="text-xs font-semibold text-[#718078]">
                  Step {quickStep} of {totalSteps}
                </span>
              </div>
              <h1 className="text-sm font-bold text-[#17231D]">
                {quickStep === 1 && 'Basic Job Info'}
                {quickStep === 2 && 'Salary & Payment'}
                {quickStep === 3 && 'Working Schedule'}
                {quickStep === 4 && 'Requirements'}
                {quickStep === 5 && 'Location & Contact'}
                {quickStep === 6 && 'Review & Publish'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveDraft}
              className="text-xs font-semibold text-[#718078] hover:text-[#17231D] px-2 py-1 rounded-lg border border-[#E1EAE5] hover:bg-[#F7FAF8]"
            >
              Save Draft
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-[#E1EAE5] h-1 flex">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-full flex-1 transition-all duration-300 ${
                i + 1 <= quickStep ? 'bg-[#008C52]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>

        {/* Validation Error Toast */}
        {validationError && (
          <div className="m-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="flex-1 p-4 pb-28 overflow-y-auto space-y-6">
          {/* STEP 1: Basic Information */}
          {quickStep === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Basic Job Information</h2>
                <p className="text-xs text-[#718078]">
                  Fill in primary details so local job seekers can immediately recognize the job.
                </p>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Job Title <span className="text-red-500">*</span>
                </label>
                <TextInput
                  value={quickHireDraft.title || ''}
                  onChange={(e) => updateQuickHireDraft({ title: e.target.value })}
                  placeholder="e.g. Tea Stall Assistant & Evening Service"
                />
                {/* Popular title presets */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="text-[11px] text-[#718078] py-0.5">Quick picks:</span>
                  {PRESET_ROLES.slice(0, 4).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => updateQuickHireDraft({ title: role, role })}
                      className="text-[11px] bg-[#F1FAF5] text-[#006B40] px-2 py-0.5 rounded-md hover:bg-[#E7F6EE] transition font-medium border border-[#13A66A]/20"
                    >
                      + {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Business Category <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => {
                    const isSelected = quickHireDraft.category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => updateQuickHireDraft({ category: cat })}
                        className={`text-left p-2.5 rounded-xl border text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40] shadow-xs'
                            : 'bg-white border-[#E1EAE5] text-[#17231D] hover:border-[#13A66A]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vacancies */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Number of Vacancies
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuickHireDraft({
                        vacancies: Math.max(1, (quickHireDraft.vacancies || 1) - 1),
                      })
                    }
                    className="w-10 h-10 rounded-xl border border-[#E1EAE5] flex items-center justify-center text-lg font-bold text-[#17231D] hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-base font-bold text-[#17231D]">
                    {quickHireDraft.vacancies || 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuickHireDraft({
                        vacancies: (quickHireDraft.vacancies || 1) + 1,
                      })
                    }
                    className="w-10 h-10 rounded-xl border border-[#E1EAE5] flex items-center justify-center text-lg font-bold text-[#17231D] hover:bg-gray-100"
                  >
                    +
                  </button>
                  <span className="text-xs text-[#718078]">person(s) needed</span>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Job Description / Work Summary
                </label>
                <textarea
                  value={quickHireDraft.description || ''}
                  onChange={(e) => updateQuickHireDraft({ description: e.target.value })}
                  rows={3}
                  className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 focus:outline-none focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52]"
                  placeholder="Describe everyday duties (e.g. evening tea making, counter assistance, customer service)..."
                />
              </div>
            </div>
          )}

          {/* STEP 2: Salary & Payment */}
          {quickStep === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Salary & Payment Details</h2>
                <p className="text-xs text-[#718078]">
                  Clear wage information attracts workers 3x faster.
                </p>
              </div>

              {/* Salary Type */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Salary Model
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['FIXED', 'RANGE', 'NEGOTIABLE'] as SalaryType[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateQuickHireDraft({ salaryType: st })}
                      className={`p-2.5 rounded-xl border text-xs font-bold capitalize transition ${
                        quickHireDraft.salaryType === st
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {st.toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Payment Frequency
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['Daily', 'Weekly', 'Monthly', 'Hourly'] as PaymentFrequency[]).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => updateQuickHireDraft({ paymentFrequency: freq })}
                      className={`p-2 rounded-xl border text-xs font-semibold transition ${
                        quickHireDraft.paymentFrequency === freq
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Inputs */}
              {quickHireDraft.salaryType === 'FIXED' && (
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                    Amount (₹ INR) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#718078]">
                      ₹
                    </span>
                    <input
                      type="number"
                      value={quickHireDraft.salaryAmount || ''}
                      onChange={(e) => updateQuickHireDraft({ salaryAmount: e.target.value })}
                      placeholder="e.g. 450"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[#E1EAE5] text-sm font-bold text-[#17231D] focus:border-[#008C52] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {quickHireDraft.salaryType === 'RANGE' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                      Min Amount (₹) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={quickHireDraft.salaryMin || ''}
                      onChange={(e) => updateQuickHireDraft({ salaryMin: e.target.value })}
                      placeholder="350"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E1EAE5] text-sm font-bold text-[#17231D] focus:border-[#008C52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                      Max Amount (₹) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={quickHireDraft.salaryMax || ''}
                      onChange={(e) => updateQuickHireDraft({ salaryMax: e.target.value })}
                      placeholder="500"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E1EAE5] text-sm font-bold text-[#17231D] focus:border-[#008C52] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Benefits */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Perks & Benefits Provided
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {COMMON_BENEFITS.map((benefit) => {
                    const isChecked = (quickHireDraft.benefits || []).includes(benefit);
                    return (
                      <button
                        key={benefit}
                        type="button"
                        onClick={() => {
                          const current = quickHireDraft.benefits || [];
                          const updated = isChecked
                            ? current.filter((b) => b !== benefit)
                            : [...current, benefit];
                          updateQuickHireDraft({ benefits: updated });
                        }}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-medium text-left transition ${
                          isChecked
                            ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                            : 'bg-white border-[#E1EAE5] text-[#17231D]'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                            isChecked ? 'bg-[#008C52] text-white' : 'border border-[#718078]'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{benefit}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Working Schedule */}
          {quickStep === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Working Schedule</h2>
                <p className="text-xs text-[#718078]">
                  Specify days and shifts so matching candidates can plan their schedule.
                </p>
              </div>

              {/* Working Days */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#17231D]">
                    Working Days <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuickHireDraft({
                        workingDays:
                          quickHireDraft.workingDays?.length === 7
                            ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
                            : WEEK_DAYS,
                      })
                    }
                    className="text-[11px] text-[#008C52] font-bold"
                  >
                    {quickHireDraft.workingDays?.length === 7 ? 'Weekdays only' : 'Select all 7 days'}
                  </button>
                </div>
                <div className="flex gap-1.5 justify-between">
                  {WEEK_DAYS.map((day) => {
                    const isSelected = (quickHireDraft.workingDays || []).includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          const current = quickHireDraft.workingDays || [];
                          const updated = isSelected
                            ? current.filter((d) => d !== day)
                            : [...current, day];
                          updateQuickHireDraft({ workingDays: updated });
                        }}
                        className={`w-11 h-11 rounded-xl text-xs font-bold flex items-center justify-center border transition ${
                          isSelected
                            ? 'bg-[#008C52] border-[#008C52] text-white shadow-xs'
                            : 'bg-white border-[#E1EAE5] text-[#718078] hover:border-gray-400'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shift Type */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">Shift Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {SHIFT_TYPES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateQuickHireDraft({ shiftType: st })}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition ${
                        quickHireDraft.shiftType === st
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Start & End Times */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">Start Time</label>
                  <TextInput
                    value={quickHireDraft.startTime || '05:00 PM'}
                    onChange={(e) => updateQuickHireDraft({ startTime: e.target.value })}
                    placeholder="05:00 PM"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17231D] mb-1.5">End Time</label>
                  <TextInput
                    value={quickHireDraft.endTime || '10:00 PM'}
                    onChange={(e) => updateQuickHireDraft({ endTime: e.target.value })}
                    placeholder="10:00 PM"
                  />
                </div>
              </div>

              {/* Urgent Hiring Toggle */}
              <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-amber-900">Urgent Requirement</span>
                    <span className="text-[10px] bg-red-500 text-white font-black px-1.5 py-0.5 rounded-full uppercase">
                      Urgent
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Highlights with a badge and pushes to the top of worker home feed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateQuickHireDraft({ urgentHiring: !quickHireDraft.urgentHiring })
                  }
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    quickHireDraft.urgentHiring ? 'bg-amber-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform absolute top-0.5 ${
                      quickHireDraft.urgentHiring ? 'right-0.5' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Worker Requirements */}
          {quickStep === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Candidate Requirements</h2>
                <p className="text-xs text-[#718078]">
                  Keep qualifications practical to get maximum local applications.
                </p>
              </div>

              {/* Minimum Education */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Minimum Education
                </label>
                <div className="space-y-1.5">
                  {EDUCATION_OPTIONS.map((edu) => (
                    <button
                      key={edu}
                      type="button"
                      onClick={() => updateQuickHireDraft({ educationRequirement: edu })}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs font-medium flex items-center justify-between transition ${
                        quickHireDraft.educationRequirement === edu
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#17231D]'
                      }`}
                    >
                      <span>{edu}</span>
                      {quickHireDraft.educationRequirement === edu && (
                        <Check className="w-4 h-4 text-[#008C52]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Required */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Experience Level
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {EXPERIENCE_OPTIONS.map((exp) => (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => updateQuickHireDraft({ experienceRequirement: exp })}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition ${
                        quickHireDraft.experienceRequirement === exp
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {exp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Key Skills */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Skills Helpful for this Job
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {SKILL_SUGGESTIONS.map((skill) => {
                    const isSelected = (quickHireDraft.requiredSkills || []).includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => {
                          const current = quickHireDraft.requiredSkills || [];
                          const updated = isSelected
                            ? current.filter((s) => s !== skill)
                            : [...current, skill];
                          updateQuickHireDraft({ requiredSkills: updated });
                        }}
                        className={`text-xs px-3 py-1.5 rounded-full font-medium border transition ${
                          isSelected
                            ? 'bg-[#008C52] border-[#008C52] text-white'
                            : 'bg-white border-[#E1EAE5] text-[#17231D] hover:border-[#13A66A]'
                        }`}
                      >
                        {skill} {isSelected && '✓'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Languages */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Languages Spoken
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {LANGUAGES.map((lang) => {
                    const isSelected = (quickHireDraft.languages || []).includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => {
                          const current = quickHireDraft.languages || [];
                          const updated = isSelected
                            ? current.filter((l) => l !== lang)
                            : [...current, lang];
                          updateQuickHireDraft({ languages: updated });
                        }}
                        className={`text-xs px-3 py-1 rounded-full font-semibold border transition ${
                          isSelected
                            ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                            : 'bg-[#F7FAF8] border-[#E1EAE5] text-[#718078]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Location & Contact */}
          {quickStep === 5 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Location & Contact</h2>
                <p className="text-xs text-[#718078]">
                  Job seekers near your location will be notified immediately.
                </p>
              </div>

              {/* City / Area */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  City / Town <span className="text-red-500">*</span>
                </label>
                <TextInput
                  value={quickHireDraft.city || ''}
                  onChange={(e) => updateQuickHireDraft({ city: e.target.value })}
                  placeholder="e.g. Rasipuram, Tamil Nadu"
                />
              </div>

              {/* Exact Address / Landmark */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Shop / Workplace Address & Landmark
                </label>
                <textarea
                  value={quickHireDraft.fullAddress || ''}
                  onChange={(e) => updateQuickHireDraft({ fullAddress: e.target.value })}
                  rows={2}
                  className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 focus:outline-none focus:border-[#008C52]"
                  placeholder="e.g. Near New Bus Stand, Opp. Indian Bank, Kacheri Street..."
                />
              </div>

              {/* Search Radius */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  Notify Candidates Within
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {RADIUS_OPTIONS.map((radius) => (
                    <button
                      key={radius}
                      type="button"
                      onClick={() => updateQuickHireDraft({ searchRadius: radius })}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition ${
                        quickHireDraft.searchRadius === radius
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {radius}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Preference */}
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                  How should workers contact you?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'In-App Chat', label: 'Chat Only', icon: MessageSquare },
                    { id: 'Direct Call', label: 'Call Only', icon: Phone },
                    { id: 'Both', label: 'Both', icon: ShieldCheck },
                  ].map((cp) => {
                    const Icon = cp.icon;
                    return (
                      <button
                        key={cp.id}
                        type="button"
                        onClick={() =>
                          updateQuickHireDraft({
                            contactPreference: cp.id as 'In-App Chat' | 'Direct Call' | 'Both',
                          })
                        }
                        className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                          quickHireDraft.contactPreference === cp.id
                            ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                            : 'bg-white border-[#E1EAE5] text-[#718078]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{cp.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Final Review */}
          {quickStep === 6 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#17231D]">Review Your Job Post</h2>
                <p className="text-xs text-[#718078]">
                  Ensure all details are accurate before publishing or saving draft.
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
                      ? 'Your listing will go live immediately and appear at the top of candidate feeds.'
                      : 'You can save and preview drafts. Live candidate visibility unlocks once business verification is approved.'}
                  </div>
                </div>
              </div>

              {/* Review Card: Job Essentials */}
              <div className="p-4 rounded-2xl border border-[#E1EAE5] bg-white space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                      {quickHireDraft.category || 'Local Shop'}
                    </span>
                    <h3 className="text-base font-black text-[#17231D] mt-1">
                      {quickHireDraft.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setQuickStep(1)}
                    className="text-xs font-bold text-[#008C52] hover:underline"
                  >
                    Edit
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E1EAE5] text-xs">
                  <div>
                    <span className="text-[#718078]">Pay:</span>{' '}
                    <strong className="text-[#17231D]">
                      {quickHireDraft.salaryType === 'FIXED'
                        ? `₹${quickHireDraft.salaryAmount || '0'} / ${quickHireDraft.paymentFrequency}`
                        : quickHireDraft.salaryType === 'RANGE'
                        ? `₹${quickHireDraft.salaryMin}–₹${quickHireDraft.salaryMax} / ${quickHireDraft.paymentFrequency}`
                        : 'Negotiable'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#718078]">Vacancies:</span>{' '}
                    <strong className="text-[#17231D]">{quickHireDraft.vacancies || 1}</strong>
                  </div>
                  <div>
                    <span className="text-[#718078]">Timing:</span>{' '}
                    <strong className="text-[#17231D]">
                      {quickHireDraft.startTime} – {quickHireDraft.endTime}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#718078]">Location:</span>{' '}
                    <strong className="text-[#17231D]">{quickHireDraft.city}</strong>
                  </div>
                </div>

                {quickHireDraft.benefits && quickHireDraft.benefits.length > 0 && (
                  <div className="pt-2 border-t border-[#E1EAE5]">
                    <span className="text-[11px] font-bold text-[#718078] block mb-1">
                      Perks Provided:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {quickHireDraft.benefits.map((b) => (
                        <span
                          key={b}
                          className="text-[11px] bg-[#F1FAF5] text-[#006B40] px-2 py-0.5 rounded-md font-medium"
                        >
                          ✓ {b}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] p-4 flex items-center justify-between gap-3 max-w-2xl mx-auto">
          {quickStep < totalSteps ? (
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
