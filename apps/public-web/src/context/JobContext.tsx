import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Job,
  JobPost,
  JobApplication,
  ApplicationStatus,
  PublicationStatus,
  VerificationStatus,
  PostingMode,
  EmploymentType,
  PaymentFrequency,
  SalaryType,
} from '../types';
import { PART_TIME_JOBS } from '../data/partTimeJobs';
import { FULL_TIME_JOBS } from '../data/fullTimeJobs';
import { useAuth } from './AuthContext';
import { useApp } from './AppContext';

export interface JobContextType {
  allJobs: JobPost[];
  publishedJobs: JobPost[];
  publishedPartTimeJobs: Job[];
  publishedFullTimeJobs: Job[];
  getJobById: (id: string) => JobPost | undefined;
  getOwnerJobs: (ownerUserId?: string) => JobPost[];
  createOrUpdateJob: (jobData: Partial<JobPost>) => JobPost;
  publishJob: (
    jobId: string,
    verificationStatus: VerificationStatus
  ) => { success: boolean; status: PublicationStatus; message: string };
  updateJobStatus: (jobId: string, status: PublicationStatus) => void;
  duplicateJob: (jobId: string) => JobPost | undefined;
  deleteJob: (jobId: string) => void;
  recordJobView: (jobId: string) => void;
  recordJobApplication: (jobId: string) => void;
  recordJobInterest: (jobId: string) => void;

  // Phase 5: Applications
  applications: JobApplication[];
  submitApplication: (
    data: Omit<JobApplication, 'id' | 'status' | 'statusHistory' | 'appliedAt' | 'updatedAt'>
  ) => { success: boolean; application?: JobApplication; error?: string };
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus, note?: string) => void;
  withdrawApplication: (applicationId: string) => void;
  hasWorkerApplied: (workerId: string, jobId: string) => boolean;
  getApplicationById: (applicationId: string) => JobApplication | undefined;
  getWorkerApplications: (workerId?: string) => JobApplication[];
  getOwnerApplications: (ownerUserId?: string) => JobApplication[];

  // Phase 5: Saved Jobs
  savedJobIds: string[];
  isJobSaved: (jobId: string) => boolean;
  toggleSaveJob: (jobId: string) => void;
  getSavedJobs: () => JobPost[];

  // Phase 5: Contact Actions
  startChatWithEmployer: (jobId: string) => { conversationId: string; businessName: string; jobTitle: string };
  canCallEmployer: (jobId: string) => { allowed: boolean; reason?: string; phoneNumber?: string };
}

export const jobPostToJob = (post: JobPost): Job => ({
  id: post.id,
  title: post.title,
  business: post.businessName || 'JobNest Verified Employer',
  businessLogo: post.businessLogo,
  verified: post.businessVerified,
  salary:
    post.salaryType === 'FIXED'
      ? `₹${post.salaryAmount || '400'}`
      : post.salaryType === 'RANGE'
      ? `₹${post.salaryMin || '350'} - ₹${post.salaryMax || '500'}`
      : 'Negotiable',
  paymentFrequency: post.paymentFrequency,
  workingHours: `${post.startTime || '09:00 AM'} - ${post.endTime || '06:00 PM'}`,
  jobType: post.employmentType === 'Full-Time' ? 'Full-Time' : 'Part-Time',
  location: post.city || 'Tamil Nadu',
  vacancies: post.vacancies || 1,
  experience: post.experienceRequirement || 'Fresher',
  skills: post.requiredSkills,
  description: post.description,
  category: post.category,
  urgent: post.urgentHiring,
  postedAt: post.createdAt || 'Just now',
  workMode: post.workMode,
});

const STORAGE_KEY = 'jobnest_shared_job_posts';
const APPLICATIONS_KEY = 'jobnest_applications';
const SAVED_JOBS_KEY = 'jobnest_saved_jobs_v2';

