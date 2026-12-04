import { ApplicationStatus, EmploymentType } from './jobs';

export interface ApplicationEvent {
  id: string;
  applicationId: string;
  previousStatus: ApplicationStatus;
  newStatus: ApplicationStatus;
  actorUserId: string;
  actorRole: 'worker' | 'owner' | 'system';
  reason?: string;
  createdAt: string;
}

export type InterviewStatus =
  | 'SCHEDULED'
  | 'ACCEPTED'
  | 'RESCHEDULE_REQUESTED'
  | 'RESCHEDULED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'DECLINED';

export type InterviewMode = 'In-Person' | 'Phone' | 'Video';

export interface InterviewRescheduleRequest {
  preferredDate: string;
  preferredTime: string;
  reason?: string;
  requestedAt: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  jobId: string;
  jobTitle: string;
  businessName: string;
  candidateName: string;
  candidatePhone?: string;
  candidateEmail?: string;
  candidateAvatar?: string;
  workerId: string;
  ownerId: string;
  scheduledDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM AM/PM
  endTime: string; // HH:MM AM/PM
  mode: InterviewMode;
  location?: string;
  meetingLink?: string;
  instructions?: string;
  recruiterContact?: string;
  status: InterviewStatus;
  workerResponse?: 'ACCEPTED' | 'DECLINED' | 'RESCHEDULE_REQUESTED';
  rescheduleRequest?: InterviewRescheduleRequest;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  jobId: string;
  jobTitle: string;
  businessName: string;
  salary: string;
  employmentType: EmploymentType | string;
  applicationId?: string;
  workerId: string;
  workerName: string;
  workerAvatar?: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar?: string;
  lastMessageText: string;
  lastMessageAt: string;
  unreadWorkerCount: number;
  unreadOwnerCount: number;
  createdAt: string;
}

export interface MessageAttachment {
  name: string;
  size?: string;
  url?: string;
  type?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderRole: 'worker' | 'owner';
  senderName: string;
  messageText: string;
  attachmentReference?: MessageAttachment;
  sentAt: string;
  readAt?: string;
  deliveryStatus: 'sending' | 'sent' | 'delivered' | 'read';
}

export type NotificationType =
  | 'APPLICATIONS'
  | 'INTERVIEWS'
  | 'MESSAGES'
  | 'JOBS'
  | 'ACCOUNT';

export interface AppNotification {
  id: string;
  userId: string;
  userRole: 'worker' | 'owner' | 'all';
  type: NotificationType;
  title: string;
  body: string;
  relatedJobId?: string;
  relatedApplicationId?: string;
  relatedInterviewId?: string;
  relatedConversationId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface CandidateWorkExperience {
  company: string;
  jobTitle: string;
  duration: string;
  responsibilities: string;
}

export interface CandidateProfile {
  id: string;
  fullName: string;
  phone?: string;
  email?: string;
  avatar: string;
  avatarBg: string;
  city: string;
  district: string;
  state: string;
  profileCompletionPercentage: number;
  isVerified: boolean;
  educationType: 'School' | 'College' | 'Graduate' | 'Not Studying';
  institution: string;
  degree?: string;
  department?: string;
  branch?: string;
  year?: string;
  qualification: string;
  skills: string[];
  isFresher: boolean;
  experienceSummary: string;
  workExperiences?: CandidateWorkExperience[];
  preferredRole: string;
  employmentPreference: 'Part-Time' | 'Full-Time' | 'Any';
  expectedSalary: string;
  availability: string;
  preferredWorkMode: 'On-site' | 'Hybrid' | 'Remote';
  resumeFileName?: string;
  resumeUrl?: string;
  appliedDate?: string;
  matchScore?: number;
}
