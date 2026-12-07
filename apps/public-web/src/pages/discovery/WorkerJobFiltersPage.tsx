import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  RotateCcw,
  Check,
  DollarSign,
  MapPin,
  Clock,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { useDiscovery } from '../../context/DiscoveryContext';
import { useJob } from '../../context/JobContext';
import { filterAndRankJobs } from '../../services/jobDiscoveryService';
import { EmploymentType, PaymentFrequency } from '../../types';

const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-Time',
  'Part-Time',
  'Internship',
  'Contract',
  'Temporary',
  'Freelance',
];

const JOB_CATEGORIES = [
  'Retail Store',
  'Restaurant & Cafe',
  'Tea Stall',
  'Supermarket & Grocery',
  'Delivery & Logistics',
  'Warehouse',
  'IT and Software',
  'Marketing & Growth',
  'Management & Operations',
  'Finance & Accounting',
  'Customer Support',
  'Manufacturing',
  'Other',
];

const PAYMENT_FREQUENCIES: PaymentFrequency[] = [
  'Daily',
  'Monthly',
  'Hourly',
  'Weekly',
  'Annual CTC',
  'Project',
  'Task',
];

const DISTANCE_OPTIONS = [
  { label: 'Within 2 KM', value: 2 },
  { label: 'Within 5 KM', value: 5 },
  { label: 'Within 10 KM', value: 10 },
  { label: 'Within 15 KM', value: 15 },
  { label: 'Within 25 KM', value: 25 },
  { label: 'Any Distance', value: 9999 },
];

const EXPERIENCE_OPTIONS = [
  'No Experience',
  'Fresher',
  'Less than 1 Year',
  '1–3 Years',
  '3–5 Years',
  '5–10 Years',
  '10+ Years',
];

const EDUCATION_OPTIONS = [
  'No Qualification Required',
  '10th Standard',
  '12th Standard',
  'Diploma',
  'Undergraduate',
  'Graduate',
  'Postgraduate',
];

const SCHEDULE_OPTIONS = [
  'Morning',
  'Afternoon',
  'Evening',
  'Night',
  'Flexible',
  'Custom Schedule',
];

const WORK_MODE_OPTIONS: ('On-site' | 'Remote' | 'Hybrid')[] = [
  'On-site',
  'Remote',
  'Hybrid',
];