// Coordinates mapping for sample locations in Tamil Nadu
const LOCATION_COORDINATES: Record<string, { lat: number; lng: number }> = {
  Rasipuram: { lat: 11.4588, lng: 78.1751 },
  Namakkal: { lat: 11.2189, lng: 78.1674 },
  Tiruchengode: { lat: 11.3789, lng: 77.8931 },
  Salem: { lat: 11.6643, lng: 78.146 },
  Coimbatore: { lat: 11.0168, lng: 76.9558 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
};

const FULL_TIME_COMPANY_ID_BY_NAME: Record<string, string> = {
  'TechNova Solutions': 'comp-1',
  'Global Analytics Hub': 'comp-2',
  'Creative Labs Studio': 'comp-3',
  'CloudScale Technologies': 'comp-4',
  'Apex Enterprise Growth': 'comp-5',
  'Vanguard Retail Parks': 'comp-6',
};

const PART_TIME_BUSINESS_ID_BY_NAME: Record<string, string> = {
  'Sri Murugan Tea Stall': 'biz-pt-1',
  'Vasanth Supermarket': 'biz-pt-2',
  'GreenBite Restaurant & Cafe': 'biz-greenbite',
  'Vani Garments & Textiles': 'biz-pt-4',
  'SpeedDrop Logistics': 'biz-pt-5',
  'A1 Auto Logistics & Hub': 'biz-pt-6',
};

// Seed initial default jobs into the unified model with coordinates and requirements
const SEED_JOBS: JobPost[] = [
  ...PART_TIME_JOBS.map((j, idx) => {
    const coords = LOCATION_COORDINATES[j.location] || {
      lat: 11.4588 + (idx * 0.008 - 0.02),
      lng: 78.1751 + (idx * 0.008 - 0.02),
    };
    const resolvedBizId = PART_TIME_BUSINESS_ID_BY_NAME[j.business] || `biz-pt-${idx + 1}`;
    return {
      id: j.id,
      ownerUserId: j.business === 'GreenBite Restaurant & Cafe' ? 'owner-demo' : `owner-pt-${idx + 1}`,
      businessId: resolvedBizId,
      businessName: j.business,
      businessLogo: j.businessLogo,
      businessVerified: j.verified,
      title: j.title,
      description: j.description || 'Assisting in store operations, billing, and customer service.',
      responsibilities: '1. Greet customers warmly.\n2. Handle counter orders and payments.\n3. Keep workspace clean and organized.',
      category: j.category,
      role: j.title,
      employmentType: 'Part-Time' as EmploymentType,
      postingMode: 'QUICK_HIRE' as PostingMode,
      vacancies: j.vacancies,
      salaryType: 'FIXED' as SalaryType,
      salaryAmount: j.salary.replace('₹', ''),
      salaryCurrency: 'INR',
      paymentFrequency: (j.paymentFrequency.includes('Day') ? 'Daily' : 'Monthly') as PaymentFrequency,
      benefits: ['Food Provided', 'Overtime Payout', 'Daily Cash Payout'],
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      shiftType: 'Evening',
      startTime: '05:00 PM',
      endTime: '10:00 PM',
      urgentHiring: j.urgent || false,
      educationRequirement: '10th Standard',
      experienceRequirement: j.experience,
      requiredSkills: j.skills || ['Customer Handling', 'Cash Handling'],
      languages: ['Tamil', 'English'],
      workMode: 'On-site' as const,
      fullAddress: `${j.location}, Tamil Nadu`,
      city: j.location,
      district: j.location === 'Rasipuram' ? 'Namakkal' : j.location,
      state: 'Tamil Nadu',
      latitude: coords.lat,
      longitude: coords.lng,
      contactPreference: 'Both' as const,
      recruiterContact: '+91 98421 12345',
      resumeRequired: false,
      resumeMandatory: false,
      moderationStatus: 'APPROVED' as const,
      publicationStatus: 'PUBLISHED' as PublicationStatus,
      analytics: {
        views: 120 + idx * 15,
        interested: 18 + idx * 3,
        applications: 12 + idx * 2,
        shortlisted: 4,
        interviews: 2,
        hired: 1,
      },
      createdAt: j.postedAt || '1d ago',
      updatedAt: new Date().toISOString(),
    };
  }),
  ...FULL_TIME_JOBS.map((j, idx) => {
    const coords = LOCATION_COORDINATES[j.location] || {
      lat: 11.0168 + (idx * 0.01 - 0.015),
      lng: 76.9558 + (idx * 0.01 - 0.015),
    };
    const resolvedBizId = FULL_TIME_COMPANY_ID_BY_NAME[j.business] || `comp-${idx + 1}`;
    return {
      id: j.id,
      ownerUserId: `owner-${resolvedBizId}`,
      businessId: resolvedBizId,
      businessName: j.business,
      businessLogo: j.businessLogo,
      businessVerified: j.verified,
      title: j.title,
      description: j.description || 'Full-time engineering role building modern scalable web applications.',
      responsibilities: '1. Develop reusable React components.\n2. Write unit and integration tests.\n3. Collaborate with designers and product managers.',
      category: j.category,
      role: j.title,
      employmentType: 'Full-Time' as EmploymentType,
      postingMode: 'ADVANCED_HIRE' as PostingMode,
      vacancies: j.vacancies,
      salaryType: 'RANGE' as SalaryType,
      salaryMin: '450000',
      salaryMax: '700000',
      salaryCurrency: 'INR',
      paymentFrequency: 'Annual CTC' as PaymentFrequency,
      variablePay: '₹50,000 performance bonus',
      benefits: ['Health Insurance', 'Paid Leave', 'Flexible Hours', 'Provident Fund', 'Annual Bonus'],
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      shiftType: 'Regular Day',
      startTime: '09:30 AM',
      endTime: '06:30 PM',
      urgentHiring: j.urgent || false,
      educationRequirement: 'Undergraduate',
      degree: 'B.E / B.Tech / B.Sc',
      department: 'Computer Science & Engineering',
      experienceRequirement: j.experience,
      requiredSkills: j.skills || ['React', 'Node.js', 'SQL', 'TypeScript'],
      languages: ['English', 'Tamil'],
      workMode: (j.workMode as any) || 'On-site',
      fullAddress: `${j.location}, Tamil Nadu`,
      city: j.location,
      district: j.location,
      state: 'Tamil Nadu',
      latitude: coords.lat,
      longitude: coords.lng,
      contactPreference: 'In-App Chat' as const,
      recruiterContact: '+91 94432 54321',
      resumeRequired: true,
      resumeMandatory: true,
      screeningQuestions: [
        'How many years of relevant experience do you have with React?',
        'Are you comfortable working on-site / hybrid in the specified location?',
      ],
      applicationDeadline: '30 Days Remaining',
      moderationStatus: 'APPROVED' as const,
      publicationStatus: 'PUBLISHED' as PublicationStatus,
      analytics: {
        views: 340 + idx * 25,
        interested: 42 + idx * 4,
        applications: 24 + idx * 3,
        shortlisted: 8,
        interviews: 5,
        hired: 2,
      },
      createdAt: j.postedAt || '2d ago',
      updatedAt: new Date().toISOString(),
    };
  }),
];

// Seed sample applications
const SEED_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-seed-1',
    jobId: 'pt-1',
    workerId: 'worker-demo-1',
    workerName: 'Sanjay Kumar',
    workerPhone: '+91 98765 43210',
    workerEmail: 'sanjay.worker@jobnest.app',
    workerEducation: '12th Standard',
    workerExperience: '1 Year in Retail Store',
    workerSkills: ['Customer Service', 'Cash Handling'],
    workerLocation: 'Rasipuram, Tamil Nadu',
    ownerId: 'owner-demo',
    businessId: 'biz-murugan-1',
    businessName: 'Sri Murugan Tea Stall',
    jobTitle: 'Tea Shop Assistant',
    employmentType: 'Part-Time',
    salary: '₹350 / Day',
    paymentFrequency: 'Daily',
    contactPreference: 'Both',
    contactConsent: true,
    status: 'APPLIED',
    statusHistory: [
      {
        status: 'APPLIED',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        note: 'Application submitted by candidate.',
      },
    ],
    appliedAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'app-seed-2',
    jobId: 'ft-1',
    workerId: 'worker-demo-1',
    workerName: 'Sanjay Kumar',
    workerPhone: '+91 98765 43210',
    workerEmail: 'sanjay.worker@jobnest.app',
    workerEducation: 'B.E Computer Science',
    workerExperience: '1.5 Years in Frontend Dev',
    workerSkills: ['React', 'TypeScript', 'Tailwind CSS'],
    workerLocation: 'Coimbatore, Tamil Nadu',
    ownerId: 'owner-corporate',
    businessId: 'biz-technova',
    businessName: 'TechNova Solutions',
    jobTitle: 'Full Stack React & Node.js Developer',
    employmentType: 'Full-Time',
    salary: '₹4.5 - ₹7.0 LPA',
    paymentFrequency: 'Annual CTC',
    resumeUrl: 'https://jobnest.app/resumes/sanjay_resume.pdf',
    resumeFileName: 'sanjay_developer_resume.pdf',
    screeningAnswers: {
      'How many years of relevant experience do you have with React?': '2 years hands-on experience',
      'Are you comfortable working on-site / hybrid in the specified location?': 'Yes, comfortable with Hybrid mode',
    },
    contactPreference: 'In-App Chat',
    contactConsent: true,
    status: 'SHORTLISTED',
    statusHistory: [
      {
        status: 'APPLIED',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        note: 'Application submitted.',
      },
      {
        status: 'VIEWED',
        timestamp: new Date(Date.now() - 120000000).toISOString(),
        note: 'Recruiter reviewed your profile & resume.',
      },
      {
        status: 'SHORTLISTED',
        timestamp: new Date(Date.now() - 43200000).toISOString(),
        note: 'Profile matched core requirements. Shortlisted for technical round.',
      },
    ],
    appliedAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 43200000).toISOString(),
  },
];

