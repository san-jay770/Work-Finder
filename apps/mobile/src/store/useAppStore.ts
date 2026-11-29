import { create } from 'zustand';
import {
  User,
  WorkerProfile,
  Business,
  Job,
  Application,
  Interview,
  Message,
  UserRoleType,
  EmploymentType,
  ApplicationStatus,
  InterviewStatus,
  PayFrequency,
  WorkMode,
  BusinessCategory,
} from '@workapp/shared-types';
import {
  INITIAL_BUSINESSES,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_INTERVIEWS,
  INITIAL_MESSAGES,
} from '../constants/seedData';

interface AppState {
  // Identity & Multi-Role Architecture
  user: User | null;
  activeRole: UserRoleType;
  availableRoles: UserRoleType[];
  isAuthenticated: boolean;

  // Onboarding
  onboardingSelectedRole: UserRoleType | null;
  workerOnboardingStep: number;
  workerOnboardingData: Partial<WorkerProfile>;
  ownerOnboardingData: Partial<Business>;

  // Profiles
  workerProfile: WorkerProfile | null;
  currentBusiness: Business | null;
  businesses: Business[];

  // Jobs
  jobs: Job[];
  savedJobIds: string[];
  searchQuery: string;
  selectedCategory: string | null;
  selectedEmploymentType: EmploymentType | null;
  maxDistanceKm: number;
  minDailyPay: number;

  // Applications & Interactions
  applications: Application[];
  interviews: Interview[];
  messages: Message[];

  // Actions
  selectOnboardingRole: (role: UserRoleType) => void;
  updateWorkerOnboarding: (data: Partial<WorkerProfile>) => void;
  updateOwnerOnboarding: (data: Partial<Business>) => void;
  completeWorkerRegistration: (mobile: string, name: string) => void;
  completeOwnerRegistration: (mobile: string, name: string) => void;
  switchRole: (role: UserRoleType) => void;
  addRoleToAccount: (role: UserRoleType) => void;
  logout: () => void;

  // Job Actions
  toggleSaveJob: (jobId: string) => void;
  applyForJob: (jobId: string, coverNote: string, resumeUrl?: string) => { success: boolean; message: string };
  createJob: (jobData: Partial<Job>) => Job;
  updateJobStatus: (jobId: string, status: 'ACTIVE' | 'PAUSED' | 'CLOSED') => void;

