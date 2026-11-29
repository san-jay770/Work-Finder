export type PostingMode = 'QUICK_HIRE' | 'ADVANCED_HIRE';

export type EmploymentType =
  | 'Full-Time'
  | 'Part-Time'
  | 'Internship'
  | 'Contract'
  | 'Temporary'
  | 'Freelance';

export type PaymentFrequency =
  | 'Hourly'
  | 'Daily'
  | 'Weekly'
  | 'Monthly'
  | 'Annual CTC'
  | 'Project'
  | 'Task';

export type SalaryType = 'FIXED' | 'RANGE' | 'NEGOTIABLE';

export type PublicationStatus =
  | 'DRAFT'
  | 'PENDING_VERIFICATION'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'PAUSED'
  | 'FILLED'
  | 'EXPIRED'
  | 'REJECTED'
  | 'CLOSED';

export interface JobAnalytics {
  views: number;
  interested: number;
  applications: number;
  shortlisted: number;
  interviews: number;
  hired: number;
}

export interface JobPost {
  id: string;
  ownerUserId: string;
  businessId: string;
  businessName: string;
  businessLogo?: string;
  businessVerified: boolean;
  title: string;
  description: string;
  responsibilities?: string;
  category: string;
  role: string;
  employmentType: EmploymentType;
  postingMode: PostingMode;
  vacancies: number;

  // Compensation
  salaryType: SalaryType;
  salaryAmount?: string; // For fixed
  salaryMin?: string; // For range
  salaryMax?: string; // For range
  salaryCurrency: string;
  paymentFrequency: PaymentFrequency;
  additionalCompensation?: string;
  variablePay?: string;
  bonus?: string;
  benefits: string[];

  // Schedule
  workingDays: string[];
  shiftType: string;
  startTime?: string;
  endTime?: string;
  breakTime?: string;
  maxWorkingHours?: string;
  joiningDate?: string;
  urgentHiring: boolean;

  // Requirements
  educationRequirement: string;
  degree?: string;
  department?: string;
  experienceRequirement: string;
  minExperienceYears?: string;
  maxExperienceYears?: string;
  fresherEligible?: boolean;
  requiredSkills: string[];
  preferredSkills?: string[];
  languages: string[];
  certifications?: string;
  physicalRequirements?: string;

  // Work Mode & Location
  workMode: 'On-site' | 'Hybrid' | 'Remote';
  branchName?: string;
  fullAddress: string;
  city: string;
  district?: string;
  state?: string;
  pincode?: string;
  searchRadius?: string;
  latitude?: number;
  longitude?: number;

  // Recruitment
  contactPreference: 'In-App Chat' | 'Phone Call' | 'Both' | 'Direct Call';
  applicationDeadline?: string;
  recruiterContact?: string;
  hiringManager?: string;
  screeningQuestions?: string[];
  resumeMandatory?: boolean;
  resumeRequired?: boolean;
  portfolioRequired?: boolean;

  // Status & Analytics
  moderationStatus: 'APPROVED' | 'PENDING' | 'REJECTED';
  publicationStatus: PublicationStatus;
  analytics: JobAnalytics;
  createdAt: string;
  updatedAt: string;
}

export type ApplicationStatus =
  | 'APPLIED'
  | 'VIEWED'
  | 'SHORTLISTED'
  | 'INTERVIEW'
  | 'SELECTED'
  | 'HIRED'
  | 'REJECTED'
  | 'WITHDRAWN';

export interface ApplicationStatusHistory {
  status: ApplicationStatus;
  timestamp: string;
  note?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  workerId: string;
  workerName: string;
  workerPhone: string;
  workerEmail?: string;
  workerEducation?: string;
  workerExperience?: string;
  workerSkills?: string[];
  workerLocation?: string;
  ownerId: string;
  businessId: string;
  businessName: string;
  jobTitle: string;
  employmentType: EmploymentType;
  salary: string;
  paymentFrequency: PaymentFrequency;
  resumeUrl?: string;
  resumeFileName?: string;
  screeningAnswers?: Record<string, string>;
  contactPreference: 'In-App Chat' | 'Phone Call' | 'Both';
  contactConsent: boolean;
  status: ApplicationStatus;
  statusHistory: ApplicationStatusHistory[];
  appliedAt: string;
  updatedAt: string;
}

export interface JobFilterCriteria {
  query?: string;
  employmentTypes?: EmploymentType[];
  categories?: string[];
  salaryFrequency?: PaymentFrequency;
  salaryMin?: number;
  salaryMax?: number;
  location?: string;
  latitude?: number;
  longitude?: number;
  radiusKm?: number;
  experienceLevels?: string[];
  educationLevels?: string[];
  schedules?: string[];
  workModes?: ('On-site' | 'Hybrid' | 'Remote')[];
  verifiedOnly?: boolean;
  sortBy?: 'relevance' | 'latest' | 'nearest' | 'salary_high_low' | 'salary_low_high';
}