const JobContext = createContext<JobContextType | undefined>(undefined);

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { showToast } = useApp();

  const [allJobs, setAllJobs] = useState<JobPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Normalize legacy seed records that shared a single businessId across distinct companies
          return parsed.map((job: JobPost) => {
            const mappedFullTime = FULL_TIME_COMPANY_ID_BY_NAME[job.businessName];
            if (mappedFullTime && job.businessId === 'biz-technova') {
              return { ...job, businessId: mappedFullTime, ownerUserId: `owner-${mappedFullTime}` };
            }
            const mappedPartTime = PART_TIME_BUSINESS_ID_BY_NAME[job.businessName];
            if (mappedPartTime && job.businessId === 'biz-murugan-1') {
              return { ...job, businessId: mappedPartTime };
            }
            return job;
          });
        }
      }
    } catch {}
    return SEED_JOBS;
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const saved = localStorage.getItem(APPLICATIONS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return SEED_APPLICATIONS;
  });

  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SAVED_JOBS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return ['pt-1', 'ft-1'];
  });

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allJobs));
    } catch (e) {
      console.error('Failed to sync job posts to localStorage', e);
    }
  }, [allJobs]);

  useEffect(() => {
    try {
      localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
    } catch (e) {
      console.error('Failed to sync applications to localStorage', e);
    }
  }, [applications]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobIds));
    } catch (e) {
      console.error('Failed to sync saved jobs to localStorage', e);
    }
  }, [savedJobIds]);

  const getJobById = (id: string): JobPost | undefined => {
    return allJobs.find((j) => j.id === id);
  };

  const getOwnerJobs = (ownerUserId?: string): JobPost[] => {
    const targetUserId = ownerUserId || user?.id || 'owner-demo';
    return allJobs.filter(
      (j) => j.ownerUserId === targetUserId || j.ownerUserId === 'owner-demo'
    );
  };

  const createOrUpdateJob = (jobData: Partial<JobPost>): JobPost => {
    const jobId = jobData.id || `job-${Date.now()}`;
    const ownerId = jobData.ownerUserId || user?.id || 'owner-demo';

    let savedOwnerBusiness: any = null;
    try {
      const rawProfile = localStorage.getItem(`jobnest_owner_profile_${ownerId}`);
      if (rawProfile) savedOwnerBusiness = JSON.parse(rawProfile);
    } catch {}

    const resolvedBusinessId =
      jobData.businessId || savedOwnerBusiness?.id || 'biz-current';
    const resolvedBusinessName =
      jobData.businessName ||
      savedOwnerBusiness?.businessName ||
      user?.businessName ||
      'GreenBite Restaurant & Cafe';
    const resolvedBusinessLogo =
      jobData.businessLogo ||
      savedOwnerBusiness?.logo ||
      user?.avatar ||
      'GB';

    const newJob: JobPost = {
      id: jobId,
      ownerUserId: ownerId,
      businessId: resolvedBusinessId,
      businessName: resolvedBusinessName,
      businessLogo: resolvedBusinessLogo,
      businessVerified: user?.businessVerificationStatus === 'VERIFIED',
      title: jobData.title || 'Untitled Vacancy',
      description: jobData.description || '',
      responsibilities: jobData.responsibilities,
      category: jobData.category || 'Restaurant',
      role: jobData.role || jobData.title || 'Assistant',
      employmentType: jobData.employmentType || 'Part-Time',
      postingMode: jobData.postingMode || 'QUICK_HIRE',
      vacancies: Number(jobData.vacancies) || 1,

      salaryType: jobData.salaryType || 'FIXED',
      salaryAmount: jobData.salaryAmount,
      salaryMin: jobData.salaryMin,
      salaryMax: jobData.salaryMax,
      salaryCurrency: jobData.salaryCurrency || 'INR',
      paymentFrequency: jobData.paymentFrequency || 'Daily',
      benefits: jobData.benefits || [],

      workingDays: jobData.workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      shiftType: jobData.shiftType || 'Regular',
      startTime: jobData.startTime || '09:00 AM',
      endTime: jobData.endTime || '06:00 PM',
      urgentHiring: Boolean(jobData.urgentHiring),

      educationRequirement: jobData.educationRequirement || 'Not Specified',
      degree: jobData.degree,
      department: jobData.department,
      experienceRequirement: jobData.experienceRequirement || 'Not Required',
      minExperienceYears: jobData.minExperienceYears,
      maxExperienceYears: jobData.maxExperienceYears,
      fresherEligible: jobData.fresherEligible,
      requiredSkills: jobData.requiredSkills || [],
      languages: jobData.languages || ['Tamil'],

      workMode: jobData.workMode || 'On-site',
      fullAddress: jobData.fullAddress || `${jobData.city || 'Rasipuram'}, Tamil Nadu`,
      city: jobData.city || 'Rasipuram',
      contactPreference: jobData.contactPreference || 'Both',

      moderationStatus: 'APPROVED',
      publicationStatus: jobData.publicationStatus || 'DRAFT',
      analytics: jobData.analytics || {
        views: 0,
        interested: 0,
        applications: 0,
        shortlisted: 0,
        interviews: 0,
        hired: 0,
      },
      createdAt: jobData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setAllJobs((prev) => {
      const idx = prev.findIndex((j) => j.id === jobId);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], ...newJob };
        return updated;
      }
      return [newJob, ...prev];
    });

    return newJob;
  };

  const publishJob = (
    jobId: string,
    verificationStatus: VerificationStatus
  ): { success: boolean; status: PublicationStatus; message: string } => {
    const job = allJobs.find((j) => j.id === jobId);
    if (!job) {
      return { success: false, status: 'DRAFT', message: 'Job not found' };
    }

    if (verificationStatus === 'SUSPENDED') {
      showToast('Publishing blocked: Account is currently suspended.');
      return {
        success: false,
        status: 'DRAFT',
        message: 'Account is currently suspended. Please contact support.',
      };
    }

    if (verificationStatus !== 'VERIFIED') {
      setAllJobs((prev) =>
        prev.map((j) =>
          j.id === jobId ? { ...j, publicationStatus: 'PENDING_VERIFICATION' } : j
        )
      );
      showToast('Verification Required: Job saved as Draft. Verification approval required to publish.');
      return {
        success: false,
        status: 'PENDING_VERIFICATION',
        message:
          'Your business verification is pending. This job has been saved to your drafts and will be eligible for public release upon verification approval.',
      };
    }

    setAllJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              publicationStatus: 'PUBLISHED',
              moderationStatus: 'APPROVED',
              updatedAt: new Date().toISOString(),
            }
          : j
      )
    );

    showToast(`Vacancy "${job.title}" is now LIVE on JobNest! 🚀`);
    return {
      success: true,
      status: 'PUBLISHED',
      message: 'Job vacancy published publicly to candidates!',
    };
  };

  const updateJobStatus = (jobId: string, status: PublicationStatus) => {
    setAllJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, publicationStatus: status } : j))
    );
    showToast(`Job status updated to ${status}`);
  };

  const duplicateJob = (jobId: string): JobPost | undefined => {
    const existing = allJobs.find((j) => j.id === jobId);
    if (!existing) return undefined;

    const copy: JobPost = {
      ...existing,
      id: `job-${Date.now()}`,
      title: `${existing.title} (Copy)`,
      publicationStatus: 'DRAFT',
      analytics: {
        views: 0,
        interested: 0,
        applications: 0,
        shortlisted: 0,
        interviews: 0,
        hired: 0,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setAllJobs((prev) => [copy, ...prev]);
    showToast(`Job "${existing.title}" duplicated as Draft! 📋`);
    return copy;
  };

  const deleteJob = (jobId: string) => {
    setAllJobs((prev) => prev.filter((j) => j.id !== jobId));
    showToast('Job listing deleted.');
  };

  const recordJobView = (jobId: string) => {
    setAllJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, analytics: { ...j.analytics, views: j.analytics.views + 1 } } : j
      )
    );
  };

  const recordJobApplication = (jobId: string) => {
    setAllJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, analytics: { ...j.analytics, applications: j.analytics.applications + 1 } }
          : j
      )
    );
  };

  const recordJobInterest = (jobId: string) => {
    setAllJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, analytics: { ...j.analytics, interested: j.analytics.interested + 1 } }
          : j
      )
    );
  };

  // Phase 5: Applications
  const submitApplication = (
    data: Omit<JobApplication, 'id' | 'status' | 'statusHistory' | 'appliedAt' | 'updatedAt'>
  ): { success: boolean; application?: JobApplication; error?: string } => {
    // Check if job is still active & published
    const job = allJobs.find((j) => j.id === data.jobId);
    if (!job) {
      return { success: false, error: 'Job does not exist.' };
    }
    if (job.publicationStatus !== 'PUBLISHED') {
      return {
        success: false,
        error: `Cannot apply: This job is currently ${job.publicationStatus.toLowerCase()}.`,
      };
    }

    // Check for duplicate application
    const isDuplicate = applications.some(
      (a) => a.jobId === data.jobId && a.workerId === data.workerId && a.status !== 'WITHDRAWN'
    );
    if (isDuplicate) {
      return {
        success: false,
        error: 'You have already applied for this job vacancy.',
      };
    }

    const newApp: JobApplication = {
      ...data,
      id: `app-${Date.now()}`,
      status: 'APPLIED',
      statusHistory: [
        {
          status: 'APPLIED',
          timestamp: new Date().toISOString(),
          note: 'Application submitted by candidate.',
        },
      ],
      appliedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setApplications((prev) => [newApp, ...prev]);
    recordJobApplication(data.jobId);
    showToast('🎉 Application successfully submitted to the employer!');
    return { success: true, application: newApp };
  };

  const updateApplicationStatus = (
    applicationId: string,
    status: ApplicationStatus,
    note?: string
  ) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== applicationId) return app;
        const history = [
          ...app.statusHistory,
          {
            status,
            timestamp: new Date().toISOString(),
            note: note || `Application status updated to ${status}.`,
          },
        ];
        return {
          ...app,
          status,
          statusHistory: history,
          updatedAt: new Date().toISOString(),
        };
      })
    );
    showToast(`Application status updated to: ${status}`);
  };

  const withdrawApplication = (applicationId: string) => {
    updateApplicationStatus(applicationId, 'WITHDRAWN', 'Candidate withdrew this application.');
    showToast('Application withdrawn.');
  };

  const hasWorkerApplied = (workerId: string, jobId: string): boolean => {
    return applications.some(
      (a) => a.jobId === jobId && a.workerId === workerId && a.status !== 'WITHDRAWN'
    );
  };

  const getApplicationById = (applicationId: string): JobApplication | undefined => {
    return applications.find((a) => a.id === applicationId);
  };

  const getWorkerApplications = (workerId?: string): JobApplication[] => {
    const targetWorkerId = workerId || user?.id || 'worker-demo-1';
    return applications.filter((a) => a.workerId === targetWorkerId || a.workerId === 'worker-demo-1');
  };

  const getOwnerApplications = (ownerUserId?: string): JobApplication[] => {
    const targetOwnerId = ownerUserId || user?.id || 'owner-demo';
    return applications.filter((a) => a.ownerId === targetOwnerId || a.ownerId === 'owner-demo' || a.ownerId === 'owner-corporate');
  };

  // Phase 5: Saved Jobs
  const isJobSaved = (jobId: string): boolean => {
    return savedJobIds.includes(jobId);
  };

  const toggleSaveJob = (jobId: string) => {
    const isSaved = savedJobIds.includes(jobId);
    if (isSaved) {
      setSavedJobIds((prev) => prev.filter((id) => id !== jobId));
      showToast('Removed from Saved Jobs');
    } else {
      setSavedJobIds((prev) => [...prev, jobId]);
      recordJobInterest(jobId);
      showToast('Job saved to your bookmarks! 🔖');
    }
  };

  const getSavedJobs = (): JobPost[] => {
    return allJobs.filter((j) => savedJobIds.includes(j.id));
  };

  // Phase 5: Contact Actions
  const startChatWithEmployer = (jobId: string) => {
    const job = getJobById(jobId);
    const conversationId = `conv-${jobId}-${Date.now()}`;
    showToast(`Opening secure chat with ${job?.businessName || 'Employer'} 💬`);
    return {
      conversationId,
      businessName: job?.businessName || 'Employer',
      jobTitle: job?.title || 'Job Inquiry',
    };
  };

  const canCallEmployer = (jobId: string) => {
    const job = getJobById(jobId);
    if (!job) return { allowed: false, reason: 'Job not found' };
    const allowsCall =
      job.contactPreference === 'Phone Call' ||
      job.contactPreference === 'Both' ||
      job.contactPreference === 'Direct Call';

    if (!allowsCall) {
      return {
        allowed: false,
        reason: 'This employer prefers initial contact via In-App Chat for candidate safety.',
      };
    }

    return {
      allowed: true,
      phoneNumber: job.recruiterContact || '+91 98421 12345',
    };
  };

  // Published feeds for workers
  const publishedJobs = allJobs.filter((j) => j.publicationStatus === 'PUBLISHED');

  const publishedPartTimeJobs = allJobs
    .filter((j) => j.publicationStatus === 'PUBLISHED' && j.employmentType === 'Part-Time')
    .map(jobPostToJob);

  const publishedFullTimeJobs = allJobs
    .filter((j) => j.publicationStatus === 'PUBLISHED' && j.employmentType === 'Full-Time')
    .map(jobPostToJob);

  return (
    <JobContext.Provider
      value={{
        allJobs,
        publishedJobs,
        publishedPartTimeJobs,
        publishedFullTimeJobs,
        getJobById,
        getOwnerJobs,
        createOrUpdateJob,
        publishJob,
        updateJobStatus,
        duplicateJob,
        deleteJob,
        recordJobView,
        recordJobApplication,
        recordJobInterest,

        applications,
        submitApplication,
        updateApplicationStatus,
        withdrawApplication,
        hasWorkerApplied,
        getApplicationById,
        getWorkerApplications,
        getOwnerApplications,

        savedJobIds,
        isJobSaved,
        toggleSaveJob,
        getSavedJobs,

        startChatWithEmployer,
        canCallEmployer,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};

export const useJob = useJobs;
