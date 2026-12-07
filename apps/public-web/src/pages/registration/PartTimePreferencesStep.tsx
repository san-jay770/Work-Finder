import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Calendar, DollarSign, Store, Coffee, ShoppingBag, Truck, ChevronDown, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { TextInput } from '../../components/common/TextInput';
import { ChipSelector } from '../../components/registration/ChipSelector';
import { MultiSelectDropdown } from '../../components/registration/MultiSelectDropdown';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

const CATEGORY_ROLE_MAP: { [key: string]: string[] } = {
  'Tea Shop': ['Shop Assistant', 'Cashier', 'Cleaning Assistant', 'Counter Staff', 'Tea Master Helper'],
  'Hotel / Restaurant': ['Server', 'Kitchen Assistant', 'Cashier', 'Packing Staff', 'Table Cleaner'],
  'Supermarket': ['Cashier', 'Sales Assistant', 'Billing Staff', 'Stock Assistant', 'Shelf Arranger'],
  'Retail Shop': ['Sales Associate', 'Billing Counter', 'Garment Folding Staff', 'Helper'],
  'Delivery': ['Delivery Executive', 'Packing Assistant', 'Bicycle Courier'],
  'Warehouse': ['Order Sorter', 'Carton Loader', 'Barcode Scanner'],
  'Petrol Bunk': ['Fuel Dispenser', 'Night Cashier'],
  'Office Assistant': ['Document Runner', 'Data Entry Helper', 'Tea Service'],
  'Data Entry': ['Data Entry Operator', 'Typist'],
  'Customer Support': ['Telecaller', 'Tamil Voice Support'],
  'Packing': ['Goods Packer', 'Labeling Assistant'],
};