export const WorkerJobFiltersPage: React.FC = () => {
  const navigate = useNavigate();
  const { allJobs } = useJob();
  const {
    filters,
    setFilters,
    resetFilters,
    activeFilterCount,
    currentLocation,
  } = useDiscovery();

  // Local draft state for filters
  const [draftFilters, setDraftFilters] = useState(filters);

  // Toggle multi-select array helper
  const toggleArrayItem = <T extends string | number>(
    arr: T[] | undefined,
    item: T
  ): T[] => {
    const list = arr || [];
    return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
  };

  // Preview match count with current draft filters
  const previewCount = filterAndRankJobs(allJobs, {
    ...draftFilters,
    latitude: currentLocation.latitude,
    longitude: currentLocation.longitude,
  }).length;

  const handleApply = () => {
    setFilters(draftFilters);
    navigate('/worker/search');
  };

  const handleReset = () => {
    resetFilters();
    setDraftFilters({
      query: '',
      employmentTypes: [],
      categories: [],
      salaryFrequency: undefined,
      salaryMin: undefined,
      salaryMax: undefined,
      experienceLevels: [],
      educationLevels: [],
      schedules: [],
      workModes: [],
      verifiedOnly: false,
      sortBy: 'relevance',
      radiusKm: 5,
    });
  };

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-white">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E1EAE5] px-4 sm:px-6 py-3 flex items-center justify-between gap-2 shadow-[0_2px_10px_rgba(20,50,35,0.04)]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/worker/search')}
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base font-black text-[#17231D]">Filter Jobs</h1>
              <p className="text-[11px] text-[#718078]">
                {activeFilterCount} filter{activeFilterCount === 1 ? '' : 's'} active
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-red-50 transition shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        </header>

        {/* Filter Scrollable Form */}
        <div className="flex-1 p-4 sm:p-6 space-y-6 text-xs">
          {/* A. Employment Type */}
          <div>
            <label className="block text-xs font-bold text-[#17231D] mb-2 flex items-center justify-between">
              <span>Employment Type</span>
              {draftFilters.employmentTypes && draftFilters.employmentTypes.length > 0 && (
                <span className="text-[11px] text-[#008C52] font-semibold">
                  {draftFilters.employmentTypes.length} selected
                </span>
              )}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {EMPLOYMENT_TYPES.map((type) => {
                const isSelected = draftFilters.employmentTypes?.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        employmentTypes: toggleArrayItem(prev.employmentTypes, type),
                      }))
                    }
                    className={`p-2.5 rounded-xl border font-bold text-left flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                        : 'bg-white border-[#E1EAE5] text-[#17231D] hover:border-gray-400'
                    }`}
                  >
                    <span>{type}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#008C52]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* B. Job Category */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <label className="block text-xs font-bold text-[#17231D] mb-2 flex items-center justify-between">
              <span>Job Category</span>
              {draftFilters.categories && draftFilters.categories.length > 0 && (
                <span className="text-[11px] text-[#008C52] font-semibold">
                  {draftFilters.categories.length} selected
                </span>
              )}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {JOB_CATEGORIES.map((cat) => {
                const isSelected = draftFilters.categories?.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        categories: toggleArrayItem(prev.categories, cat),
                      }))
                    }
                    className={`px-3 py-1.5 rounded-full font-semibold border transition ${
                      isSelected
                        ? 'bg-[#008C52] border-[#008C52] text-white shadow-xs'
                        : 'bg-[#F7FAF8] border-[#E1EAE5] text-[#17231D] hover:border-[#13A66A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* C. Salary Filter */}
          <div className="pt-4 border-t border-[#E1EAE5] space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Salary Payment Frequency
              </label>
              <p className="text-[11px] text-[#718078] mb-2">
                Filter salaries accurately by matching pay period (e.g. Daily wages vs Annual CTC).
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PAYMENT_FREQUENCIES.map((freq) => {
                  const isSelected = draftFilters.salaryFrequency === freq;
                  return (
                    <button
                      key={freq}
                      type="button"
                      onClick={() =>
                        setDraftFilters((prev) => ({
                          ...prev,
                          salaryFrequency: isSelected ? undefined : freq,
                        }))
                      }
                      className={`p-2 rounded-xl border text-center font-bold transition ${
                        isSelected
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      {freq}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Min / Max Salary range */}
            {draftFilters.salaryFrequency && (
              <div className="grid grid-cols-2 gap-3 p-3 bg-[#F1FAF5] rounded-2xl border border-[#13A66A]/20 animate-fadeIn">
                <div>
                  <label className="block text-[11px] font-bold text-[#006B40] mb-1">
                    Min Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={draftFilters.salaryMin || ''}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        salaryMin: e.target.value ? Number(e.target.value) : undefined,
                      }))
                    }
                    placeholder="e.g. 300"
                    className="w-full p-2 bg-white rounded-lg border border-[#E1EAE5] font-bold text-[#17231D]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#006B40] mb-1">
                    Max Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={draftFilters.salaryMax || ''}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        salaryMax: e.target.value ? Number(e.target.value) : undefined,
                      }))
                    }
                    placeholder="e.g. 600"
                    className="w-full p-2 bg-white rounded-lg border border-[#E1EAE5] font-bold text-[#17231D]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* D. Distance Filter */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-[#17231D]">
                Search Radius
              </label>
              <span className="text-[11px] text-[#008C52] font-semibold">
                Near {currentLocation.name.split(',')[0]}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DISTANCE_OPTIONS.map((opt) => {
                const isSelected = draftFilters.radiusKm === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({ ...prev, radiusKm: opt.value }))
                    }
                    className={`p-2.5 rounded-xl border text-center font-bold transition ${
                      isSelected
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                        : 'bg-white border-[#E1EAE5] text-[#718078]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* E. Experience Filter */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <label className="block text-xs font-bold text-[#17231D] mb-2">
              Experience Level
            </label>
            <div className="grid grid-cols-2 gap-2">
              {EXPERIENCE_OPTIONS.map((exp) => {
                const isSelected = draftFilters.experienceLevels?.includes(exp);
                return (
                  <button
                    key={exp}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        experienceLevels: toggleArrayItem(prev.experienceLevels, exp),
                      }))
                    }
                    className={`p-2.5 rounded-xl border text-left font-semibold flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                        : 'bg-white border-[#E1EAE5] text-[#17231D]'
                    }`}
                  >
                    <span>{exp}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#008C52]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* F. Education Filter */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <label className="block text-xs font-bold text-[#17231D] mb-2">
              Education Level
            </label>
            <div className="grid grid-cols-2 gap-2">
              {EDUCATION_OPTIONS.map((edu) => {
                const isSelected = draftFilters.educationLevels?.includes(edu);
                return (
                  <button
                    key={edu}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        educationLevels: toggleArrayItem(prev.educationLevels, edu),
                      }))
                    }
                    className={`p-2.5 rounded-xl border text-left font-semibold flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                        : 'bg-white border-[#E1EAE5] text-[#17231D]'
                    }`}
                  >
                    <span>{edu}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#008C52]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* G. Working Schedule */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <label className="block text-xs font-bold text-[#17231D] mb-2">
              Shift & Schedule
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SCHEDULE_OPTIONS.map((sched) => {
                const isSelected = draftFilters.schedules?.includes(sched);
                return (
                  <button
                    key={sched}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        schedules: toggleArrayItem(prev.schedules, sched),
                      }))
                    }
                    className={`p-2.5 rounded-xl border text-center font-semibold transition ${
                      isSelected
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                        : 'bg-white border-[#E1EAE5] text-[#718078]'
                    }`}
                  >
                    {sched}
                  </button>
                );
              })}
            </div>
          </div>

          {/* H. Work Mode */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <label className="block text-xs font-bold text-[#17231D] mb-2">
              Work Mode
            </label>
            <div className="grid grid-cols-1 xs:grid-cols-3 gap-2">
              {WORK_MODE_OPTIONS.map((mode) => {
                const isSelected = draftFilters.workModes?.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        workModes: toggleArrayItem(prev.workModes, mode),
                      }))
                    }
                    className={`p-2.5 rounded-xl border text-center font-bold transition ${
                      isSelected
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                        : 'bg-white border-[#E1EAE5] text-[#718078]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* I. Verified Employers Only Toggle */}
          <div className="pt-4 border-t border-[#E1EAE5]">
            <div className="p-3.5 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#008C52] shrink-0" />
                <div>
                  <span className="block font-bold text-[#17231D]">
                    Show Verified Employers Only
                  </span>
                  <span className="text-[11px] text-[#718078]">
                    Filter for businesses with approved documentation
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={draftFilters.verifiedOnly || false}
                onChange={(e) =>
                  setDraftFilters((prev) => ({ ...prev, verifiedOnly: e.target.checked }))
                }
                className="w-5 h-5 accent-[#008C52]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="mt-auto sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] p-4 sm:px-6 flex items-center justify-between gap-3 w-full">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-3 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078] hover:bg-gray-50 transition"
          >
            Reset All
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="flex-1 py-3 px-4 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#006B40] transition shadow-md"
          >
            <span>Show Results ({previewCount} Jobs)</span>
          </button>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
