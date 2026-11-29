export type AdminRoleType =
  | 'SUPER_ADMIN'
  | 'VERIFICATION_ADMIN'
  | 'MODERATION_ADMIN'
  | 'SUPPORT_ADMIN'
  | 'ANALYTICS_ADMIN';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  adminRole: AdminRoleType;
  avatar?: string;
  isActive: boolean;
  lastLoginAt?: string;
}

export interface AdminRoleDefinition {
  id: AdminRoleType;
  name: string;
  description: string;
  assignedAdminCount: number;
  permissions: string[];
}

export type AuditTargetType =
  | 'USER'
  | 'BUSINESS'
  | 'JOB'
  | 'VERIFICATION'
  | 'REPORT'
  | 'SETTING'
  | 'CATEGORY'
  | 'SKILL'
  | 'LOCATION'
  | 'ROLE'
  | 'AUTH';

export interface AdminAuditLog {
  id: string;
  adminUserId: string;
  adminName: string;
  action: string;
  targetType: AuditTargetType;
  targetId: string;
  targetName?: string;
  reason?: string;
  ipAddress?: string;
  createdAt: string;
}

export type VerificationDecisionType = 'VERIFIED' | 'REJECTED' | 'NEEDS_INFORMATION';

export interface VerificationDecision {
  id: string;
  verificationId: string;
  businessId: string;
  reviewerId: string;
  reviewerName: string;
  decision: VerificationDecisionType;
  reason?: string;
  reviewerNotes?: string;
  createdAt: string;
}

export type ModerationActionType =
  | 'APPROVE'
  | 'REJECT'
  | 'REQUEST_CHANGES'
  | 'PAUSE'
  | 'REMOVE'
  | 'ESCALATE';

export interface ModerationRecord {
  id: string;
  jobId: string;
  jobTitle: string;
  businessName: string;
  reviewerId: string;
  reviewerName: string;
  moderationAction: ModerationActionType;
  riskSignals: string[];
  riskPriority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  reason?: string;
  createdAt: string;
}

export type ReportCategory =
  | 'FAKE_JOB'
  | 'SUSPICIOUS_EMPLOYER'
  | 'UPFRONT_FEE'
  | 'MISLEADING_SALARY'
  | 'HARASSMENT'
  | 'SPAM'
  | 'IMPERSONATION'
  | 'DUPLICATE'
  | 'OTHER';

export type ReportStatus =
  | 'OPEN'
  | 'UNDER_REVIEW'
  | 'RESOLVED'
  | 'DISMISSED'
  | 'ESCALATED';

export interface AdminReport {
  id: string;
  reporterId: string;
  reporterName: string;
  targetType: 'JOB' | 'EMPLOYER' | 'WORKER';
  targetId: string;
  targetTitle: string;
  category: ReportCategory;
  description: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: ReportStatus;
  assignedAdminId?: string;
  assignedAdminName?: string;
  resolution?: string;
  internalNotes?: string;
  createdAt: string;
  resolvedAt?: string;
}

export type BroadcastAudience =
  | 'ALL_WORKERS'
  | 'PART_TIME_WORKERS'
  | 'FULL_TIME_WORKERS'
  | 'ALL_OWNERS'
  | 'VERIFIED_OWNERS'
  | 'ALL_USERS';

export type BroadcastType =
  | 'INFORMATION'
  | 'ACCOUNT_UPDATE'
  | 'SAFETY_ALERT'
  | 'PLATFORM_ANNOUNCEMENT'
  | 'MAINTENANCE_NOTICE';

export interface AdminBroadcastNotification {
  id: string;
  title: string;
  description: string;
  type: BroadcastType;
  targetAudience: BroadcastAudience;
  targetLocation: string;
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED' | 'CANCELLED';
  scheduledAt?: string;
  publishedAt?: string;
  createdAt: string;
}

export interface PlatformCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  parentCategory?: string;
  isActive: boolean;
  displayOrder: number;
  jobCount: number;
}

export interface PlatformSkill {
  id: string;
  name: string;
  group:
    | 'Programming'
    | 'Design'
    | 'Business'
    | 'Marketing'
    | 'Communication'
    | 'Finance'
    | 'Operations'
    | 'Retail'
    | 'Hospitality'
    | 'Logistics';
  isActive: boolean;
  usageCount: number;
}

export interface PlatformLocation {
  id: string;
  name: string;
  type: 'City' | 'District' | 'Town' | 'Locality';
  district: string;
  state: string;
  pincode?: string;
  isActive: boolean;
  jobCount: number;
}

export interface PlatformSettings {
  platformName: string;
  logoUrl: string;
  supportEmail: string;
  supportPhone: string;
  defaultLanguage: string;
  defaultJobExpiryDays: number;
  allowedEmploymentTypes: string[];
  autoVerifySmallBiz: boolean;
  requiredDocumentTypes: string[];
  maxUploadSizeMb: number;
  sessionDurationHours: number;
  mfaEnforced: boolean;
  maintenanceMode: boolean;
  maintenanceMessage: string;
}

export interface ManagedWorker {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  avatar: string;
  avatarBg: string;
  education: string;
  employmentPreference: 'Part-Time' | 'Full-Time';
  city: string;
  district: string;
  registeredDate: string;
  accountStatus: 'ACTIVE' | 'SUSPENDED' | 'UNDER_REVIEW';
  suspensionReason?: string;
  totalApplications: number;
  activeInterviews: number;
  hiredCount: number;
  reportsReceived: number;
}

export interface ManagedOwner {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  businessId: string;
  businessName: string;
  businessType: string;
  city: string;
  registeredDate: string;
  verificationStatus: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'SUSPENDED';
  accountStatus: 'ACTIVE' | 'SUSPENDED' | 'UNDER_REVIEW';
  suspensionReason?: string;
  activeJobs: number;
  totalApplicants: number;
}

export interface ManagedBusiness {
  id: string;
  businessName: string;
  businessType: string;
  category: string;
  ownerId: string;
  ownerName: string;
  city: string;
  district: string;
  state: string;
  branchCount: number;
  verificationStatus: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'SUSPENDED';
  activeJobs: number;
  totalApplicants: number;
  registrationDate: string;
  fssaiNumber?: string;
  gstNumber?: string;
  udyamNumber?: string;
  documentFiles?: { name: string; type: string; size: string; status: string }[];
}
