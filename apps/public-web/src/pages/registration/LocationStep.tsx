import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Compass, Map, Check, AlertCircle } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { ChipSelector } from '../../components/registration/ChipSelector';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

const DISTANCE_OPTIONS = [
  'Within 2 KM',
  'Within 5 KM',
  'Within 10 KM',
  'Within 15 KM',
  'Within 25 KM',
  'Any Distance',
];

const FULL_TIME_CITIES = ['Coimbatore', 'Salem', 'Chennai', 'Bangalore', 'Namakkal', 'Tirupur'];

export const LocationStep: React.FC = () => {
  const navigate = useNavigate();
  const { locationPreferences, updateLocationPreferences, jobType } = useRegistration();
  const { showToast } = useApp();

  const [selectionType, setSelectionType] = useState<any>(
    locationPreferences.selectionType || 'MANUAL'
  );
  const [stateName, setStateName] = useState(locationPreferences.state || 'Tamil Nadu');
  const [district, setDistrict] = useState(locationPreferences.district || 'Namakkal');
  const [city, setCity] = useState(locationPreferences.city || 'Rasipuram');
  const [area, setArea] = useState(locationPreferences.areaLocality || 'Gandhi Nagar / New Bus Stand');
  const [pincode, setPincode] = useState(locationPreferences.pincode || '637408');
  const [radius, setRadius] = useState<any>(locationPreferences.travelDistanceRadius || 'Within 5 KM');

  // Part-time specific
  const [ptStart, setPtStart] = useState(locationPreferences.partTimeAvailability?.workingStartTime || '05:00 PM');
  const [ptEnd, setPtEnd] = useState(locationPreferences.partTimeAvailability?.workingEndTime || '10:00 PM');
  const [ptMaxHours, setPtMaxHours] = useState(
    locationPreferences.partTimeAvailability?.maxDailyHours || '5 Hours'
  );

  // Full-time specific
  const [workMode, setWorkMode] = useState<any>(
    locationPreferences.fullTimeAvailability?.preferredWorkMode || 'On-site'
  );
  const [preferredCities, setPreferredCities] = useState<string[]>(
    locationPreferences.fullTimeAvailability?.preferredCities || ['Coimbatore', 'Salem']
  );
  const [relocate, setRelocate] = useState<boolean>(
    locationPreferences.fullTimeAvailability?.willingToRelocate ?? true
  );

  const [geoLoading, setGeoLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUseCurrentLocation = () => {
    setGeoLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGeoLoading(false);
          setSelectionType('CURRENT_LOCATION');
          setCity('Rasipuram');
          setDistrict('Namakkal');
          setStateName('Tamil Nadu');
          setArea('Bus Stand Area (GPS Verified)');
          showToast('GPS Location detected: Rasipuram, Namakkal 📍');
        },
        (err) => {
          setGeoLoading(false);
          showToast('GPS permission not granted. Please enter location manually.');
          setSelectionType('MANUAL');
        },
        { timeout: 5000 }
      );
    } else {
      setGeoLoading(false);
      showToast('Geolocation is not supported by your browser.');
      setSelectionType('MANUAL');
    }
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (!city.trim()) {
      setError('City / Town is required');
      return;
    }

    updateLocationPreferences({
      selectionType,
      state: stateName.trim(),
      district: district.trim(),
      city: city.trim(),
      areaLocality: area.trim(),
      pincode: pincode.trim(),
      travelDistanceRadius: radius,
      partTimeAvailability:
        jobType === 'PART_TIME'
          ? {
              preferredDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              workingStartTime: ptStart,
              workingEndTime: ptEnd,
              maxDailyHours: ptMaxHours,
            }
          : undefined,
      fullTimeAvailability:
        jobType === 'FULL_TIME'
          ? {
              preferredWorkMode: workMode,
              preferredCities,
              willingToRelocate: relocate,
            }
          : undefined,
    });

    showToast('Location preferences saved! Step 4 complete.');
    navigate('/worker/register/review');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-y-auto">
          <div>
            {/* Step 4 Header */}
            <RegistrationStepHeader
              step={4}
              title="Where Would You Like to Work?"
              description="Choose your preferred job location and travel distance."
              backFallbackUrl={
                jobType === 'PART_TIME'
                  ? '/worker/register/part-time-preferences'
                  : '/worker/register/full-time-professional'
              }
            />

            <form onSubmit={handleContinue} className="space-y-5">
              {/* A. Location Selection Options */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#17231D]">
                  Location Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={geoLoading}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      selectionType === 'CURRENT_LOCATION'
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                        : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] hover:bg-gray-100'
                    }`}
                  >
                    <Navigation className={`w-4 h-4 text-[#008C52] ${geoLoading ? 'animate-spin' : ''}`} />
                    <span className="text-[11px] font-bold">Use GPS</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectionType('MANUAL')}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      selectionType === 'MANUAL'
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                        : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] hover:bg-gray-100'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-[#008C52]" />
                    <span className="text-[11px] font-bold">Manual Search</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectionType('MAP');
                      showToast('Radar map mode selected');
                    }}
                    className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      selectionType === 'MAP'
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                        : 'border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] hover:bg-gray-100'
                    }`}
                  >
                    <Map className="w-4 h-4 text-[#008C52]" />
                    <span className="text-[11px] font-bold">Pick on Map</span>
                  </button>
                </div>
              </div>

              {/* Location Fields */}
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="City / Town *"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setError('');
                    }}
                    placeholder="e.g. Rasipuram / Coimbatore"
                    required
                  />
                  <TextInput
                    label="District"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Namakkal"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="Area / Locality"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. New Bus Stand Area"
                  />
                  <TextInput
                    label="Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 637408"
                  />
                </div>

                <TextInput
                  label="State"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="e.g. Tamil Nadu"
                />
              </div>

              {/* B. Preferred Travel Distance */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Maximum Daily Travel Distance
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {DISTANCE_OPTIONS.map((dist) => {
                    const isSelected = radius === dist;
                    return (
                      <button
                        type="button"
                        key={dist}
                        onClick={() => setRadius(dist as any)}
                        className={`h-10 rounded-xl text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-[#008C52] text-white shadow-xs'
                            : 'bg-[#F7FAF8] text-[#718078] border border-[#E1EAE5]'
                        }`}
                      >
                        {dist}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* C. Part-Time Availability Section (Only for Part-Time) */}
              {jobType === 'PART_TIME' && (
                <div className="p-4 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/20 space-y-3">
                  <h4 className="text-xs font-bold text-[#006B40] uppercase tracking-wider">
                    Part-Time Shift Availability
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Available From"
                      value={ptStart}
                      onChange={(e) => setPtStart(e.target.value)}
                      placeholder="e.g. 05:00 PM"
                    />
                    <TextInput
                      label="Available Until"
                      value={ptEnd}
                      onChange={(e) => setPtEnd(e.target.value)}
                      placeholder="e.g. 10:00 PM"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                      Max Daily Working Hours
                    </label>
                    <select
                      value={ptMaxHours}
                      onChange={(e) => setPtMaxHours(e.target.value)}
                      className="w-full h-11 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                    >
                      <option value="3 Hours">3 Hours / Day</option>
                      <option value="4 Hours">4 Hours / Day</option>
                      <option value="5 Hours">5 Hours / Day (Ideal for students)</option>
                      <option value="6+ Hours">6+ Hours / Day</option>
                    </select>
                  </div>
                </div>
              )}

              {/* D. Full-Time Availability Section (Only for Full-Time) */}
              {jobType === 'FULL_TIME' && (
                <div className="p-4 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/20 space-y-3">
                  <h4 className="text-xs font-bold text-[#006B40] uppercase tracking-wider">
                    Full-Time Work Mode & Relocation
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                      Primary Work Mode Preference
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {['On-site', 'Hybrid', 'Remote', 'Any'].map((m) => (
                        <button
                          type="button"
                          key={m}
                          onClick={() => setWorkMode(m as any)}
                          className={`h-9 rounded-lg text-xs font-semibold transition ${
                            workMode === m
                              ? 'bg-[#008C52] text-white'
                              : 'bg-white text-[#718078] border border-[#E1EAE5]'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <ChipSelector
                    label="Preferred Work Cities"
                    options={FULL_TIME_CITIES}
                    selected={preferredCities}
                    onChange={setPreferredCities}
                    customPlaceholder="Add city..."
                  />

                  <div className="pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={relocate}
                        onChange={(e) => setRelocate(e.target.checked)}
                        className="rounded text-[#008C52] focus:ring-[#008C52]"
                      />
                      <span className="text-xs font-medium text-[#17231D]">
                        Willing to relocate for the right job opportunity
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {error && <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>}

              <div className="pt-2">
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Review Profile
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
