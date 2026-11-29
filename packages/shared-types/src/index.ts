import { z } from 'zod';

export enum UserRoleType {
  WORKER = 'WORKER',
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
}

export enum EmploymentType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  INTERNSHIP = 'INTERNSHIP',
  FREELANCE = 'FREELANCE',
  CONTRACT = 'CONTRACT',
  TEMPORARY = 'TEMPORARY',
}

export enum WorkMode {
  ON_SITE = 'ON_SITE',
  REMOTE = 'REMOTE',
  HYBRID = 'HYBRID',
}

export enum PayFrequency {
  HOURLY = 'HOURLY',
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  ANNUAL_CTC = 'ANNUAL_CTC',
  PER_PROJECT = 'PER_PROJECT',
  PER_TASK = 'PER_TASK',
}

export enum ApplicationStatus {
  APPLIED = 'APPLIED',
  VIEWED = 'VIEWED',
  SHORTLISTED = 'SHORTLISTED',
  INTERVIEW = 'INTERVIEW',
  SELECTED = 'SELECTED',
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN',
}

export enum InterviewStatus {
  SCHEDULED = 'SCHEDULED',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum BusinessCategory {
  TEA_SHOP = 'Tea Shop',
  BAKERY = 'Bakery',
  SUPERMARKET = 'Supermarket',
  RESTAURANT = 'Restaurant',
  RETAIL = 'Retail Store',
  PETROL_BUNK = 'Petrol Bunk',
  WAREHOUSE = 'Warehouse',
  DELIVERY = 'Delivery Business',
  SMALL_BUSINESS = 'Small Business',
  STARTUP = 'Startup',
  IT_COMPANY = 'IT & Software',
  CORPORATE = 'Corporate Enterprise',
  HEALTHCARE = 'Healthcare',
  EDUCATION = 'Education',
  OTHER = 'Other',
}

export enum PartTimeShift {
  MORNING = 'Morning (6 AM - 12 PM)',
  AFTERNOON = 'Afternoon (12 PM - 5 PM)',
  EVENING = 'Evening (5 PM - 10 PM)',
  NIGHT = 'Night (10 PM - 6 AM)',
  CUSTOM = 'Custom Hours',
}

export interface User {
  id: string;
  mobile: string;
  email?: string;
  name: string;
  roles: UserRoleType[];
  activeRole: UserRoleType;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkerProfile {
  id: string;
  userId: string;
  employmentType: EmploymentType;
  fullName: string;
  dob?: string;
  age?: number;
  gender?: string;
  mobile: string;
  email?: string;
  location: string;
  latitude?: number;
  longitude?: number;
  maxTravelKm?: number;
  
  // Full-time specific
  highestQualification?: string;
  institution?: string;
  university?: string;
  department?: string;
  graduationYear?: number;
  educationStatus?: 'Pursuing' | 'Completed';
  isExperienced?: boolean;
  totalExperienceYears?: number;
  currentRole?: string;
  previousCompany?: string;
  previousRole?: string;
  noticePeriodDays?: number;
  skills: string[];
  resumeUrl?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  preferredRoles: string[];
  expectedSalary?: number;
  workMode?: WorkMode;

  // Part-time specific
  isStudent?: boolean;
  institutionType?: 'School' | 'College' | 'Other';
  studyYear?: string;
  preferredCategories?: string[];
  shifts: PartTimeShift[];
  workingDays: string[];
  expectedHourlyPay?: number;
  expectedDailyPay?: number;

  profileCompleted: boolean;
  profileCompletionPercentage: number;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessVerification {
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  documentType?: 'GST' | 'FSSAI' | 'SHOP_ESTABLISHMENT' | 'UDYAM' | 'AADHAAR_PAN' | 'OTHER';
  documentUrl?: string;
  verifiedAt?: string;
  notes?: string;
}

export interface Business {
  id: string;
  ownerId: string;
  name: string;
  category: BusinessCategory;
  type: 'Local Shop' | 'Small Business' | 'Startup' | 'Corporate' | 'Agency';
  description: string;
  logoUrl?: string;
  website?: string;
  address: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  latitude: number;
  longitude: number;
  verification: BusinessVerification;
  contactMobile: string;
  contactEmail?: string;
  createdAt: string;
}

export interface Job {
  id: string;
  businessId: string;
  businessName: string;
  businessCategory: BusinessCategory;
  businessLogo?: string;
  isVerifiedEmployer: boolean;
  title: string;
  description: string;
  responsibilities?: string[];
  qualifications?: string[];
  benefits?: string[];
  employmentType: EmploymentType;
  workMode: WorkMode;
  postingMode: 'QUICK' | 'ADVANCED';
  
  // Location
  locationName: string;
  city: string;
  district: string;
  state: string;
  pincode?: string;
  latitude: number;
  longitude: number;
  distanceKm?: number;

  // Compensation
  salaryMin: number;
  salaryMax: number;
  currency: string;
  payFrequency: PayFrequency;
  isNegotiable: boolean;

  // Schedule
  workTiming: string;
  workingDays: string[];
  shifts?: PartTimeShift[];

  // Requirements
  vacancies: number;
  minExperienceYears: number;
  requiredSkills: string[];
  preferredSkills?: string[];
  minAgeRequired?: number;
  
  // Status
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED' | 'DRAFT';
  applicationDeadline?: string;
  postedAt: string;
  applicantCount: number;

  // AI scoring (when returned for a specific candidate)
  matchScore?: number;
  matchReasons?: string[];
  missingRequirements?: string[];
}

export interface ApplicationEvent {
  id: string;
  status: ApplicationStatus;
  note?: string;
  timestamp: string;
}

export interface Application {
  id: string;
  jobId: string;
  workerId: string;
  businessId: string;
  status: ApplicationStatus;
  resumeUrl?: string;
  coverNote?: string;
  appliedAt: string;
  events: ApplicationEvent[];
  jobTitle?: string;
  companyName?: string;
  workerName?: string;
  workerSkills?: string[];
  matchScore?: number;
}

export interface Interview {
  id: string;
  applicationId: string;
  jobId: string;
  workerId: string;
  businessId: string;
  title: string;
  scheduledAt: string;
  mode: 'IN_PERSON' | 'VIDEO_CALL' | 'PHONE';
  locationOrMeetingLink: string;
  notes?: string;
  status: InterviewStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  senderRole: UserRoleType;
  content: string;
  jobId?: string;
  read: boolean;
  createdAt: string;
}

export interface AIMatchAnalysis {
  overallScore: number;
  categoryScore: number;
  skillsScore: number;
  locationScore: number;
  salaryScore: number;
  timingScore: number;
  eligibilityStatus: 'ELIGIBLE' | 'MINOR_RESTRICTION' | 'EXPERIENCE_SHORT' | 'SKILL_GAP';
  reasons: string[];
  missingRequirements: string[];
  recommendedAction: string;
}
