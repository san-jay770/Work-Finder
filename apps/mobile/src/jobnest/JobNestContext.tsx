import React, { createContext, useContext, useState } from 'react';

export interface UserPreferences {
  language: string;
  userRole?: 'worker' | 'owner';
  jobType: 'full-time' | 'part-time';
  // Full-time fields
  preferredRole?: string;
  education?: string;
  experience?: string;
  expectedSalary?: string;
  skills?: string[];
  preferredLocation?: string;
  workPreference?: string;
  // Part-time fields
  schoolOrCollege?: string;
  courseOrGrade?: string;
  currentYear?: string;
  preferredHours?: string;
  availableDays?: string[];
  maxDistance?: string;
}

interface JobNestContextType {
  preferences: UserPreferences;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
}

const defaultPreferences: UserPreferences = {
  language: 'English',
  jobType: 'full-time',
  preferredRole: 'Software Developer',
  education: 'B.E Computer Science',
  experience: '1–3 years',
  expectedSalary: '₹4.5 LPA – ₹7 LPA',
  skills: ['React', 'Node.js', 'JavaScript', 'MongoDB'],
  preferredLocation: 'Coimbatore',
  workPreference: 'On-site',
  schoolOrCollege: 'Sri Ramakrishna College',
  courseOrGrade: 'B.Com',
  currentYear: '3rd Year',
  preferredHours: 'Evening',
  availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  maxDistance: '5 km',
};

const JobNestContext = createContext<JobNestContextType>({
  preferences: defaultPreferences,
  updatePreferences: () => {},
  selectedLanguage: 'English',
  setSelectedLanguage: () => {},
});

export const JobNestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);

  const updatePreferences = (patch: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  };

  const setSelectedLanguage = (language: string) => {
    setPreferences((prev) => ({ ...prev, language }));
  };

  return (
    <JobNestContext.Provider
      value={{
        preferences,
        updatePreferences,
        selectedLanguage: preferences.language,
        setSelectedLanguage,
      }}
    >
      {children}
    </JobNestContext.Provider>
  );
};

export const useJobNest = () => useContext(JobNestContext);
