import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, MapPin, Check, ChevronDown } from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { StickyBottomBar } from '../components/common/StickyBottomBar';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';

const SKILLS_LIST = [
  'Python',
  'Java',
  'React',
  'Node.js',
  'SQL',
  'JavaScript',
  'Communication',
  'Marketing',
  'Management',
];

const WORK_PREFERENCES = ['On-site', 'Hybrid', 'Remote', 'Any'];

export const FullTimeJobDetailsPage: React.FC = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState('Software Developer');
  const [education, setEducation] = useState('B.E Computer Science');
  const [experience, setExperience] = useState('1–3 years');
  const [salary, setSalary] = useState('₹4.5 LPA – ₹7 LPA');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'React',
    'Node.js',
    'JavaScript',
  ]);
  const [location, setLocation] = useState('Coimbatore');
  const [workPreference, setWorkPreference] = useState('On-site');

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleContinue = () => {
    navigate('/profile-setup?type=full-time');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-6 sm:p-8 bg-white overflow-x-hidden">
          <div>
            {/* Top Back Button */}
            <div className="pt-2 pb-4">
              <button
                onClick={() => navigate('/worker/select-job-type')}
                className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* Screen Titles exactly matching Reference */}
            <div className="space-y-1 mb-6">
              <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                Full Time Job Details
              </h1>
              <p className="text-xs text-[#718078]">
                Tell us about your professional background to get better job matches.
              </p>
            </div>

            {/* Form Fields matching annotated Reference Image */}
            <div className="space-y-4">
              {/* Field 1: Preferred Role */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Role / Job Title
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Software Developer, Data Analyst"
                    className="w-full h-12 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52] outline-none transition"
                  />
                </div>
              </div>

              {/* Field 2: Education */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Field of Study / Education
                </label>
                <div className="relative">
                  <select
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full h-12 px-4 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none appearance-none cursor-pointer transition"
                  >
                    <option value="B.E Computer Science">B.E Computer Science</option>
                    <option value="B.Tech Information Technology">B.Tech Information Technology</option>
                    <option value="B.Sc Computer Science / IT">B.Sc Computer Science / IT</option>
                    <option value="MCA / M.Tech">MCA / M.Tech</option>
                    <option value="B.Com / BBA / MBA">B.Com / BBA / MBA</option>
                    <option value="Diploma / Other">Diploma / Other</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#718078] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Field 3: Experience */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Experience Level
                </label>
                <div className="relative">
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full h-12 px-4 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none appearance-none cursor-pointer transition"
                  >
                    <option value="Fresher / 0 years">Fresher / 0 years</option>
                    <option value="1–3 years">1–3 years</option>
                    <option value="3–5 years">3–5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#718078] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Field 4: Expected Salary */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Expected Salary (Optional)
                </label>
                <div className="relative">
                  <select
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="w-full h-12 px-4 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none appearance-none cursor-pointer transition"
                  >
                    <option value="₹2.5 LPA – ₹4 LPA">₹2.5 LPA – ₹4 LPA</option>
                    <option value="₹4.5 LPA – ₹7 LPA">₹4.5 LPA – ₹7 LPA</option>
                    <option value="₹7 LPA – ₹10 LPA">₹7 LPA – ₹10 LPA</option>
                    <option value="₹10+ LPA">₹10+ LPA</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#718078] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Field 5: Skills Pills (Multi-select) */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Skills (Select multiple)
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKILLS_LIST.map((skill) => {
                    const isSelected = selectedSkills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                          isSelected
                            ? 'bg-[#008C52] text-white shadow-xs'
                            : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5] hover:bg-gray-100'
                        }`}
                      >
                        {skill}
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 6: Preferred Location */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Preferred Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Coimbatore, Nearby Areas"
                    className="w-full h-12 pl-10 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none transition"
                  />
                </div>
              </div>

              {/* Field 7: Work Preference */}
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                  Work Preference
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {WORK_PREFERENCES.map((pref) => {
                    const isSelected = workPreference === pref;
                    return (
                      <button
                        type="button"
                        key={pref}
                        onClick={() => setWorkPreference(pref)}
                        className={`h-10 rounded-xl text-xs font-bold transition flex items-center justify-center ${
                          isSelected
                            ? 'border-2 border-[#008C52] bg-white text-[#008C52] shadow-xs'
                            : 'border border-[#E1EAE5] bg-[#F7FAF8] text-[#718078] hover:bg-gray-100'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Button */}
          <StickyBottomBar>
            <PrimaryButton fullWidth withArrow onClick={handleContinue}>
              Continue
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
