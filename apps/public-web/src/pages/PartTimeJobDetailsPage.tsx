import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Clock, School, ChevronDown } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { StickyBottomBar } from '../components/common/StickyBottomBar';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';

export const PartTimeJobDetailsPage: React.FC = () => {
  const navigate = useNavigate();

  const [institution, setInstitution] = useState('Sri Ramakrishna College');
  const [course, setCourse] = useState('B.Com / 2nd Year');
  const [timingSlot, setTimingSlot] = useState('Evening Shift (5:00 PM – 10:00 PM)');
  const [location, setLocation] = useState('Rasipuram, Nearby Areas');

  const handleContinue = () => {
    navigate('/profile-setup?type=part-time');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white overflow-x-hidden">
          <div className="w-full max-w-2xl mx-auto">
            {/* Top Back & Title Header */}
            <div className="flex items-center justify-between pt-1 pb-4 mb-5 border-b border-[#F1FAF5]">
              <button
                type="button"
                onClick={() => navigate('/worker/select-job-type')}
                className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition shrink-0"
                aria-label="Go back"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold text-[#006B40] bg-[#E7F6EE] px-3 py-1 rounded-full">
                Part-Time Setup
              </span>
              <div className="w-10 shrink-0" />
            </div>

            {/* Screen Titles */}
            <div className="space-y-1.5 mb-6">
              <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                Part Time Job Details
              </h1>
              <p className="text-xs sm:text-sm text-[#718078]">
                Tell us about your current education and availability to find part-time jobs.
              </p>
            </div>

            {/* Form Fields matching Screen 5 */}
            <div className="space-y-4">
              {/* College / School Name */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  College / School Name
                </label>
                <div className="relative">
                  <School className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. Sri Ramakrishna College"
                    className="w-full h-12 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none transition"
                  />
                </div>
              </div>

              {/* Course / Grade */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Course / Grade
                </label>
                <div className="relative">
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full h-12 px-4 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none appearance-none cursor-pointer transition"
                  >
                    <option value="B.Com / 2nd Year">B.Com / College Undergrad</option>
                    <option value="B.Sc / 1st Year">B.Sc / Science Stream</option>
                    <option value="B.E / Engineering">B.E / Engineering</option>
                    <option value="12th Standard / Higher Secondary">12th Standard</option>
                    <option value="Diploma Student">Diploma Student</option>
                    <option value="Non-Student / Part-Time Seeker">Non-Student / Part-Time Seeker</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#718078] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Preferred Working Hours */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Working Hours
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={timingSlot}
                    onChange={(e) => setTimingSlot(e.target.value)}
                    className="w-full h-12 pl-10 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none appearance-none cursor-pointer transition"
                  >
                    <option value="Evening Shift (5:00 PM – 10:00 PM)">Evening Shift (5:00 PM – 10:00 PM)</option>
                    <option value="Morning Shift (6:00 AM – 11:00 AM)">Morning Shift (6:00 AM – 11:00 AM)</option>
                    <option value="Afternoon Shift (1:00 PM – 6:00 PM)">Afternoon Shift (1:00 PM – 6:00 PM)</option>
                    <option value="Weekend Full Day">Weekend Full Day (Sat & Sun)</option>
                    <option value="Flexible Slots (Delivery / Logistics)">Flexible Slots (Delivery)</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#718078] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Location Preference */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Location Preference
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Rasipuram, Nearby Areas"
                    className="w-full h-12 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none transition"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Button */}
          <StickyBottomBar className="max-w-2xl mx-auto">
            <PrimaryButton fullWidth withArrow onClick={handleContinue}>
              Continue
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
