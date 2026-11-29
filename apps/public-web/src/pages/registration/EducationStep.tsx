import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { School, GraduationCap, Award, Briefcase, ChevronDown, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { RegistrationStepHeader } from '../../components/registration/RegistrationStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { ChipSelector } from '../../components/registration/ChipSelector';
import { useRegistration } from '../../context/RegistrationContext';
import { EducationCategory } from '../../types';
import { useApp } from '../../context/AppContext';

export const EducationStep: React.FC = () => {
  const navigate = useNavigate();
  const { education, updateEducation, jobType } = useRegistration();
  const { showToast } = useApp();

  const [category, setCategory] = useState<EducationCategory>(education.category || 'COLLEGE_STUDENT');

  // Option A: School state
  const [schoolName, setSchoolName] = useState(education.school?.schoolName || 'Government Boys Higher Secondary School');
  const [schoolLocation, setSchoolLocation] = useState(education.school?.schoolLocation || 'Rasipuram');
  const [standard, setStandard] = useState(education.school?.currentStandard || '12th');
  const [group, setGroup] = useState(education.school?.groupStream || 'Commerce');
  const [schoolHours, setSchoolHours] = useState(education.school?.schoolWorkingHours || '8:45 AM – 4:15 PM');

  // Option B: College state
  const [collegeName, setCollegeName] = useState(
    education.college?.collegeName || 'Sri Ramakrishna College of Arts & Science'
  );
  const [institutionType, setInstitutionType] = useState(
    education.college?.institutionType || 'Arts and Science College'
  );
  const [degree, setDegree] = useState(education.college?.degree || 'B.Com');
  const [department, setDepartment] = useState(education.college?.department || 'Commerce');
  const [branch, setBranch] = useState(education.college?.branch || 'General');
  const [currentYear, setCurrentYear] = useState(education.college?.currentYear || '2nd Year');
  const [gradYear, setGradYear] = useState(education.college?.graduationYear || '2026');
  const [collegeLocation, setCollegeLocation] = useState(
    education.college?.collegeLocation || 'Coimbatore / Rasipuram'
  );
  const [studyTiming, setStudyTiming] = useState(
    education.college?.studyTiming || '8:30 AM – 1:30 PM (Morning College)'
  );

  // Option C: Graduate state
  const [highestQual, setHighestQual] = useState(education.graduate?.highestQualification || 'Undergraduate Degree');
  const [gradDegree, setGradDegree] = useState(education.graduate?.degree || 'B.E Computer Science');
  const [gradUni, setGradUni] = useState(education.graduate?.collegeUniversity || 'Anna University');
  const [gradDept, setGradDept] = useState(education.graduate?.department || 'Computer Science & Engineering');
  const [gradBranch, setGradBranch] = useState(education.graduate?.branch || 'Information Technology');
  const [passingYear, setPassingYear] = useState(education.graduate?.passingYear || '2024');
  const [cgpa, setCgpa] = useState(education.graduate?.cgpaPercentage || '8.2 CGPA');
  const [certifications, setCertifications] = useState(education.graduate?.certifications || 'AWS Cloud Certified, Full Stack Web');

  // Option D: Not Studying state
  const [highestEdu, setHighestEdu] = useState(
    education.notStudying?.highestEducationCompleted || '12th Standard Passed'
  );
  const [lastInstitution, setLastInstitution] = useState(
    education.notStudying?.lastSchoolCollege || 'Municipal Higher Secondary School'
  );
  const [skills, setSkills] = useState<string[]>(
    education.notStudying?.skills || ['Cashier', 'Customer Handling', 'Inventory Sorting']
  );
  const [training, setTraining] = useState(
    education.notStudying?.previousTraining || 'Basic Tally & Computer Operation'
  );
  const [workExp, setWorkExp] = useState(
    education.notStudying?.previousWorkExperience || '6 months at local retail store'
  );

  const [error, setError] = useState('');

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (category === 'SCHOOL_STUDENT' && !schoolName.trim()) {
      setError('School Name is required');
      return;
    }
    if (category === 'COLLEGE_STUDENT' && !collegeName.trim()) {
      setError('College Name is required');
      return;
    }
    if (category === 'GRADUATE' && !gradDegree.trim()) {
      setError('Degree is required');
      return;
    }

    // Build the dynamic education object
    updateEducation({
      category,
      school:
        category === 'SCHOOL_STUDENT'
          ? {
              schoolName: schoolName.trim(),
              schoolLocation: schoolLocation.trim(),
              currentStandard: standard as any,
              groupStream: group as any,
              schoolWorkingHours: schoolHours,
            }
          : undefined,
      college:
        category === 'COLLEGE_STUDENT'
          ? {
              collegeName: collegeName.trim(),
              institutionType: institutionType as any,
              degree,
              department,
              branch,
              currentYear: currentYear as any,
              graduationYear: gradYear,
              collegeLocation: collegeLocation.trim(),
              studyTiming,
            }
          : undefined,
      graduate:
        category === 'GRADUATE'
          ? {
              highestQualification: highestQual,
              degree: gradDegree,
              collegeUniversity: gradUni,
              department: gradDept,
              branch: gradBranch,
              passingYear,
              cgpaPercentage: cgpa,
              certifications,
            }
          : undefined,
      notStudying:
        category === 'NOT_STUDYING'
          ? {
              highestEducationCompleted: highestEdu,
              lastSchoolCollege: lastInstitution,
              skills,
              previousTraining: training,
              previousWorkExperience: workExp,
            }
          : undefined,
    });

    showToast('Education details saved! Step 2 complete.');

    // Route dynamically based on Job Type
    if (jobType === 'PART_TIME') {
      navigate('/worker/register/part-time-preferences');
    } else {
      navigate('/worker/register/full-time-professional');
    }
  };

  const categories: { id: EducationCategory; label: string; desc: string; icon: any }[] = [
    {
      id: 'SCHOOL_STUDENT',
      label: 'School Student',
      desc: '10th, 11th, 12th standard students looking for evening slots',
      icon: School,
    },
    {
      id: 'COLLEGE_STUDENT',
      label: 'College Student',
      desc: 'Undergraduate, Diploma, or Postgraduate students',
      icon: GraduationCap,
    },
    {
      id: 'GRADUATE',
      label: 'Graduate',
      desc: 'Completed degree, looking for full-time or professional jobs',
      icon: Award,
    },
    {
      id: 'NOT_STUDYING',
      label: 'Not Studying',
      desc: 'Finished schooling, vocational learners, or job seekers',
      icon: Briefcase,
    },
  ];

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-y-auto">
          <div>
            {/* Step 2 Header */}
            <RegistrationStepHeader
              step={2}
              title="What is Your Education Background?"
              description="Choose your current education status to find suitable opportunities."
              backFallbackUrl="/worker/register/personal"
            />

            {/* 4 Selection Cards */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              {categories.map((c) => {
                const isSelected = category === c.id;
                const Icon = c.icon;
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => {
                      setCategory(c.id);
                      setError('');
                    }}
                    className={`p-3.5 rounded-xl border-2 text-left transition flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#008C52] bg-[#E7F6EE]/30 shadow-xs ring-1 ring-[#008C52]'
                        : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          isSelected ? 'bg-[#008C52] text-white' : 'bg-[#F1FAF5] text-[#008C52]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-[#008C52] bg-[#008C52] text-white' : 'border-[#E1EAE5]'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#17231D]">{c.label}</h4>
                      <p className="text-[10px] text-[#718078] line-clamp-2 mt-0.5">{c.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Fields for Selected Category */}
            <form onSubmit={handleContinue} className="space-y-4">
              {/* OPTION A: SCHOOL STUDENT */}
              {category === 'SCHOOL_STUDENT' && (
                <div className="space-y-3.5 p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    School Education Details
                  </h4>
                  <TextInput
                    label="School Name *"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="e.g. Government Boys Higher Secondary School"
                    required
                  />
                  <TextInput
                    label="School Location / Town"
                    value={schoolLocation}
                    onChange={(e) => setSchoolLocation(e.target.value)}
                    placeholder="e.g. Rasipuram"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                        Current Standard *
                      </label>
                      <select
                        value={standard}
                        onChange={(e) => setStandard(e.target.value as any)}
                        className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                      >
                        <option value="10th">10th Standard</option>
                        <option value="11th">11th Standard</option>
                        <option value="12th">12th Standard</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                        Group / Stream *
                      </label>
                      <select
                        value={group}
                        onChange={(e) => setGroup(e.target.value as any)}
                        className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                      >
                        <option value="Commerce">Commerce</option>
                        <option value="Science">Science (Bio/Maths)</option>
                        <option value="Arts">Arts / Vocational</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <TextInput
                    label="School Working Hours"
                    value={schoolHours}
                    onChange={(e) => setSchoolHours(e.target.value)}
                    placeholder="e.g. 8:45 AM – 4:15 PM"
                  />
                </div>
              )}

              {/* OPTION B: COLLEGE STUDENT */}
              {category === 'COLLEGE_STUDENT' && (
                <div className="space-y-3.5 p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    College Education Details
                  </h4>
                  <TextInput
                    label="College / Institution Name *"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="e.g. Sri Ramakrishna College"
                    required
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                        Institution Type
                      </label>
                      <select
                        value={institutionType}
                        onChange={(e) => setInstitutionType(e.target.value as any)}
                        className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                      >
                        <option value="Arts and Science College">Arts & Science College</option>
                        <option value="Engineering College">Engineering College</option>
                        <option value="Polytechnic">Polytechnic / Diploma</option>
                        <option value="University">University Campus</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                        Degree *
                      </label>
                      <select
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                        className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                      >
                        <option value="B.Com">B.Com</option>
                        <option value="B.Sc">B.Sc</option>
                        <option value="B.E">B.E</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="BCA">BCA</option>
                        <option value="BBA">BBA</option>
                        <option value="Diploma">Diploma</option>
                        <option value="BA">BA</option>
                        <option value="MBA">MBA</option>
                        <option value="MCA">MCA</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="e.g. Commerce / CS"
                    />
                    <TextInput
                      label="Branch / Specialization"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      placeholder="e.g. General / CA"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                        Current Year
                      </label>
                      <select
                        value={currentYear}
                        onChange={(e) => setCurrentYear(e.target.value as any)}
                        className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                        <option value="Final Year">Final Year</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                        Graduation Year
                      </label>
                      <select
                        value={gradYear}
                        onChange={(e) => setGradYear(e.target.value)}
                        className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                      >
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                      </select>
                    </div>
                  </div>

                  <TextInput
                    label="College Study Shift / Timing"
                    value={studyTiming}
                    onChange={(e) => setStudyTiming(e.target.value)}
                    placeholder="e.g. 8:30 AM – 1:30 PM (Morning College)"
                  />
                </div>
              )}

              {/* OPTION C: GRADUATE */}
              {category === 'GRADUATE' && (
                <div className="space-y-3.5 p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    Graduation Information
                  </h4>
                  <TextInput
                    label="Degree & Branch *"
                    value={gradDegree}
                    onChange={(e) => setGradDegree(e.target.value)}
                    placeholder="e.g. B.E Computer Science, B.Com"
                    required
                  />
                  <TextInput
                    label="College / University"
                    value={gradUni}
                    onChange={(e) => setGradUni(e.target.value)}
                    placeholder="e.g. Anna University, Madras University"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <TextInput
                      label="Passing Year"
                      value={passingYear}
                      onChange={(e) => setPassingYear(e.target.value)}
                      placeholder="e.g. 2024"
                    />
                    <TextInput
                      label="CGPA / Percentage"
                      value={cgpa}
                      onChange={(e) => setCgpa(e.target.value)}
                      placeholder="e.g. 8.2 CGPA or 78%"
                    />
                  </div>
                  <TextInput
                    label="Certifications (Optional)"
                    value={certifications}
                    onChange={(e) => setCertifications(e.target.value)}
                    placeholder="e.g. AWS, React, Tally, Digital Marketing"
                  />
                </div>
              )}

              {/* OPTION D: NOT STUDYING */}
              {category === 'NOT_STUDYING' && (
                <div className="space-y-3.5 p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <h4 className="text-xs font-bold text-[#008C52] uppercase tracking-wider">
                    Practical & Vocational Background
                  </h4>
                  <div>
                    <label className="block text-xs font-semibold text-[#17231D] mb-1.5">
                      Highest Education Completed
                    </label>
                    <select
                      value={highestEdu}
                      onChange={(e) => setHighestEdu(e.target.value)}
                      className="w-full h-12 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none"
                    >
                      <option value="12th Standard Passed">12th Standard Passed</option>
                      <option value="10th Standard Passed">10th Standard Passed</option>
                      <option value="ITI / Vocational Certificate">ITI / Vocational Certificate</option>
                      <option value="Diploma Incomplete / Discontinued">Diploma / Higher Secondary</option>
                      <option value="Basic Literacy">Basic Schooling</option>
                    </select>
                  </div>

                  <TextInput
                    label="Last School / Institution (Optional)"
                    value={lastInstitution}
                    onChange={(e) => setLastInstitution(e.target.value)}
                    placeholder="e.g. Municipal Boys School"
                  />

                  <ChipSelector
                    label="Skills & Hands-on Abilities"
                    options={[
                      'Cashier',
                      'Customer Handling',
                      'Inventory Sorting',
                      'Two-Wheeler Driving',
                      'Electrician',
                      'Packaging',
                    ]}
                    selected={skills}
                    onChange={setSkills}
                    customPlaceholder="Add custom skill..."
                  />

                  <TextInput
                    label="Previous Work / Training (Optional)"
                    value={workExp}
                    onChange={(e) => setWorkExp(e.target.value)}
                    placeholder="e.g. 1 year cashier at local provision store"
                  />
                </div>
              )}

              {error && (
                <p className="text-xs text-[#DC4C4C] font-semibold">{error}</p>
              )}

              <div className="pt-3">
                <PrimaryButton type="submit" fullWidth withArrow>
                  Continue to Job Preferences
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      </ResponsiveContainer>
    </>
  );
};