  // Application Actions (Employer / Worker)
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus, note?: string) => void;
  scheduleInterview: (interviewData: Omit<Interview, 'id' | 'createdAt' | 'status'>) => Interview;
  respondToInterview: (interviewId: string, status: InterviewStatus) => void;

  // Messaging
  sendMessage: (receiverId: string, content: string, jobId?: string) => void;

  // Search & Filter Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: string | null) => void;
  setSelectedEmploymentType: (type: EmploymentType | null) => void;
  setMaxDistanceKm: (dist: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: {
    id: 'user-demo-id',
    mobile: '+91 98765 43210',
    email: 'karthik.student@example.com',
    name: 'Karthik S',
    roles: [UserRoleType.WORKER, UserRoleType.OWNER],
    activeRole: UserRoleType.WORKER,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  activeRole: UserRoleType.WORKER,
  availableRoles: [UserRoleType.WORKER, UserRoleType.OWNER],
  isAuthenticated: true,

  onboardingSelectedRole: null,
  workerOnboardingStep: 1,
  workerOnboardingData: {
    employmentType: EmploymentType.PART_TIME,
    fullName: 'Karthik S',
    age: 20,
    mobile: '+91 98765 43210',
    location: 'Rasipuram, Namakkal District',
    latitude: 11.4589,
    longitude: 78.1882,
    maxTravelKm: 10,
    isStudent: true,
    institutionType: 'College',
    studyYear: '3rd Year B.Sc Computer Science',
    shifts: ['Evening (5 PM - 10 PM)' as any],
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    expectedDailyPay: 350,
    skills: ['Customer Greeting', 'Counter Service', 'Basic Math'],
    profileCompleted: true,
    profileCompletionPercentage: 92,
  },
  ownerOnboardingData: {
    name: 'Murugan Tea Stall & Evening Snacks',
    category: BusinessCategory.TEA_SHOP,
    type: 'Local Shop',
    address: 'Old Bus Stand Road, Near Clock Tower',
    city: 'Rasipuram',
    district: 'Namakkal',
    state: 'Tamil Nadu',
    pincode: '637408',
    latitude: 11.4589,
    longitude: 78.1882,
  },

  workerProfile: {
    id: 'w-karthik',
    userId: 'user-demo-id',
    employmentType: EmploymentType.PART_TIME,
    fullName: 'Karthik S',
    age: 20,
    gender: 'Male',
    mobile: '+91 98765 43210',
    email: 'karthik.student@example.com',
    location: 'Rasipuram, Namakkal',
    latitude: 11.4589,
    longitude: 78.1882,
    maxTravelKm: 10,
    isStudent: true,
    institutionType: 'College',
    studyYear: '3rd Year B.Sc Computer Science',
    shifts: ['Evening (5 PM - 10 PM)' as any],
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    expectedDailyPay: 350,
    skills: ['Customer Greeting', 'Counter Service', 'Basic Math', 'UPI Billing'],
    preferredRoles: ['Tea Shop Assistant', 'Retail Cashier', 'Service Associate'],
    profileCompleted: true,
    profileCompletionPercentage: 92,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },

  currentBusiness: INITIAL_BUSINESSES[0],
  businesses: INITIAL_BUSINESSES,
  jobs: INITIAL_JOBS,
  savedJobIds: ['job-tea-shop-assistant'],
  searchQuery: '',
  selectedCategory: null,
  selectedEmploymentType: null,
  maxDistanceKm: 25,
  minDailyPay: 0,

  applications: INITIAL_APPLICATIONS,
  interviews: INITIAL_INTERVIEWS,
  messages: INITIAL_MESSAGES,

  selectOnboardingRole: (role) => set({ onboardingSelectedRole: role }),

  updateWorkerOnboarding: (data) =>
    set((state) => ({
      workerOnboardingData: { ...state.workerOnboardingData, ...data },
    })),

  updateOwnerOnboarding: (data) =>
    set((state) => ({
      ownerOnboardingData: { ...state.ownerOnboardingData, ...data },
    })),

  completeWorkerRegistration: (mobile, name) => {
    const newWorker: WorkerProfile = {
      id: `w-${Date.now()}`,
      userId: `u-${Date.now()}`,
      employmentType: get().workerOnboardingData.employmentType || EmploymentType.PART_TIME,
      fullName: name,
      mobile,
      location: get().workerOnboardingData.location || 'Rasipuram',
      skills: get().workerOnboardingData.skills || ['Communication', 'Punctuality'],
      preferredRoles: get().workerOnboardingData.preferredRoles || ['Assistant', 'Retail Associate'],
      shifts: get().workerOnboardingData.shifts || [],
      workingDays: get().workerOnboardingData.workingDays || [],
      profileCompleted: true,
      profileCompletionPercentage: 85,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...get().workerOnboardingData,
    };

    set((state) => ({
      isAuthenticated: true,
      activeRole: UserRoleType.WORKER,
      availableRoles: Array.from(new Set([...state.availableRoles, UserRoleType.WORKER])),
      workerProfile: newWorker,
      user: {
        id: newWorker.userId,
        mobile,
        name,
        roles: [UserRoleType.WORKER],
        activeRole: UserRoleType.WORKER,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  completeOwnerRegistration: (mobile, name) => {
    const newBiz: Business = {
      id: `biz-${Date.now()}`,
      ownerId: `u-${Date.now()}`,
      name: get().ownerOnboardingData.name || 'My Business',
      category: get().ownerOnboardingData.category || BusinessCategory.RETAIL,
      type: get().ownerOnboardingData.type || 'Small Business',
      description: get().ownerOnboardingData.description || 'Quality local business',
      address: get().ownerOnboardingData.address || 'Town Center',
      city: get().ownerOnboardingData.city || 'Rasipuram',
      district: get().ownerOnboardingData.district || 'Namakkal',
      state: 'Tamil Nadu',
      pincode: get().ownerOnboardingData.pincode || '637408',
      latitude: 11.4589,
      longitude: 78.1882,
      contactMobile: mobile,
      verification: { status: 'VERIFIED', documentType: 'GST', verifiedAt: new Date().toISOString() },
      createdAt: new Date().toISOString(),
      ...get().ownerOnboardingData,
    } as Business;

    set((state) => ({
      isAuthenticated: true,
      activeRole: UserRoleType.OWNER,
      availableRoles: Array.from(new Set([...state.availableRoles, UserRoleType.OWNER])),
      currentBusiness: newBiz,
      businesses: [newBiz, ...state.businesses],
      user: {
        id: newBiz.ownerId,
        mobile,
        name,
        roles: [UserRoleType.OWNER],
        activeRole: UserRoleType.OWNER,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  switchRole: (role) => {
    set({ activeRole: role });
  },

  addRoleToAccount: (role) => {
    set((state) => ({
      availableRoles: Array.from(new Set([...state.availableRoles, role])),
      activeRole: role,
    }));
  },

  logout: () => {
    set({ isAuthenticated: false, user: null });
  },

  toggleSaveJob: (jobId) => {
    set((state) => {
      const isSaved = state.savedJobIds.includes(jobId);
      return {
        savedJobIds: isSaved
          ? state.savedJobIds.filter((id) => id !== jobId)
          : [...state.savedJobIds, jobId],
      };
    });
  },

  applyForJob: (jobId, coverNote, resumeUrl) => {
    const state = get();
    const existing = state.applications.find(
      (a) => a.jobId === jobId && a.workerId === (state.workerProfile?.id || 'worker-karthik')
    );

    if (existing) {
      return { success: false, message: 'You have already applied for this position.' };
    }

    const job = state.jobs.find((j) => j.id === jobId);
    if (!job) return { success: false, message: 'Job not found.' };

    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId,
      workerId: state.workerProfile?.id || 'worker-karthik',
      businessId: job.businessId,
      status: ApplicationStatus.APPLIED,
      jobTitle: job.title,
      companyName: job.businessName,
      workerName: state.workerProfile?.fullName || 'Karthik S',
      workerSkills: state.workerProfile?.skills || ['Counter Service'],
      matchScore: job.matchScore || 85,
      coverNote,
      resumeUrl,
      appliedAt: new Date().toISOString(),
      events: [
        {
          id: `ev-${Date.now()}`,
          status: ApplicationStatus.APPLIED,
          note: 'Application submitted successfully',
          timestamp: new Date().toISOString(),
        },
      ],
    };

    // Update job applicant count
    const updatedJobs = state.jobs.map((j) =>
      j.id === jobId ? { ...j, applicantCount: j.applicantCount + 1 } : j
    );

    set((prev) => ({
      applications: [newApp, ...prev.applications],
      jobs: updatedJobs,
    }));

    return { success: true, message: 'Application submitted successfully!' };
  },

  createJob: (jobData) => {
    const state = get();
    const biz = state.currentBusiness || INITIAL_BUSINESSES[0];
    const newJob: Job = {
      id: `job-${Date.now()}`,
      businessId: biz.id,
      businessName: biz.name,
      businessCategory: biz.category,
      isVerifiedEmployer: biz.verification.status === 'VERIFIED',
      title: jobData.title || 'Untitled Vacancy',
      description: jobData.description || '',
      responsibilities: jobData.responsibilities || [],
      employmentType: jobData.employmentType || EmploymentType.PART_TIME,
      workMode: jobData.workMode || WorkMode.ON_SITE,
      postingMode: jobData.postingMode || 'QUICK',
      locationName: jobData.locationName || biz.address,
      city: jobData.city || biz.city,
      district: jobData.district || biz.district,
      state: 'Tamil Nadu',
      pincode: jobData.pincode || biz.pincode,
      latitude: biz.latitude,
      longitude: biz.longitude,
      salaryMin: Number(jobData.salaryMin) || 350,
      salaryMax: Number(jobData.salaryMax) || 350,
      currency: '₹',
      payFrequency: jobData.payFrequency || PayFrequency.DAILY,
      isNegotiable: !!jobData.isNegotiable,
      workTiming: jobData.workTiming || '5:00 PM - 10:00 PM',
      workingDays: jobData.workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      vacancies: Number(jobData.vacancies) || 1,
      minExperienceYears: Number(jobData.minExperienceYears) || 0,
      minAgeRequired: Number(jobData.minAgeRequired) || 18,
      requiredSkills: jobData.requiredSkills || ['Punctual', 'Honest'],
      status: 'ACTIVE',
      postedAt: new Date().toISOString(),
      applicantCount: 0,
      ...jobData,
    } as Job;

    set((prev) => ({ jobs: [newJob, ...prev.jobs] }));
    return newJob;
  },

  updateJobStatus: (jobId, status) => {
    set((state) => ({
      jobs: state.jobs.map((j) => (j.id === jobId ? { ...j, status } : j)),
    }));
  },

  updateApplicationStatus: (applicationId, status, note) => {
    set((state) => ({
      applications: state.applications.map((app) => {
        if (app.id !== applicationId) return app;
        return {
          ...app,
          status,
          events: [
            ...app.events,
            {
              id: `ev-${Date.now()}`,
              status,
              note: note || `Application status changed to ${status}`,
              timestamp: new Date().toISOString(),
            },
          ],
        };
      }),
    }));
  },

  scheduleInterview: (interviewData) => {
    const newInt: Interview = {
      id: `int-${Date.now()}`,
      status: InterviewStatus.SCHEDULED,
      createdAt: new Date().toISOString(),
      ...interviewData,
    };

    // Also update application status to INTERVIEW
    get().updateApplicationStatus(
      interviewData.applicationId,
      ApplicationStatus.INTERVIEW,
      `Interview scheduled on ${new Date(interviewData.scheduledAt).toLocaleDateString()}`
    );

    set((state) => ({ interviews: [newInt, ...state.interviews] }));
    return newInt;
  },

  respondToInterview: (interviewId, status) => {
    set((state) => ({
      interviews: state.interviews.map((i) => (i.id === interviewId ? { ...i, status } : i)),
    }));
  },

  sendMessage: (receiverId, content, jobId) => {
    const state = get();
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: `conv-${receiverId}`,
      senderId: state.user?.id || 'current-user',
      receiverId,
      senderRole: state.activeRole,
      content,
      jobId,
      read: false,
      createdAt: new Date().toISOString(),
    };

    set((prev) => ({ messages: [...prev.messages, newMsg] }));
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  setSelectedEmploymentType: (type) => set({ selectedEmploymentType: type }),
  setMaxDistanceKm: (dist) => set({ maxDistanceKm: dist }),
}));