const ALL_CATEGORIES = [
  'Tea Shop',
  'Hotel / Restaurant',
  'Supermarket',
  'Retail Shop',
  'Delivery',
  'Warehouse',
  'Petrol Bunk',
  'Office Assistant',
  'Data Entry',
  'Customer Support',
  'Packing',
];

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const PartTimePreferencesStep: React.FC = () => {
  const navigate = useNavigate();
  const { partTimePreferences, updatePartTimePreferences } = useRegistration();
  const { showToast } = useApp();

  // State
  const [categories, setCategories] = useState<string[]>(
    partTimePreferences.jobCategories || ['Tea Shop', 'Supermarket', 'Hotel / Restaurant']
  );
  const [preferredRole, setPreferredRole] = useState(partTimePreferences.preferredRole || 'Shop Assistant');
  const [customRole, setCustomRole] = useState(partTimePreferences.customRole || '');

  const [salaryFrequency, setSalaryFrequency] = useState<'Per Hour' | 'Per Day' | 'Per Week' | 'Per Month'>(
    partTimePreferences.salaryFrequency || 'Per Day'
  );
  const [salaryMin, setSalaryMin] = useState(partTimePreferences.expectedSalaryMin || '350');
  const [salaryMax, setSalaryMax] = useState(partTimePreferences.expectedSalaryMax || '500');

  const [hoursType, setHoursType] = useState<any>(partTimePreferences.workingHoursType || 'Evening');
  const [customStartTime, setCustomStartTime] = useState(partTimePreferences.customStartTime || '05:00 PM');
  const [customEndTime, setCustomEndTime] = useState(partTimePreferences.customEndTime || '10:00 PM');

  const [days, setDays] = useState<string[]>(
    partTimePreferences.availableDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  );

  const [expLevel, setExpLevel] = useState<any>(partTimePreferences.experienceLevel || 'Less than 6 Months');
  const [joining, setJoining] = useState<any>(partTimePreferences.joiningAvailability || 'Immediate Joining');

  const [error, setError] = useState('');

  // Collect available roles based on selected categories (with fallback list)
  const categoryRoles = Array.from(
    new Set(categories.flatMap((cat) => CATEGORY_ROLE_MAP[cat] || []))
  );
  const allFallbackRoles = Array.from(new Set(Object.values(CATEGORY_ROLE_MAP).flat()));
  const roleOptions = categoryRoles.length > 0 ? categoryRoles : allFallbackRoles;

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (categories.length === 0) {
      setError('Please select at least one preferred category.');
      return;
    }

    if ((!preferredRole || preferredRole === '__CUSTOM__') && !customRole.trim()) {
      setError('Please choose or enter your preferred job role.');
      return;
    }

    if (days.length === 0) {
      setError('Please select at least one available working day.');
      return;
    }

    updatePartTimePreferences({
      jobCategories: categories,
      preferredRole: customRole ? customRole.trim() : preferredRole,
      customRole: customRole.trim() || undefined,
      salaryFrequency,
      expectedSalaryMin: salaryMin,
      expectedSalaryMax: salaryMax,
      workingHoursType: hoursType,
      customStartTime: hoursType === 'Custom Timing' ? customStartTime : undefined,
      customEndTime: hoursType === 'Custom Timing' ? customEndTime : undefined,
      availableDays: days,
      experienceLevel: expLevel,
      joiningAvailability: joining,
    });

    showToast('Preferences saved! Step 3 complete.');
    navigate('/worker/register/location');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white overflow-x-hidden">
          <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col">
            {/* Step 3 Header */}
            <RegistrationStepHeader
              step={3}
              title="What Kind of Part-Time Work Are You Looking For?"
              description="Tell us your job preferences so we can show relevant local opportunities."
              backFallbackUrl="/worker/register/education"
            />

            <form onSubmit={handleContinue} className="flex-1 flex flex-col gap-5">
              {/* A. Preferred Job Categories (Multi-Select Dropdown) */}
              <MultiSelectDropdown
                label="Preferred Job Categories (Select multiple)"
                placeholder="Select preferred job categories"
                options={ALL_CATEGORIES}
                selected={categories}
                onChange={(newCats) => {
                  setCategories(newCats);
                  setError('');
                }}
                customPlaceholder="Add other category..."
                required
              />

              {/* B. Preferred Job Role (Dropdown) */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-[#17231D]">
                  Preferred Job Role *
                </label>
                <select
                  value={
                    preferredRole === '__CUSTOM__' || (customRole && !roleOptions.includes(preferredRole))
                      ? '__CUSTOM__'
                      : roleOptions.includes(preferredRole)
                      ? preferredRole
                      : ''
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    setError('');
                    if (val === '__CUSTOM__') {
                      setPreferredRole('__CUSTOM__');
                    } else {
                      setPreferredRole(val);
                      setCustomRole('');
                    }
                  }}
                  className="w-full h-12 px-3.5 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                >
                  <option value="" disabled>
                    Select preferred job role
                  </option>
                  {roleOptions.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                  <option value="__CUSTOM__">Other (Enter Custom Role)</option>
                </select>

                {(preferredRole === '__CUSTOM__' || Boolean(customRole)) && (
                  <TextInput
                    placeholder="Enter custom job role (e.g. Night Cashier)"
                    value={customRole}
                    onChange={(e) => {
                      setCustomRole(e.target.value);
                      setError('');
                    }}
                  />
                )}
              </div>

              {/* C. Expected Salary (No outer box, dropdown frequency, stacked Min & Target) */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    What is your expected salary?
                  </label>
                  <select
                    value={salaryFrequency}
                    onChange={(e) => setSalaryFrequency(e.target.value as any)}
                    className="w-full h-12 px-3.5 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                  >
                    <option value="Per Hour">Per Hour</option>
                    <option value="Per Day">Per Day</option>
                    <option value="Per Week">Per Week</option>
                    <option value="Per Month">Per Month</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Minimum (₹)
                  </label>
                  <input
                    type="number"
                    value={salaryMin}
                    onChange={(e) => setSalaryMin(e.target.value)}
                    placeholder="e.g. 350"
                    className="w-full h-12 px-3.5 text-xs font-bold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Target / Max (₹)
                  </label>
                  <input
                    type="number"
                    value={salaryMax}
                    onChange={(e) => setSalaryMax(e.target.value)}
                    placeholder="e.g. 500"
                    className="w-full h-12 px-3.5 text-xs font-bold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                  />
                </div>
              </div>

              {/* D. Preferred Working Hours (Dropdown) */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                    Preferred Working Hours
                  </label>
                  <select
                    value={hoursType}
                    onChange={(e) => setHoursType(e.target.value as any)}
                    className="w-full h-12 px-3.5 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                  >
                    <option value="Morning">Morning (6 AM - 12 PM)</option>
                    <option value="Afternoon">Afternoon (12 PM - 5 PM)</option>
                    <option value="Evening">Evening (5 PM - 10 PM)</option>
                    <option value="Night">Night Shift</option>
                    <option value="Flexible">Flexible</option>
                    <option value="Custom Timing">Custom Timing</option>
                  </select>
                </div>

                {hoursType === 'Custom Timing' && (
                  <div className="space-y-3">
                    <TextInput
                      label="Start Time"
                      value={customStartTime}
                      onChange={(e) => setCustomStartTime(e.target.value)}
                      placeholder="e.g. 5:00 PM"
                    />
                    <TextInput
                      label="End Time"
                      value={customEndTime}
                      onChange={(e) => setCustomEndTime(e.target.value)}
                      placeholder="e.g. 10:00 PM"
                    />
                  </div>
                )}
              </div>

              {/* E. Available Days */}
              <ChipSelector
                label="Available Days in the Week"
                options={DAYS_OF_WEEK}
                selected={days}
                onChange={setDays}
                allowCustom={false}
                required
              />

              {/* F. Work Experience (No Experience Details box) */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Previous Work Experience
                </label>
                <select
                  value={expLevel}
                  onChange={(e) => setExpLevel(e.target.value as any)}
                  className="w-full h-12 px-3.5 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                >
                  <option value="No Experience">No Experience (Fresher Welcome)</option>
                  <option value="Less than 6 Months">Less than 6 Months</option>
                  <option value="6 Months – 1 Year">6 Months – 1 Year</option>
                  <option value="1–2 Years">1–2 Years</option>
                  <option value="More than 2 Years">More than 2 Years</option>
                </select>
              </div>

              {/* G. Joining Availability (Dropdown) */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Joining Availability
                </label>
                <select
                  value={joining}
                  onChange={(e) => setJoining(e.target.value as any)}
                  className="w-full h-12 px-3.5 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] outline-none transition focus:bg-white focus:border-[#008C52]"
                >
                  <option value="Immediate Joining">Immediate</option>
                  <option value="Within 1 Week">Within 1 Week</option>
                  <option value="Within 15 Days">Within 15 Days</option>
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
