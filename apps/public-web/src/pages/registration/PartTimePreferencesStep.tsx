import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Calendar, DollarSign, Store, Coffee, ShoppingBag, Truck, ChevronDown, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { ChipSelector } from '../../components/registration/ChipSelector';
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
  const [negotiable, setNegotiable] = useState(partTimePreferences.salaryNegotiable ?? true);

  const [hoursType, setHoursType] = useState<any>(partTimePreferences.workingHoursType || 'Evening');
  const [customStartTime, setCustomStartTime] = useState(partTimePreferences.customStartTime || '05:00 PM');
  const [customEndTime, setCustomEndTime] = useState(partTimePreferences.customEndTime || '10:00 PM');

  const [days, setDays] = useState<string[]>(
    partTimePreferences.availableDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  );

  const [expLevel, setExpLevel] = useState<any>(partTimePreferences.experienceLevel || 'Less than 6 Months');
  const [expDesc, setExpDesc] = useState(partTimePreferences.experienceDescription || '');
  const [joining, setJoining] = useState<any>(partTimePreferences.joiningAvailability || 'Immediate Joining');

  const [error, setError] = useState('');

  // Collect available roles based on selected categories
  const suggestedRoles = Array.from(
    new Set(categories.flatMap((cat) => CATEGORY_ROLE_MAP[cat] || []))
  );

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (categories.length === 0) {
      setError('Please select at least one preferred category.');
      return;
    }

    if (!preferredRole && !customRole) {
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
      salaryNegotiable: negotiable,
      workingHoursType: hoursType,
      customStartTime: hoursType === 'Custom Timing' ? customStartTime : undefined,
      customEndTime: hoursType === 'Custom Timing' ? customEndTime : undefined,
      availableDays: days,
      experienceLevel: expLevel,
      experienceDescription: expDesc.trim() || undefined,
      joiningAvailability: joining,
    });

    showToast('Preferences saved! Step 3 complete.');
    navigate('/worker/register/location');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-y-auto">
          <div>
            {/* Step 3 Header */}
            <RegistrationStepHeader
              step={3}
              title="What Kind of Part-Time Work Are You Looking For?"
              description="Tell us your job preferences so we can show relevant local opportunities."
              backFallbackUrl="/worker/register/education"
            />

            <form onSubmit={handleContinue} className="space-y-5">
              {/* A. Preferred Job Categories */}
              <ChipSelector
                label="Preferred Job Categories (Select multiple)"
                options={ALL_CATEGORIES}
                selected={categories}
                onChange={(newCats) => {
                  setCategories(newCats);
                  setError('');
                }}
                required
              />

              {/* B. Preferred Job Role */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Job Role *
                </label>
                {suggestedRoles.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {suggestedRoles.slice(0, 8).map((role) => (
                      <button
                        type="button"
                        key={role}
                        onClick={() => {
                          setPreferredRole(role);
                          setCustomRole('');
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                          preferredRole === role && !customRole
                            ? 'bg-[#008C52] text-white font-bold'
                            : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5]'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                )}
                <TextInput
                  placeholder="Or type a custom job role (e.g. Night Cashier)"
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                />
              </div>

              {/* C. Expected Salary with Clear Frequency Labeling */}
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                <label className="block text-xs font-bold text-[#17231D]">
                  What is your expected salary?
                </label>

                {/* Frequency selector */}
                <div className="grid grid-cols-4 gap-1.5">
                  {(['Per Hour', 'Per Day', 'Per Week', 'Per Month'] as const).map((freq) => (
                    <button
                      type="button"
                      key={freq}
                      onClick={() => setSalaryFrequency(freq)}
                      className={`h-9 rounded-lg text-xs font-semibold transition ${
                        salaryFrequency === freq
                          ? 'bg-[#008C52] text-white'
                          : 'bg-white text-[#718078] border border-[#E1EAE5]'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>

                {/* Min & Max inputs */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[11px] text-[#718078] font-medium block mb-1">
                      Minimum (₹)
                    </span>
                    <input
                      type="number"
                      value={salaryMin}
                      onChange={(e) => setSalaryMin(e.target.value)}
                      placeholder="e.g. 350"
                      className="w-full h-11 px-3 text-xs font-bold rounded-xl border border-[#E1EAE5] bg-white outline-none focus:border-[#008C52]"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#718078] font-medium block mb-1">
                      Target / Max (₹)
                    </span>
                    <input
                      type="number"
                      value={salaryMax}
                      onChange={(e) => setSalaryMax(e.target.value)}
                      placeholder="e.g. 500"
                      className="w-full h-11 px-3 text-xs font-bold rounded-xl border border-[#E1EAE5] bg-white outline-none focus:border-[#008C52]"
                    />
                  </div>
                </div>

                {/* Pre-suggested quick ranges */}
                <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                  <span className="text-[#718078] self-center">Quick pick:</span>
                  {[
                    { label: '₹200–₹300 / Day', min: '200', max: '300' },
                    { label: '₹300–₹500 / Day', min: '300', max: '500' },
                    { label: '₹500–₹700 / Day', min: '500', max: '700' },
                  ].map((pill) => (
                    <button
                      type="button"
                      key={pill.label}
                      onClick={() => {
                        setSalaryFrequency('Per Day');
                        setSalaryMin(pill.min);
                        setSalaryMax(pill.max);
                      }}
                      className="px-2 py-0.5 rounded-full bg-white border border-[#E1EAE5] text-[#006B40] font-semibold hover:border-[#008C52]"
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                <label className="flex items-center gap-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={negotiable}
                    onChange={(e) => setNegotiable(e.target.checked)}
                    className="rounded text-[#008C52] focus:ring-[#008C52]"
                  />
                  <span className="text-xs text-[#718078]">Salary is negotiable based on shift hours</span>
                </label>
              </div>

              {/* D. Preferred Working Hours */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Working Hours
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {[
                    'Morning (6 AM - 12 PM)',
                    'Afternoon (12 PM - 5 PM)',
                    'Evening (5 PM - 10 PM)',
                    'Night Shift',
                    'Flexible',
                    'Custom Timing',
                  ].map((slot) => {
                    const key = slot.split(' ')[0];
                    const isSelected = hoursType === key || (key === 'Custom' && hoursType === 'Custom Timing');
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setHoursType(key === 'Custom' ? 'Custom Timing' : key)}
                        className={`p-2 rounded-xl text-left border text-xs font-semibold transition ${
                          isSelected
                            ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                            : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                {hoursType === 'Custom Timing' && (
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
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

              {/* F. Work Experience */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Previous Work Experience
                </label>
                <select
                  value={expLevel}
                  onChange={(e) => setExpLevel(e.target.value as any)}
                  className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                >
                  <option value="No Experience">No Experience (Fresher Welcome)</option>
                  <option value="Less than 6 Months">Less than 6 Months</option>
                  <option value="6 Months – 1 Year">6 Months – 1 Year</option>
                  <option value="1–2 Years">1–2 Years</option>
                  <option value="More than 2 Years">More than 2 Years</option>
                </select>

                {expLevel !== 'No Experience' && (
                  <div className="mt-2">
                    <TextInput
                      label="Experience Details (Optional)"
                      value={expDesc}
                      onChange={(e) => setExpDesc(e.target.value)}
                      placeholder="e.g. Worked at grocery billing desk during summer holidays"
                    />
                  </div>
                )}
              </div>

              {/* G. Joining Availability */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Joining Availability
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['Immediate Joining', 'Within 1 Week', 'Within 15 Days', 'Flexible'].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setJoining(item as any)}
                      className={`h-10 rounded-xl text-xs font-semibold transition ${
                        joining === item
                          ? 'bg-[#008C52] text-white'
                          : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5]'
                      }`}
                    >
                      {item.replace(' Joining', '')}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>}

              <div className="pt-2">
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Location & Availability
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
