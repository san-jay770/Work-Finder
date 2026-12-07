import { DatabaseService } from './connection.js';
import { Logger } from '../common/logger.js';
import crypto from 'crypto';

// Types
export interface UserRecord {
  id: string;
  mobile: string;
  email?: string;
  fullName: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  phoneVerifiedAt?: Date | string;
  emailVerifiedAt?: Date | string;
  accountStatus: 'ACTIVE' | 'SUSPENDED' | 'DELETED';
  isActive: boolean;
  roles: ('WORKER' | 'OWNER' | 'ADMIN')[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkerProfileRecord {
  id: string;
  userId: string;
  educationStatus?: string;
  preferredEmploymentType: 'PART_TIME' | 'FULL_TIME';
  gender?: string;
  bio?: string;
  profileCompletion: number;
  isProfileComplete: boolean;
  education?: any[];
  experience?: any[];
  skills?: string[];
  preferences?: any;
  availability?: any;
  locations?: any[];
  resumes?: any[];
  createdAt: string;
  updatedAt: string;
}

export interface BusinessRecord {
  id: string;
  ownerUserId: string;
  businessName: string;
  legalBusinessName?: string;
  businessType: string;
  businessCategory: string;
  description?: string;
  logoStorageKey?: string;
  phone: string;
  email?: string;
  website?: string;
  employeeCount: string;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  locations?: any[];
  documents?: any[];
  createdAt: string;
  updatedAt: string;
}

export interface JobRecord {
  id: string;
  businessId: string;
  createdBy: string;
  title: string;
  description: string;
  categoryId: string;
  role?: string;
  postingMode: 'QUICK' | 'ADVANCED';
  employmentType: 'PART_TIME' | 'FULL_TIME';
  vacancies: number;
  salaryType: 'FIXED' | 'RANGE';
  salaryAmount?: number;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  paymentFrequency: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY';
  educationRequirement?: string;
  experienceRequirement: number;
  workingDays: string[];
  startTime?: string;
  endTime?: string;
  workMode: 'ON_SITE' | 'REMOTE' | 'HYBRID';
  urgentHiring: boolean;
  moderationStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FLAGGED';
  publicationStatus: 'ACTIVE' | 'PAUSED' | 'CLOSED' | 'DRAFT';
  applicantCount: number;
  skills?: string[];
  locations?: any[];
  benefits?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationRecord {
  id: string;
  jobId: string;
  workerId: string;
  businessId: string;
  resumeId?: string;
  status: 'APPLIED' | 'VIEWED' | 'SHORTLISTED' | 'INTERVIEW' | 'SELECTED' | 'REJECTED' | 'WITHDRAWN';
  contactPreferences: string;
  contactConsent: boolean;
  coverNote?: string;
  matchScore?: number;
  appliedAt: string;
  updatedAt: string;
}

// In-Memory Fallback State (initialized with seed data)
const MEMORY_DB = {
  users: new Map<string, UserRecord>(),
  otpChallenges: new Map<string, { id: string; phoneNumber: string; codeHash: string; attempts: number; expiresAt: Date; verifiedAt?: Date }>(),
  workerProfiles: new Map<string, WorkerProfileRecord>(),
  businesses: new Map<string, BusinessRecord>(),
  jobs: new Map<string, JobRecord>(),
  applications: new Map<string, ApplicationRecord>(),
  interviews: new Map<string, any>(),
  conversations: new Map<string, any>(),
  messages: new Map<string, any[]>(),
  notifications: new Map<string, any[]>(),
  creditWallets: new Map<string, { availableCredits: number }>(),
  creditLedgers: new Map<string, any[]>(),
  subscriptions: new Map<string, any>(),
  orders: new Map<string, any>(),
  auditLogs: [] as any[],
  coupons: new Map<string, any>(),
};

// Seed initial memory state
function seedMemoryDb() {
  // Users
  const user1: UserRecord = {
    id: '11111111-1111-1111-1111-111111111111',
    mobile: '+919876543210',
    email: 'sanjay@example.com',
    fullName: 'Sanjay Kumar',
    accountStatus: 'ACTIVE',
    isActive: true,
    roles: ['WORKER'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const user2: UserRecord = {
    id: '33333333-3333-3333-3333-333333333333',
    mobile: '+919876543212',
    email: 'arun.owner@example.com',
    fullName: 'Arun Kumar',
    accountStatus: 'ACTIVE',
    isActive: true,
    roles: ['OWNER'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const adminUser: UserRecord = {
    id: '55555555-5555-5555-5555-555555555555',
    mobile: '+919876543299',
    email: 'admin@jobnest.in',
    fullName: 'System Admin',
    accountStatus: 'ACTIVE',
    isActive: true,
    roles: ['ADMIN'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  MEMORY_DB.users.set(user1.id, user1);
  MEMORY_DB.users.set(user2.id, user2);
  MEMORY_DB.users.set(adminUser.id, adminUser);

  // Worker Profile
  const worker1: WorkerProfileRecord = {
    id: 'wp-sanjay-1',
    userId: user1.id,
    educationStatus: 'COLLEGE',
    preferredEmploymentType: 'PART_TIME',
    gender: 'Male',
    profileCompletion: 85,
    isProfileComplete: true,
    skills: ['Customer Service', 'Cash Handling', 'Retail Billing'],
    locations: [{ city: 'Rasipuram', district: 'Namakkal', state: 'Tamil Nadu', latitude: 11.4589, longitude: 78.1882 }],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MEMORY_DB.workerProfiles.set(worker1.userId, worker1);

  // Business
  const biz1: BusinessRecord = {
    id: 'bbbbbbbb-1111-1111-1111-111111111111',
    ownerUserId: user2.id,
    businessName: 'GreenBite Restaurant & Cafe',
    legalBusinessName: 'GreenBite Food Ventures Pvt Ltd',
    businessType: 'Private Limited',
    businessCategory: 'Restaurant & Cafe',
    description: 'Premium vegetarian fine dining and evening snacks counter in Rasipuram.',
    phone: '+919876543212',
    email: 'contact@greenbite.in',
    employeeCount: '10-25',
    verificationStatus: 'VERIFIED',
    locations: [{ address: '12 Old Bus Stand Road', city: 'Rasipuram', district: 'Namakkal', state: 'Tamil Nadu', pincode: '637408', latitude: 11.4589, longitude: 78.1882 }],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MEMORY_DB.businesses.set(biz1.id, biz1);

  // Jobs
  const job1: JobRecord = {
    id: 'jjjjjjjj-1111-1111-1111-111111111111',
    businessId: biz1.id,
    createdBy: user2.id,
    title: 'Cafe Counter Service & Barista',
    description: 'Assisting with beverage orders, cashier register and parcel packaging during evening shifts.',
    categoryId: 'RESTAURANT',
    role: 'Counter Assistant',
    postingMode: 'QUICK',
    employmentType: 'PART_TIME',
    vacancies: 2,
    salaryType: 'FIXED',
    salaryAmount: 350,
    salaryMin: 350,
    salaryMax: 350,
    currency: 'INR',
    paymentFrequency: 'DAILY',
    experienceRequirement: 0,
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    startTime: '17:00',
    endTime: '22:00',
    workMode: 'ON_SITE',
    urgentHiring: true,
    moderationStatus: 'APPROVED',
    publicationStatus: 'ACTIVE',
    applicantCount: 2,
    skills: ['Customer Greeting', 'Basic Math'],
    locations: [{ city: 'Rasipuram', district: 'Namakkal', state: 'Tamil Nadu', latitude: 11.4589, longitude: 78.1882 }],
    benefits: ['Daily Meal Provided', 'Weekly Tip Share'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MEMORY_DB.jobs.set(job1.id, job1);

  // Credit Wallet & Subscription
  MEMORY_DB.creditWallets.set(biz1.id, { availableCredits: 75 });
  MEMORY_DB.subscriptions.set(biz1.id, {
    planId: 'starter',
    status: 'ACTIVE',
    startDate: '2026-11-01',
    endDate: '2026-12-01',
    renewalDate: '2026-12-01',
  });

  // Coupons
  MEMORY_DB.coupons.set('JOBNEST50', { code: 'JOBNEST50', discountType: 'PERCENTAGE', discountValue: 50, minOrderAmount: 399, isActive: true });
  MEMORY_DB.coupons.set('WELCOME200', { code: 'WELCOME200', discountType: 'FIXED', discountValue: 200, minOrderAmount: 499, isActive: true });
}

seedMemoryDb();

export class Repository {
  // Users
  static async findUserByMobile(mobile: string): Promise<UserRecord | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<UserRecord>(
        'SELECT * FROM users WHERE mobile = $1 LIMIT 1',
        [mobile]
      );
      if (rows.length > 0) {
        const roles = await DatabaseService.query(
          'SELECT role FROM user_roles WHERE user_id = $1',
          [rows[0].id]
        );
        rows[0].roles = roles.map((r: any) => r.role);
        return rows[0];
      }
      return null;
    }
    for (const user of MEMORY_DB.users.values()) {
      if (user.mobile === mobile) return user;
    }
    return null;
  }

  static async findUserById(id: string): Promise<UserRecord | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<UserRecord>(
        'SELECT * FROM users WHERE id = $1 LIMIT 1',
        [id]
      );
      if (rows.length > 0) {
        const roles = await DatabaseService.query(
          'SELECT role FROM user_roles WHERE user_id = $1',
          [rows[0].id]
        );
        rows[0].roles = roles.map((r: any) => r.role);
        return rows[0];
      }
      return null;
    }
    return MEMORY_DB.users.get(id) || null;
  }

  static async createUser(data: { mobile: string; fullName: string; role: 'WORKER' | 'OWNER' | 'ADMIN' }): Promise<UserRecord> {
    const userId = crypto.randomUUID();
    const now = new Date().toISOString();
    const newUser: UserRecord = {
      id: userId,
      mobile: data.mobile,
      fullName: data.fullName,
      accountStatus: 'ACTIVE',
      isActive: true,
      roles: [data.role],
      createdAt: now,
      updatedAt: now,
      phoneVerifiedAt: now,
    };

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        'INSERT INTO users (id, mobile, full_name, phone_verified_at) VALUES ($1, $2, $3, NOW())',
        [userId, data.mobile, data.fullName]
      );
      await DatabaseService.query(
        'INSERT INTO user_roles (user_id, role, is_primary) VALUES ($1, $2, true)',
        [userId, data.role]
      );
      return newUser;
    }

    MEMORY_DB.users.set(userId, newUser);
    return newUser;
  }

  // OTP Challenges
  static async saveOtpChallenge(phoneNumber: string, codeHash: string, expiresAt: Date): Promise<string> {
    const id = crypto.randomUUID();
    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        'INSERT INTO otp_challenges (id, phone_number, code_hash, expires_at) VALUES ($1, $2, $3, $4)',
        [id, phoneNumber, codeHash, expiresAt]
      );
      return id;
    }
    MEMORY_DB.otpChallenges.set(phoneNumber, {
      id,
      phoneNumber,
      codeHash,
      attempts: 0,
      expiresAt,
    });
    return id;
  }

  static async getLatestOtpChallenge(phoneNumber: string): Promise<any | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query(
        'SELECT * FROM otp_challenges WHERE phone_number = $1 ORDER BY created_at DESC LIMIT 1',
        [phoneNumber]
      );
      return rows[0] || null;
    }
    return MEMORY_DB.otpChallenges.get(phoneNumber) || null;
  }

  static async incrementOtpAttempts(id: string): Promise<void> {
    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        'UPDATE otp_challenges SET attempts = attempts + 1 WHERE id = $1',
        [id]
      );
      return;
    }
    for (const challenge of MEMORY_DB.otpChallenges.values()) {
      if (challenge.id === id) {
        challenge.attempts += 1;
        break;
      }
    }
  }

  static async markOtpVerified(id: string): Promise<void> {
    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        'UPDATE otp_challenges SET verified_at = NOW() WHERE id = $1',
        [id]
      );
      return;
    }
    for (const challenge of MEMORY_DB.otpChallenges.values()) {
      if (challenge.id === id) {
        challenge.verifiedAt = new Date();
        break;
      }
    }
  }

  // Worker Profiles
  static async getWorkerProfileByUserId(userId: string): Promise<WorkerProfileRecord | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<WorkerProfileRecord>(
        'SELECT * FROM worker_profiles WHERE user_id = $1 LIMIT 1',
        [userId]
      );
      return rows[0] || null;
    }
    return MEMORY_DB.workerProfiles.get(userId) || null;
  }

  static async saveWorkerProfile(profile: Partial<WorkerProfileRecord> & { userId: string }): Promise<WorkerProfileRecord> {
    const existing = MEMORY_DB.workerProfiles.get(profile.userId);
    const updated: WorkerProfileRecord = {
      id: existing?.id || crypto.randomUUID(),
      userId: profile.userId,
      educationStatus: profile.educationStatus || existing?.educationStatus || 'COLLEGE',
      preferredEmploymentType: profile.preferredEmploymentType || existing?.preferredEmploymentType || 'PART_TIME',
      gender: profile.gender || existing?.gender,
      bio: profile.bio || existing?.bio,
      profileCompletion: profile.profileCompletion || existing?.profileCompletion || 60,
      isProfileComplete: profile.isProfileComplete ?? existing?.isProfileComplete ?? false,
      education: profile.education || existing?.education || [],
      experience: profile.experience || existing?.experience || [],
      skills: profile.skills || existing?.skills || [],
      preferences: profile.preferences || existing?.preferences || {},
      availability: profile.availability || existing?.availability || {},
      locations: profile.locations || existing?.locations || [],
      resumes: profile.resumes || existing?.resumes || [],
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        `INSERT INTO worker_profiles (id, user_id, education_status, preferred_employment_type, profile_completion, is_profile_complete)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (user_id) DO UPDATE SET
         education_status = EXCLUDED.education_status,
         preferred_employment_type = EXCLUDED.preferred_employment_type,
         profile_completion = EXCLUDED.profile_completion,
         updated_at = NOW()`,
        [updated.id, updated.userId, updated.educationStatus, updated.preferredEmploymentType, updated.profileCompletion, updated.isProfileComplete]
      );
    }

    MEMORY_DB.workerProfiles.set(profile.userId, updated);
    return updated;
  }

  // Businesses
  static async getAllBusinesses(): Promise<BusinessRecord[]> {
    if (DatabaseService.isDbConnected()) {
      return await DatabaseService.query<BusinessRecord>(
        'SELECT * FROM businesses ORDER BY created_at DESC'
      );
    }
    return Array.from(MEMORY_DB.businesses.values());
  }

  static async getActiveVacanciesForBusiness(businessId: string): Promise<number> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<{ total: string | number }>(
        `SELECT COALESCE(SUM(vacancies), 0) AS total
         FROM jobs
         WHERE business_id = $1 AND publication_status = 'ACTIVE'`,
        [businessId]
      );
      return Number(rows[0]?.total || 0);
    }
    let total = 0;
    for (const job of MEMORY_DB.jobs.values()) {
      if (job.businessId === businessId && job.publicationStatus === 'ACTIVE') {
        total += Number(job.vacancies) || 1;
      }
    }
    return total;
  }

  static async getBusinessByOwnerId(ownerUserId: string): Promise<BusinessRecord | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<BusinessRecord>(
        'SELECT * FROM businesses WHERE owner_user_id = $1 LIMIT 1',
        [ownerUserId]
      );
      return rows[0] || null;
    }
    for (const biz of MEMORY_DB.businesses.values()) {
      if (biz.ownerUserId === ownerUserId) return biz;
    }
    return null;
  }

  static async getBusinessById(id: string): Promise<BusinessRecord | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<BusinessRecord>(
        'SELECT * FROM businesses WHERE id = $1 LIMIT 1',
        [id]
      );
      return rows[0] || null;
    }
    return MEMORY_DB.businesses.get(id) || null;
  }

  static async saveBusiness(bizData: Partial<BusinessRecord> & { ownerUserId: string }): Promise<BusinessRecord> {
    const existing = await this.getBusinessByOwnerId(bizData.ownerUserId);
    const id = existing?.id || crypto.randomUUID();
    const now = new Date().toISOString();
    const business: BusinessRecord = {
      id,
      ownerUserId: bizData.ownerUserId,
      businessName: bizData.businessName || existing?.businessName || 'My Business',
      legalBusinessName: bizData.legalBusinessName ?? existing?.legalBusinessName,
      businessType: bizData.businessType || existing?.businessType || 'Sole Proprietorship',
      businessCategory: bizData.businessCategory || existing?.businessCategory || 'Retail Store',
      description: bizData.description ?? existing?.description,
      logoStorageKey: bizData.logoStorageKey ?? existing?.logoStorageKey,
      phone: bizData.phone || existing?.phone || '+919876543212',
      email: bizData.email ?? existing?.email,
      website: bizData.website ?? existing?.website,
      employeeCount: bizData.employeeCount || existing?.employeeCount || '1-10',
      verificationStatus: bizData.verificationStatus || existing?.verificationStatus || 'PENDING',
      locations: bizData.locations || existing?.locations || [],
      documents: bizData.documents || existing?.documents || [],
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        `INSERT INTO businesses (id, owner_user_id, business_name, legal_business_name, business_type, business_category, description, logo_storage_key, phone, email, website, employee_count, verification_status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         ON CONFLICT (id) DO UPDATE SET
         business_name = EXCLUDED.business_name,
         legal_business_name = EXCLUDED.legal_business_name,
         business_type = EXCLUDED.business_type,
         business_category = EXCLUDED.business_category,
         description = EXCLUDED.description,
         logo_storage_key = EXCLUDED.logo_storage_key,
         phone = EXCLUDED.phone,
         email = EXCLUDED.email,
         website = EXCLUDED.website,
         employee_count = EXCLUDED.employee_count,
         verification_status = EXCLUDED.verification_status,
         updated_at = NOW()`,
        [
          business.id,
          business.ownerUserId,
          business.businessName,
          business.legalBusinessName || null,
          business.businessType,
          business.businessCategory,
          business.description || null,
          business.logoStorageKey || null,
          business.phone,
          business.email || null,
          business.website || null,
          business.employeeCount,
          business.verificationStatus,
        ]
      );
    }

    MEMORY_DB.businesses.set(business.id, business);
    return business;
  }

  // Jobs
  static async getAllJobs(filters?: { status?: string; category?: string; search?: string }): Promise<JobRecord[]> {
    if (DatabaseService.isDbConnected()) {
      let sql = 'SELECT * FROM jobs WHERE publication_status = $1';
      const params: any[] = [filters?.status || 'ACTIVE'];
      if (filters?.category) {
        params.push(filters.category);
        sql += ` AND category_id = $${params.length}`;
      }
      sql += ' ORDER BY created_at DESC';
      return await DatabaseService.query<JobRecord>(sql, params);
    }

    let result = Array.from(MEMORY_DB.jobs.values());
    if (filters?.status) {
      result = result.filter((j) => j.publicationStatus === filters.status);
    }
    if (filters?.category) {
      result = result.filter((j) => j.categoryId.toLowerCase() === filters.category?.toLowerCase());
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (j) => j.title.toLowerCase().includes(q) || j.description.toLowerCase().includes(q)
      );
    }
    return result;
  }

  static async getJobById(id: string): Promise<JobRecord | null> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query<JobRecord>(
        'SELECT * FROM jobs WHERE id = $1 LIMIT 1',
        [id]
      );
      return rows[0] || null;
    }
    return MEMORY_DB.jobs.get(id) || null;
  }

  static async saveJob(jobData: Partial<JobRecord> & { businessId: string; createdBy: string; title: string }): Promise<JobRecord> {
    const id = jobData.id || crypto.randomUUID();
    const now = new Date().toISOString();
    const job: JobRecord = {
      id,
      businessId: jobData.businessId,
      createdBy: jobData.createdBy,
      title: jobData.title,
      description: jobData.description || 'Job details and requirements',
      categoryId: jobData.categoryId || 'RESTAURANT',
      role: jobData.role,
      postingMode: jobData.postingMode || 'QUICK',
      employmentType: jobData.employmentType || 'PART_TIME',
      vacancies: jobData.vacancies || 1,
      salaryType: jobData.salaryType || 'FIXED',
      salaryAmount: jobData.salaryAmount,
      salaryMin: jobData.salaryMin || 350,
      salaryMax: jobData.salaryMax || 350,
      currency: jobData.currency || 'INR',
      paymentFrequency: jobData.paymentFrequency || 'DAILY',
      educationRequirement: jobData.educationRequirement,
      experienceRequirement: jobData.experienceRequirement || 0,
      workingDays: jobData.workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      startTime: jobData.startTime || '17:00',
      endTime: jobData.endTime || '22:00',
      workMode: jobData.workMode || 'ON_SITE',
      urgentHiring: jobData.urgentHiring || false,
      moderationStatus: jobData.moderationStatus || 'APPROVED',
      publicationStatus: jobData.publicationStatus || 'ACTIVE',
      applicantCount: jobData.applicantCount || 0,
      skills: jobData.skills || [],
      locations: jobData.locations || [],
      benefits: jobData.benefits || [],
      createdAt: now,
      updatedAt: now,
    };

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        `INSERT INTO jobs (id, business_id, created_by, title, description, category_id, employment_type, salary_min, salary_max, payment_frequency, publication_status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         ON CONFLICT (id) DO UPDATE SET
         title = EXCLUDED.title,
         description = EXCLUDED.description,
         publication_status = EXCLUDED.publication_status,
         updated_at = NOW()`,
        [job.id, job.businessId, job.createdBy, job.title, job.description, job.categoryId, job.employmentType, job.salaryMin, job.salaryMax, job.paymentFrequency, job.publicationStatus]
      );
    }

    MEMORY_DB.jobs.set(job.id, job);
    return job;
  }

  // Applications
  static async applyToJob(data: { jobId: string; workerId: string; businessId: string; coverNote?: string }): Promise<ApplicationRecord> {
    // Prevent duplicate applications
    for (const app of MEMORY_DB.applications.values()) {
      if (app.jobId === data.jobId && app.workerId === data.workerId) {
        throw new Error('You have already applied for this job');
      }
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const application: ApplicationRecord = {
      id,
      jobId: data.jobId,
      workerId: data.workerId,
      businessId: data.businessId,
      status: 'APPLIED',
      contactPreferences: 'IN_APP',
      contactConsent: true,
      coverNote: data.coverNote,
      matchScore: 88,
      appliedAt: now,
      updatedAt: now,
    };

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        `INSERT INTO applications (id, job_id, worker_id, business_id, status, cover_note, match_score)
         VALUES ($1, $2, $3, $4, 'APPLIED', $5, 88)`,
        [id, data.jobId, data.workerId, data.businessId, data.coverNote]
      );
    }

    MEMORY_DB.applications.set(id, application);

    // Update job applicant count
    const job = MEMORY_DB.jobs.get(data.jobId);
    if (job) {
      job.applicantCount += 1;
    }

    return application;
  }

  static async getApplicationsByWorkerId(workerId: string): Promise<ApplicationRecord[]> {
    if (DatabaseService.isDbConnected()) {
      return await DatabaseService.query<ApplicationRecord>(
        'SELECT * FROM applications WHERE worker_id = $1 ORDER BY applied_at DESC',
        [workerId]
      );
    }
    return Array.from(MEMORY_DB.applications.values()).filter((a) => a.workerId === workerId);
  }

  static async getApplicationsByBusinessId(businessId: string): Promise<ApplicationRecord[]> {
    if (DatabaseService.isDbConnected()) {
      return await DatabaseService.query<ApplicationRecord>(
        'SELECT * FROM applications WHERE business_id = $1 ORDER BY applied_at DESC',
        [businessId]
      );
    }
    return Array.from(MEMORY_DB.applications.values()).filter((a) => a.businessId === businessId);
  }

  // Monetization & Credits
  static async getCreditWallet(businessId: string): Promise<{ availableCredits: number }> {
    if (DatabaseService.isDbConnected()) {
      const rows = await DatabaseService.query(
        'SELECT available_credits FROM credit_wallets WHERE business_id = $1 LIMIT 1',
        [businessId]
      );
      if (rows.length > 0) return { availableCredits: rows[0].available_credits };
    }
    return MEMORY_DB.creditWallets.get(businessId) || { availableCredits: 0 };
  }

  static async deductCredits(businessId: string, amount: number, reason: string): Promise<{ success: boolean; newBalance: number }> {
    const wallet = await this.getCreditWallet(businessId);
    if (wallet.availableCredits < amount) {
      throw new Error(`Insufficient credits. Required: ${amount}, Available: ${wallet.availableCredits}`);
    }

    const newBalance = wallet.availableCredits - amount;

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        'UPDATE credit_wallets SET available_credits = $1 WHERE business_id = $2',
        [newBalance, businessId]
      );
      await DatabaseService.query(
        'INSERT INTO credit_ledger (wallet_id, credit_change, balance_after, reason) VALUES ((SELECT id FROM credit_wallets WHERE business_id = $1), $2, $3, $4)',
        [businessId, -amount, newBalance, reason]
      );
    }

    MEMORY_DB.creditWallets.set(businessId, { availableCredits: newBalance });
    return { success: true, newBalance };
  }

  static async addCredits(businessId: string, amount: number, reason: string): Promise<{ success: boolean; newBalance: number }> {
    const wallet = await this.getCreditWallet(businessId);
    const newBalance = wallet.availableCredits + amount;

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        `INSERT INTO credit_wallets (business_id, available_credits) VALUES ($1, $2)
         ON CONFLICT (business_id) DO UPDATE SET available_credits = $2`,
        [businessId, newBalance]
      );
    }

    MEMORY_DB.creditWallets.set(businessId, { availableCredits: newBalance });
    return { success: true, newBalance };
  }

  // Audit Logs
  static async logAudit(actorId: string | null, action: string, entityType: string, entityId: string, details?: any): Promise<void> {
    const log = {
      id: crypto.randomUUID(),
      actorId,
      action,
      entityType,
      entityId,
      details,
      createdAt: new Date().toISOString(),
    };

    if (DatabaseService.isDbConnected()) {
      await DatabaseService.query(
        'INSERT INTO audit_logs (id, actor_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
        [log.id, actorId, action, entityType, entityId, JSON.stringify(details || {})]
      );
    }

    MEMORY_DB.auditLogs.push(log);
    Logger.info(`Audit: ${action} on ${entityType}:${entityId}`, { actorId });
  }
}
