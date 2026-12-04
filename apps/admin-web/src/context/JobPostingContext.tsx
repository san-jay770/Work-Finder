import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  JobPost,
  PostingMode,
  EmploymentType,
  PaymentFrequency,
  SalaryType,
} from '../types';

interface JobPostingContextType {
  quickHireDraft: Partial<JobPost>;
  updateQuickHireDraft: (data: Partial<JobPost>) => void;
  resetQuickHireDraft: () => void;
  quickStep: number;
  setQuickStep: (step: number) => void;

  advancedHireDraft: Partial<JobPost>;
  updateAdvancedHireDraft: (data: Partial<JobPost>) => void;
  resetAdvancedHireDraft: () => void;
  advancedStep: number;
  setAdvancedStep: (step: number) => void;
}

const QUICK_DRAFT_KEY = 'jobnest_quick_hire_draft';
const ADVANCED_DRAFT_KEY = 'jobnest_advanced_hire_draft';

const JobPostingContext = createContext<JobPostingContextType | undefined>(undefined);

export const JobPostingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Quick Hire Draft
  const [quickHireDraft, setQuickHireDraft] = useState<Partial<JobPost>>(() => {
    try {
      const saved = localStorage.getItem(QUICK_DRAFT_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      postingMode: 'QUICK_HIRE',
      employmentType: 'Part-Time',
      title: 'Tea Stall Assistant & Evening Service',
      category: 'Tea Shop',
      role: 'Shop Assistant',
      description: 'Help with evening tea counter, customer orders, snacks packing and clean service.',
      vacancies: 2,
      salaryType: 'FIXED',
      salaryAmount: '400',
      salaryCurrency: 'INR',
      paymentFrequency: 'Daily',
      benefits: ['Food Provided', 'Overtime Payout'],
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      shiftType: 'Evening',
      startTime: '05:00 PM',
      endTime: '10:00 PM',
      urgentHiring: true,
      educationRequirement: '10th Standard',
      experienceRequirement: 'Not Required',
      requiredSkills: ['Customer Handling', 'Cash Handling'],
      languages: ['Tamil'],
      workMode: 'On-site',
      city: 'Rasipuram',
      fullAddress: 'Door No. 14/B, Kacheri Street, Rasipuram',
      pincode: '637408',
      searchRadius: 'Within 5 KM',
      contactPreference: 'Both',
    };
  });

  const [quickStep, setQuickStep] = useState<number>(1);

  // Advanced Hire Draft
  const [advancedHireDraft, setAdvancedHireDraft] = useState<Partial<JobPost>>(() => {
    try {
      const saved = localStorage.getItem(ADVANCED_DRAFT_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      postingMode: 'ADVANCED_HIRE',
      employmentType: 'Full-Time',
      title: 'Full Stack React & Node.js Developer',
      department: 'Product Engineering',
      category: 'IT and Software',
      role: 'Software Developer',
      description: 'We are seeking an enthusiastic Full Stack Developer to build responsive web applications.',
      responsibilities: 'Build component libraries, write unit tests, integrate REST APIs and design database schemas.',
      vacancies: 3,
      salaryType: 'RANGE',
      salaryMin: '450000',
      salaryMax: '700000',
      salaryCurrency: 'INR',
      paymentFrequency: 'Annual CTC',
      variablePay: '₹50,000 performance incentive',
      bonus: 'Annual festival bonus',
      benefits: ['Health Insurance', 'Paid Leave', 'Flexible Hours', 'Provident Fund'],
      educationRequirement: 'Undergraduate',
      degree: 'B.E / B.Tech / B.Sc',
      experienceRequirement: '1–3 Years',
      minExperienceYears: '1',
      maxExperienceYears: '3',
      fresherEligible: true,
      requiredSkills: ['React', 'TypeScript', 'Node.js', 'SQL'],
      preferredSkills: ['Tailwind CSS', 'Docker'],
      languages: ['English', 'Tamil'],
      workMode: 'On-site',
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      shiftType: 'Regular Day',
      startTime: '09:30 AM',
      endTime: '06:30 PM',
      joiningDate: 'Within 30 Days',
      urgentHiring: false,
      city: 'Coimbatore',
      fullAddress: 'Tech Park, Avinashi Road, Coimbatore',
      pincode: '641014',
      applicationDeadline: '30 Days Remaining',
      recruiterContact: 'HR Talent Acquisition',
      hiringManager: 'Engineering Lead',
      resumeMandatory: true,
      portfolioRequired: false,
      screeningQuestions: [
        'What is your notice period?',
        'How many years of React & TypeScript experience do you have?',
      ],
      contactPreference: 'In-App Chat',
    };
  });

  const [advancedStep, setAdvancedStep] = useState<number>(1);

  // Auto-save drafts
  useEffect(() => {
    try {
      localStorage.setItem(QUICK_DRAFT_KEY, JSON.stringify(quickHireDraft));
    } catch {}
  }, [quickHireDraft]);

  useEffect(() => {
    try {
      localStorage.setItem(ADVANCED_DRAFT_KEY, JSON.stringify(advancedHireDraft));
    } catch {}
  }, [advancedHireDraft]);

  const updateQuickHireDraft = (data: Partial<JobPost>) => {
    setQuickHireDraft((prev) => ({ ...prev, ...data }));
  };

  const resetQuickHireDraft = () => {
    localStorage.removeItem(QUICK_DRAFT_KEY);
    setQuickStep(1);
  };

  const updateAdvancedHireDraft = (data: Partial<JobPost>) => {
    setAdvancedHireDraft((prev) => ({ ...prev, ...data }));
  };

  const resetAdvancedHireDraft = () => {
    localStorage.removeItem(ADVANCED_DRAFT_KEY);
    setAdvancedStep(1);
  };

  return (
    <JobPostingContext.Provider
      value={{
        quickHireDraft,
        updateQuickHireDraft,
        resetQuickHireDraft,
        quickStep,
        setQuickStep,
        advancedHireDraft,
        updateAdvancedHireDraft,
        resetAdvancedHireDraft,
        advancedStep,
        setAdvancedStep,
      }}
    >
      {children}
    </JobPostingContext.Provider>
  );
};

export const useJobPosting = () => {
  const context = useContext(JobPostingContext);
  if (!context) {
    throw new Error('useJobPosting must be used within a JobPostingProvider');
  }
  return context;
};
