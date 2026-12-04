import { WorkerJobType } from './index';

export type EducationCategory = 'SCHOOL_STUDENT' | 'COLLEGE_STUDENT' | 'GRADUATE' | 'NOT_STUDYING';

export interface UserPersonalDetails {
  firstName?: string;
  lastName?: string;
  fullName: string;
  phone: string;
  email?: string;
  dateOfBirth: string; // YYYY-MM-DD
  profilePhoto?: string; // base64 or preview URL
  gender?: 'Male' | 'Female' | 'Other' | 'Others' | 'Prefer not to say';
  isMinor?: boolean;
}

export interface SchoolEducationDetails {
  schoolName: string;
  schoolLocation: string;
  currentStandard: '10th' | '11th' | '12th' | 'Other';
  groupStream: 'Science' | 'Commerce' | 'Arts' | 'Other';
  schoolWorkingHours: string;
}

export interface CollegeEducationDetails {
  collegeName: string;
  institutionType: 'Engineering College' | 'Arts and Science College' | 'Polytechnic' | 'University' | 'Other';
  degree: string;
  department: string;
  branch: string;
  currentYear: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Final Year' | 'Other';
  graduationYear: string;
  collegeLocation: string;
  studyTiming: string;
}

export interface GraduateEducationDetails {
  highestQualification: string;
  degree: string;
  collegeUniversity: string;
  department: string;
  branch: string;
  passingYear: string;
  cgpaPercentage?: string;
  certifications?: string;
}

export interface NotStudyingEducationDetails {
  highestEducationCompleted: string;
  lastSchoolCollege?: string;
  skills: string[];
  previousTraining?: string;
  previousWorkExperience?: string;
}

export interface WorkerEducation {
  category: EducationCategory;
  selectedByUser?: boolean;
  school?: SchoolEducationDetails;
  college?: CollegeEducationDetails;
  graduate?: GraduateEducationDetails;
  notStudying?: NotStudyingEducationDetails;
}

export interface PartTimePreferences {
  jobCategories: string[];
  preferredRole: string;
  customRole?: string;
  salaryFrequency: 'Per Hour' | 'Per Day' | 'Per Week' | 'Per Month';
  expectedSalaryMin: string;
  expectedSalaryMax: string;
  salaryNegotiable: boolean;
  workingHoursType: 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Flexible' | 'Custom Timing';
  customStartTime?: string;
  customEndTime?: string;
  availableDays: string[]; // ['Monday', 'Tuesday', ...]
  experienceLevel: 'No Experience' | 'Less than 6 Months' | '6 Months – 1 Year' | '1–2 Years' | 'More than 2 Years';
  experienceDescription?: string;
  joiningAvailability: 'Immediate Joining' | 'Within 1 Week' | 'Within 15 Days' | 'Flexible';
}

export interface FullTimeProfessionalDetails {
  preferredRole: string;
  customRole?: string;
  employmentStatus: 'Fresher' | 'Currently Working' | 'Unemployed' | 'Looking for Better Opportunities';
  experienceLevel: 'No Experience' | 'Less than 1 Year' | '1–3 Years' | '3–5 Years' | '5–10 Years' | '10+ Years';
  previousCompany?: string;
  previousJobTitle?: string;
  yearsOfExperience?: string;
  previousResponsibilities?: string;
  previousEmploymentType?: 'Full-Time' | 'Contract' | 'Internship' | 'Freelance';
  skills: string[];
  resumeFile?: {
    name: string;
    size: string;
    type: string;
    uploadDate: string;
    previewUrl?: string;
  };
  salaryType: 'Monthly' | 'Annual CTC';
  expectedSalary: string;
  preferredEmployment: ('Full-Time' | 'Contract' | 'Remote' | 'Hybrid' | 'On-site')[];
  joiningAvailability: 'Immediate' | 'Within 15 Days' | 'Within 30 Days' | 'Within 60 Days' | 'Notice Period' | 'Flexible';
}

export interface WorkerLocation {
  selectionType: 'CURRENT_LOCATION' | 'MANUAL' | 'MAP';
  state: string;
  district: string;
  city: string;
  areaLocality: string;
  pincode: string;
  travelDistanceRadius: 'Within 2 KM' | 'Within 5 KM' | 'Within 10 KM' | 'Within 15 KM' | 'Within 25 KM' | 'Any Distance';
  // Specific availability
  partTimeAvailability?: {
    preferredDays: string[];
    workingStartTime: string;
    workingEndTime: string;
    maxDailyHours: string;
  };
  fullTimeAvailability?: {
    preferredWorkMode: 'On-site' | 'Hybrid' | 'Remote' | 'Any';
    preferredCities: string[];
    willingToRelocate: boolean;
  };
}

export interface WorkerProfile {
  userId: string;
  personalDetails: UserPersonalDetails;
  education: WorkerEducation;
  preferredEmploymentType: WorkerJobType;
  partTimePreferences?: PartTimePreferences;
  fullTimeProfessionalDetails?: FullTimeProfessionalDetails;
  locationPreferences: WorkerLocation;
  profileCompletion: number; // 0 - 100
  registrationStatus: 'DRAFT' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
}

export interface WorkerRegistrationProgress {
  currentStep: number; // 1 to 5
  jobType: WorkerJobType;
  personalDetails: Partial<UserPersonalDetails>;
  education: Partial<WorkerEducation>;
  partTimePreferences: Partial<PartTimePreferences>;
  fullTimeProfessionalDetails: Partial<FullTimeProfessionalDetails>;
  locationPreferences: Partial<WorkerLocation>;
  lastSavedAt: string;
}
