import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  WorkerJobType,
  UserPersonalDetails,
  WorkerEducation,
  PartTimePreferences,
  FullTimeProfessionalDetails,
  WorkerLocation,
  WorkerProfile,
  WorkerRegistrationProgress,
} from '../types';
import { useAuth } from './AuthContext';
import { useApp } from './AppContext';

interface RegistrationContextType {
  jobType: WorkerJobType;
  setJobType: (type: WorkerJobType) => void;
  personalDetails: Partial<UserPersonalDetails>;
  updatePersonalDetails: (details: Partial<UserPersonalDetails>) => void;
  education: Partial<WorkerEducation>;
  updateEducation: (edu: Partial<WorkerEducation>) => void;
  partTimePreferences: Partial<PartTimePreferences>;
  updatePartTimePreferences: (pref: Partial<PartTimePreferences>) => void;
  fullTimeProfessionalDetails: Partial<FullTimeProfessionalDetails>;
  updateFullTimeProfessionalDetails: (pref: Partial<FullTimeProfessionalDetails>) => void;
  locationPreferences: Partial<WorkerLocation>;
  updateLocationPreferences: (loc: Partial<WorkerLocation>) => void;
  profileCompletion: number;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  resetDraft: () => void;
  createWorkerProfile: () => WorkerProfile;
  savedProfile: WorkerProfile | null;
  isMinor: boolean;
}

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export const RegistrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loginAsWorker } = useAuth();
  const { showToast } = useApp();

  const userId = user?.id || 'worker-demo';
  const DRAFT_KEY = `jobnest_worker_draft_${userId}`;
  const PROFILE_KEY = `jobnest_worker_profile_${userId}`;

  // 1. Initial State from draft or defaults
  const [jobType, setJobTypeState] = useState<WorkerJobType>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: WorkerRegistrationProgress = JSON.parse(saved);
        if (parsed.jobType) return parsed.jobType;
      }
    } catch {}
    return user?.jobTypePreference || 'PART_TIME';
  });

  const [personalDetails, setPersonalDetailsState] = useState<Partial<UserPersonalDetails>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: WorkerRegistrationProgress = JSON.parse(saved);
        if (parsed.personalDetails) {
          return {
            ...parsed.personalDetails,
            phone: user?.phone || parsed.personalDetails.phone || '9876543210',
          };
        }
      }
    } catch {}
    return {
      fullName: user?.name && user.name !== 'Sanjay' ? user.name : 'Sanjay Kumar',
      phone: user?.phone || '9876543210',
      email: '',
      dateOfBirth: '2004-06-15',
      gender: 'Male',
      isMinor: false,
    };
  });

  const [education, setEducationState] = useState<Partial<WorkerEducation>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: WorkerRegistrationProgress = JSON.parse(saved);
        if (parsed.education) return parsed.education;
      }
    } catch {}
    return {
      category: 'COLLEGE_STUDENT',
      college: {
        collegeName: 'Sri Ramakrishna College of Arts & Science',
        institutionType: 'Arts and Science College',
        degree: 'B.Com',
        department: 'Commerce',
        branch: 'General',
        currentYear: '2nd Year',
        graduationYear: '2026',
        collegeLocation: 'Coimbatore / Rasipuram',
        studyTiming: '8:30 AM – 1:30 PM (Morning College)',
      },
    };
  });

  const [partTimePreferences, setPartTimePreferencesState] = useState<Partial<PartTimePreferences>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: WorkerRegistrationProgress = JSON.parse(saved);
        if (parsed.partTimePreferences) return parsed.partTimePreferences;
      }
    } catch {}
    return {
      jobCategories: ['Tea Shop', 'Supermarket', 'Restaurant'],
      preferredRole: 'Shop Assistant',
      salaryFrequency: 'Per Day',
      expectedSalaryMin: '350',
      expectedSalaryMax: '500',
      salaryNegotiable: true,
      workingHoursType: 'Evening',
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      experienceLevel: 'Less than 6 Months',
      joiningAvailability: 'Immediate Joining',
    };
  });

  const [fullTimeProfessionalDetails, setFullTimeProfessionalDetailsState] = useState<
    Partial<FullTimeProfessionalDetails>
  >(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: WorkerRegistrationProgress = JSON.parse(saved);
        if (parsed.fullTimeProfessionalDetails) return parsed.fullTimeProfessionalDetails;
      }
    } catch {}
    return {
      preferredRole: 'Software Developer',
      employmentStatus: 'Looking for Better Opportunities',
      experienceLevel: '1–3 Years',
      skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'SQL'],
      salaryType: 'Annual CTC',
      expectedSalary: '₹4.5 - ₹7 LPA',
      preferredEmployment: ['Full-Time', 'On-site', 'Hybrid'],
      joiningAvailability: 'Within 15 Days',
    };
  });

  const [locationPreferences, setLocationPreferencesState] = useState<Partial<WorkerLocation>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed: WorkerRegistrationProgress = JSON.parse(saved);
        if (parsed.locationPreferences) return parsed.locationPreferences;
      }
    } catch {}
    return {
      selectionType: 'MANUAL',
      state: 'Tamil Nadu',
      district: 'Namakkal',
      city: 'Rasipuram',
      areaLocality: 'Gandhi Nagar / New Bus Stand',
      pincode: '637408',
      travelDistanceRadius: 'Within 5 KM',
      partTimeAvailability: {
        preferredDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        workingStartTime: '05:00 PM',
        workingEndTime: '10:00 PM',
        maxDailyHours: '5 Hours',
      },
      fullTimeAvailability: {
        preferredWorkMode: 'On-site',
        preferredCities: ['Coimbatore', 'Salem', 'Chennai'],
        willingToRelocate: true,
      },
    };
  });

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [savedProfile, setSavedProfile] = useState<WorkerProfile | null>(() => {
    try {
      const profile = localStorage.getItem(PROFILE_KEY);
      if (profile) return JSON.parse(profile);
    } catch {}
    return null;
  });

  // Calculate age & minor safeguard
  const calculateIsMinor = (dob?: string): boolean => {
    if (!dob) return false;
    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) return false;
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age < 18;
  };

  const isMinor = calculateIsMinor(personalDetails.dateOfBirth);

  // Auto-Save Draft to LocalStorage
  useEffect(() => {
    const draft: WorkerRegistrationProgress = {
      currentStep,
      jobType,
      personalDetails,
      education,
      partTimePreferences,
      fullTimeProfessionalDetails,
      locationPreferences,
      lastSavedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) {
      console.error('Failed to save registration draft', e);
    }
  }, [
    currentStep,
    jobType,
    personalDetails,
    education,
    partTimePreferences,
    fullTimeProfessionalDetails,
    locationPreferences,
    DRAFT_KEY,
  ]);

  // Profile Completion Percentage Calculation
  const calculateCompletion = (): number => {
    let score = 0;
    // Personal details (25%)
    if (personalDetails.fullName) score += 10;
    if (personalDetails.phone) score += 5;
    if (personalDetails.dateOfBirth) score += 5;
    if (personalDetails.profilePhoto) score += 5;

    // Education (25%)
    if (education.category) {
      score += 15;
      if (
        education.school?.schoolName ||
        education.college?.collegeName ||
        education.graduate?.collegeUniversity ||
        education.notStudying?.highestEducationCompleted
      ) {
        score += 10;
      }
    }

    // Preferences (25%)
    if (jobType === 'PART_TIME') {
      if (partTimePreferences.jobCategories && partTimePreferences.jobCategories.length > 0) score += 10;
      if (partTimePreferences.preferredRole) score += 5;
      if (partTimePreferences.workingHoursType) score += 5;
      if (partTimePreferences.expectedSalaryMin) score += 5;
    } else {
      if (fullTimeProfessionalDetails.preferredRole) score += 10;
      if (fullTimeProfessionalDetails.skills && fullTimeProfessionalDetails.skills.length > 0) score += 5;
      if (fullTimeProfessionalDetails.expectedSalary) score += 5;
      if (fullTimeProfessionalDetails.resumeFile) score += 5;
    }

    // Location (25%)
    if (locationPreferences.city) score += 10;
    if (locationPreferences.travelDistanceRadius) score += 5;
    if (locationPreferences.areaLocality || locationPreferences.pincode) score += 10;

    return Math.min(100, Math.max(score, 20));
  };

  const profileCompletion = calculateCompletion();

  const setJobType = (type: WorkerJobType) => {
    setJobTypeState(type);
  };

  const updatePersonalDetails = (details: Partial<UserPersonalDetails>) => {
    setPersonalDetailsState((prev) => ({
      ...prev,
      ...details,
      isMinor: calculateIsMinor(details.dateOfBirth || prev.dateOfBirth),
    }));
  };

  const updateEducation = (edu: Partial<WorkerEducation>) => {
    setEducationState((prev) => ({ ...prev, ...edu }));
  };

  const updatePartTimePreferences = (pref: Partial<PartTimePreferences>) => {
    setPartTimePreferencesState((prev) => ({ ...prev, ...pref }));
  };

  const updateFullTimeProfessionalDetails = (pref: Partial<FullTimeProfessionalDetails>) => {
    setFullTimeProfessionalDetailsState((prev) => ({ ...prev, ...pref }));
  };

  const updateLocationPreferences = (loc: Partial<WorkerLocation>) => {
    setLocationPreferencesState((prev) => ({ ...prev, ...loc }));
  };

  const resetDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
  };

  const createWorkerProfile = (): WorkerProfile => {
    const newProfile: WorkerProfile = {
      userId,
      personalDetails: personalDetails as UserPersonalDetails,
      education: education as WorkerEducation,
      preferredEmploymentType: jobType,
      partTimePreferences: jobType === 'PART_TIME' ? (partTimePreferences as PartTimePreferences) : undefined,
      fullTimeProfessionalDetails:
        jobType === 'FULL_TIME' ? (fullTimeProfessionalDetails as FullTimeProfessionalDetails) : undefined,
      locationPreferences: locationPreferences as WorkerLocation,
      profileCompletion,
      registrationStatus: 'COMPLETED',
      createdAt: savedProfile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
      setSavedProfile(newProfile);
      // Sync into AuthContext so homes immediately reflect updated profile
      loginAsWorker(
        newProfile.personalDetails.phone,
        newProfile.personalDetails.fullName,
        newProfile.preferredEmploymentType
      );
    } catch (e) {
      console.error('Failed to commit profile', e);
    }

    return newProfile;
  };

  return (
    <RegistrationContext.Provider
      value={{
        jobType,
        setJobType,
        personalDetails,
        updatePersonalDetails,
        education,
        updateEducation,
        partTimePreferences,
        updatePartTimePreferences,
        fullTimeProfessionalDetails,
        updateFullTimeProfessionalDetails,
        locationPreferences,
        updateLocationPreferences,
        profileCompletion,
        currentStep,
        setCurrentStep,
        resetDraft,
        createWorkerProfile,
        savedProfile,
        isMinor,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistration must be used within a RegistrationProvider');
  }
  return context;
};
