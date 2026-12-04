export type UserRole = 'worker' | 'owner';

export * from './registration';
export * from './ownerRegistration';
export * from './jobs';
export * from './hiring';
export * from './ai';
export * from './monetization';

export type WorkerJobType = 'PART_TIME' | 'FULL_TIME';

export type AppLanguage = 'en' | 'ta' | 'hi' | 'te' | 'ml';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  jobTypePreference?: WorkerJobType;
  location: string;
  verified?: boolean;
  avatar?: string;
  businessName?: string;
  businessVerificationStatus?: 'VERIFIED' | 'PENDING' | 'REJECTED';
}

export interface Job {
  id: string;
  title: string;
  business: string;
  businessLogo?: string;
  logoBg?: string;
  verified: boolean;
  salary: string;
  paymentFrequency: string;
  workingHours: string;
  jobType: 'Part-Time' | 'Full-Time';
  location: string;
  distance?: string;
  vacancies: number;
  experience: string;
  skills?: string[];
  description?: string;
  category: string;
  urgent?: boolean;
  postedAt: string;
  workMode?: 'On-site' | 'Hybrid' | 'Remote';
  qualifications?: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  logoBg: string;
  industry: string;
  location: string;
  openPositions: number;
  description?: string;
}

export interface Applicant {
  id: string;
  name: string;
  avatar: string;
  avatarBg: string;
  qualification: string;
  experience: string;
  appliedJob: string;
  appliedDate: string;
  phone: string;
  email: string;
  shortlisted: boolean;
  status: 'Pending' | 'Shortlisted' | 'Interview' | 'Hired' | 'Rejected';
}

export interface PostedJobStat {
  id: string;
  title: string;
  type: 'Part-Time' | 'Full-Time';
  location: string;
  salary: string;
  status: 'Active' | 'Paused' | 'Pending';
  views: number;
  interested: number;
  applicants: number;
  vacancies: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'application' | 'job' | 'system';
}

export interface HiringActivityItem {
  id: string;
  text: string;
  time: string;
  type: 'application' | 'shortlist' | 'interview' | 'interest' | 'expiry';
}
