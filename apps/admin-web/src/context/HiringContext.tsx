import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ApplicationEvent,
  Interview,
  InterviewStatus,
  CandidateProfile,
} from '../types/hiring';
import { ApplicationStatus } from '../types/jobs';
import { SEED_CANDIDATE_PROFILES, SEED_INTERVIEWS } from '../data/hiringMockData';
import { useAuth } from './AuthContext';
import { useJob } from './JobContext';
import { useNotification } from './NotificationContext';
import { useApp } from './AppContext';

interface HiringContextType {
  interviews: Interview[];
  applicationEvents: ApplicationEvent[];
  candidateProfiles: CandidateProfile[];
  scheduleInterview: (
    data: Omit<Interview, 'id' | 'status' | 'createdAt' | 'updatedAt'>
  ) => Interview;
  respondToInterview: (
    interviewId: string,
    response: 'ACCEPTED' | 'DECLINED' | 'RESCHEDULE_REQUESTED',
    rescheduleDetails?: { preferredDate: string; preferredTime: string; reason?: string }
  ) => void;
  confirmReschedule: (
    interviewId: string,
    newDate: string,
    newStartTime: string,
    newEndTime: string
  ) => void;
  updateInterviewStatus: (interviewId: string, status: InterviewStatus) => void;
  getInterviewsForWorker: (workerId?: string) => Interview[];
  getInterviewsForOwner: (ownerId?: string) => Interview[];
  getInterviewById: (interviewId: string) => Interview | undefined;
  getCandidateProfileById: (candidateId: string) => CandidateProfile | undefined;
  getCandidateProfileByName: (name: string) => CandidateProfile | undefined;
  recordStatusEvent: (
    applicationId: string,
    previousStatus: ApplicationStatus,
    newStatus: ApplicationStatus,
    actorId: string,
    actorRole: 'worker' | 'owner' | 'system',
    reason?: string
  ) => ApplicationEvent;
  getApplicationEvents: (applicationId: string) => ApplicationEvent[];
  shortlistCandidate: (applicationId: string, actorId?: string) => boolean;
  rejectCandidate: (applicationId: string, actorId?: string, reason?: string) => boolean;
  selectCandidate: (applicationId: string, actorId?: string) => boolean;
  hireCandidate: (applicationId: string, actorId?: string) => boolean;
  markApplicationViewed: (applicationId: string) => void;
}

const HiringContext = createContext<HiringContextType | undefined>(undefined);

const INTERVIEWS_STORAGE_KEY = 'jobnest_interviews_v1';
const EVENTS_STORAGE_KEY = 'jobnest_app_events_v1';
const CANDIDATES_STORAGE_KEY = 'jobnest_candidates_v1';

export const HiringProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { applications, updateApplicationStatus, getApplicationById } = useJob();
  const { addNotification } = useNotification();
  const { showToast } = useApp();

  const [interviews, setInterviews] = useState<Interview[]>(() => {
    try {
      const stored = localStorage.getItem(INTERVIEWS_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse interviews from localStorage:', e);
    }
    return SEED_INTERVIEWS;
  });

  const [applicationEvents, setApplicationEvents] = useState<ApplicationEvent[]>(() => {
    try {
      const stored = localStorage.getItem(EVENTS_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse application events from localStorage:', e);
    }
    // Seed default events
    return [
      {
        id: 'ev-1',
        applicationId: 'app-01',
        previousStatus: 'APPLIED',
        newStatus: 'VIEWED',
        actorUserId: 'owner-demo',
        actorRole: 'owner',
        reason: 'Employer reviewed candidate application.',
        createdAt: '2026-11-28T09:15:00Z',
      },
      {
        id: 'ev-2',
        applicationId: 'app-01',
        previousStatus: 'VIEWED',
        newStatus: 'SHORTLISTED',
        actorUserId: 'owner-demo',
        actorRole: 'owner',
        reason: 'Candidate matched requirement for tea counter assistant.',
        createdAt: '2026-11-28T09:45:00Z',
      },
      {
        id: 'ev-3',
        applicationId: 'app-01',
        previousStatus: 'SHORTLISTED',
        newStatus: 'INTERVIEW',
        actorUserId: 'owner-demo',
        actorRole: 'owner',
        reason: 'In-person interview scheduled for Nov 30 at 11 AM.',
        createdAt: '2026-11-28T10:00:00Z',
      },
    ];
  });

  const [candidateProfiles] = useState<CandidateProfile[]>(SEED_CANDIDATE_PROFILES);

  useEffect(() => {
    try {
      localStorage.setItem(INTERVIEWS_STORAGE_KEY, JSON.stringify(interviews));
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(applicationEvents));
    } catch (e) {
      console.warn('Failed to persist hiring state to localStorage:', e);
    }
  }, [interviews, applicationEvents]);

  const recordStatusEvent = (
    applicationId: string,
    previousStatus: ApplicationStatus,
    newStatus: ApplicationStatus,
    actorId: string,
    actorRole: 'worker' | 'owner' | 'system',
    reason?: string
  ): ApplicationEvent => {
    const newEvent: ApplicationEvent = {
      id: `ev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      applicationId,
      previousStatus,
      newStatus,
      actorUserId: actorId,
      actorRole,
      reason,
      createdAt: new Date().toISOString(),
    };
    setApplicationEvents((prev) => [newEvent, ...prev]);
    return newEvent;
  };

  const getApplicationEvents = (applicationId: string): ApplicationEvent[] => {
    return applicationEvents.filter((ev) => ev.applicationId === applicationId);
  };

  const getCandidateProfileById = (candidateId: string): CandidateProfile | undefined => {
    return candidateProfiles.find((c) => c.id === candidateId);
  };

  const getCandidateProfileByName = (name: string): CandidateProfile | undefined => {
    const trimmed = name.trim().toLowerCase();
    return candidateProfiles.find(
      (c) => c.fullName.toLowerCase().includes(trimmed) || trimmed.includes(c.fullName.toLowerCase())
    );
  };

  // Status transitions
  const markApplicationViewed = (applicationId: string) => {
    const app = getApplicationById(applicationId);
    if (!app || app.status !== 'APPLIED') return;
    updateApplicationStatus(applicationId, 'VIEWED', 'Employer opened and reviewed application.');
    recordStatusEvent(applicationId, 'APPLIED', 'VIEWED', user?.id || 'owner-demo', 'owner', 'Application opened by employer.');
  };

  const shortlistCandidate = (applicationId: string, actorId?: string): boolean => {
    const app = getApplicationById(applicationId);
    if (!app) return false;
    if (app.status === 'REJECTED' || app.status === 'WITHDRAWN' || app.status === 'HIRED') {
      showToast(`Cannot shortlist application in ${app.status} status.`);
      return false;
    }

    const prev = app.status;
    updateApplicationStatus(applicationId, 'SHORTLISTED', 'Candidate shortlisted for interview round.');
    recordStatusEvent(applicationId, prev, 'SHORTLISTED', actorId || user?.id || 'owner-demo', 'owner', 'Shortlisted by hiring manager.');

    addNotification({
      userId: app.workerId,
      userRole: 'worker',
      type: 'APPLICATIONS',
      title: 'You are Shortlisted! ⭐',
      body: `Congratulations! ${app.businessName} has shortlisted your application for ${app.jobTitle}.`,
      relatedApplicationId: applicationId,
      relatedJobId: app.jobId,
    });

    showToast(`${app.workerName} has been shortlisted.`);
    return true;
  };

  const rejectCandidate = (applicationId: string, actorId?: string, reason?: string): boolean => {
    const app = getApplicationById(applicationId);
    if (!app) return false;
    if (app.status === 'HIRED' || app.status === 'WITHDRAWN') {
      showToast(`Cannot reject application in ${app.status} status.`);
      return false;
    }

    const prev = app.status;
    updateApplicationStatus(applicationId, 'REJECTED', reason || 'Position filled or criteria mismatch.');
    recordStatusEvent(applicationId, prev, 'REJECTED', actorId || user?.id || 'owner-demo', 'owner', reason || 'Internal criteria mismatch.');

    addNotification({
      userId: app.workerId,
      userRole: 'worker',
      type: 'APPLICATIONS',
      title: 'Application Update: Status Closed',
      body: `Thank you for your interest in ${app.jobTitle} at ${app.businessName}. The employer has closed this application round.`,
      relatedApplicationId: applicationId,
      relatedJobId: app.jobId,
    });

    showToast('Application marked as Rejected.');
    return true;
  };

  const selectCandidate = (applicationId: string, actorId?: string): boolean => {
    const app = getApplicationById(applicationId);
    if (!app) return false;
    if (app.status === 'REJECTED' || app.status === 'WITHDRAWN') {
      showToast('Cannot select an inactive application.');
      return false;
    }

    const prev = app.status;
    updateApplicationStatus(applicationId, 'SELECTED', 'Candidate selected after successful evaluation.');
    recordStatusEvent(applicationId, prev, 'SELECTED', actorId || user?.id || 'owner-demo', 'owner', 'Candidate passed all interview rounds.');

    addNotification({
      userId: app.workerId,
      userRole: 'worker',
      type: 'APPLICATIONS',
      title: 'Congratulations! You are Selected! 🎉',
      body: `${app.businessName} has selected you for ${app.jobTitle}. Check your messages for joining details.`,
      relatedApplicationId: applicationId,
      relatedJobId: app.jobId,
    });

    showToast(`${app.workerName} is Selected! 🎉`);
    return true;
  };

  const hireCandidate = (applicationId: string, actorId?: string): boolean => {
    const app = getApplicationById(applicationId);
    if (!app) return false;

    const prev = app.status;
    updateApplicationStatus(applicationId, 'HIRED', 'Candidate hired and onboarding confirmed.');
    recordStatusEvent(applicationId, prev, 'HIRED', actorId || user?.id || 'owner-demo', 'owner', 'Hiring and joining confirmed.');

    addNotification({
      userId: app.workerId,
      userRole: 'worker',
      type: 'APPLICATIONS',
      title: 'Hired! Welcome to the Team 🤝',
      body: `Official confirmation: You are hired for ${app.jobTitle} at ${app.businessName}!`,
      relatedApplicationId: applicationId,
      relatedJobId: app.jobId,
    });

    showToast(`${app.workerName} marked as Hired! 🤝`);
    return true;
  };

  // Interview Management
  const scheduleInterview = (
    data: Omit<Interview, 'id' | 'status' | 'createdAt' | 'updatedAt'>
  ): Interview => {
    const newInterviewId = `int-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newInterview: Interview = {
      ...data,
      id: newInterviewId,
      status: 'SCHEDULED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setInterviews((prev) => [newInterview, ...prev]);

    // Update application status to INTERVIEW
    const app = getApplicationById(data.applicationId);
    if (app && app.status !== 'INTERVIEW') {
      const prev = app.status;
      updateApplicationStatus(
        data.applicationId,
        'INTERVIEW',
        `Interview scheduled for ${data.scheduledDate} at ${data.startTime}`
      );
      recordStatusEvent(
        data.applicationId,
        prev,
        'INTERVIEW',
        user?.id || 'owner-demo',
        'owner',
        `Interview scheduled (${data.mode}) on ${data.scheduledDate} at ${data.startTime}.`
      );
    }

    // Trigger notification to worker
    addNotification({
      userId: data.workerId,
      userRole: 'worker',
      type: 'INTERVIEWS',
      title: 'Interview Invitation Received 🗓️',
      body: `${data.businessName} invited you for a ${data.mode} interview for ${data.jobTitle} on ${data.scheduledDate} at ${data.startTime}.`,
      relatedInterviewId: newInterviewId,
      relatedApplicationId: data.applicationId,
      relatedJobId: data.jobId,
    });

    showToast(`Interview scheduled for ${data.candidateName}! 🗓️`);
    return newInterview;
  };

  const respondToInterview = (
    interviewId: string,
    response: 'ACCEPTED' | 'DECLINED' | 'RESCHEDULE_REQUESTED',
    rescheduleDetails?: { preferredDate: string; preferredTime: string; reason?: string }
  ) => {
    setInterviews((prev) =>
      prev.map((i) => {
        if (i.id !== interviewId) return i;

        const updatedStatus: InterviewStatus =
          response === 'ACCEPTED'
            ? 'ACCEPTED'
            : response === 'DECLINED'
            ? 'DECLINED'
            : 'RESCHEDULE_REQUESTED';

        const updatedInterview: Interview = {
          ...i,
          status: updatedStatus,
          workerResponse: response,
          updatedAt: new Date().toISOString(),
          rescheduleRequest:
            response === 'RESCHEDULE_REQUESTED' && rescheduleDetails
              ? {
                  preferredDate: rescheduleDetails.preferredDate,
                  preferredTime: rescheduleDetails.preferredTime,
                  reason: rescheduleDetails.reason,
                  requestedAt: new Date().toISOString(),
                }
              : i.rescheduleRequest,
        };

        // Notify employer
        if (response === 'ACCEPTED') {
          addNotification({
            userId: i.ownerId,
            userRole: 'owner',
            type: 'INTERVIEWS',
            title: 'Candidate Accepted Interview ✅',
            body: `${i.candidateName} accepted the interview for ${i.jobTitle} on ${i.scheduledDate} at ${i.startTime}.`,
            relatedInterviewId: i.id,
            relatedApplicationId: i.applicationId,
          });
          showToast('Interview invitation accepted!');
        } else if (response === 'RESCHEDULE_REQUESTED') {
          addNotification({
            userId: i.ownerId,
            userRole: 'owner',
            type: 'INTERVIEWS',
            title: 'Reschedule Request Received ⏰',
            body: `${i.candidateName} requested to reschedule the interview to ${rescheduleDetails?.preferredDate} at ${rescheduleDetails?.preferredTime}.`,
            relatedInterviewId: i.id,
            relatedApplicationId: i.applicationId,
          });
          showToast('Reschedule request sent to employer.');
        } else {
          addNotification({
            userId: i.ownerId,
            userRole: 'owner',
            type: 'INTERVIEWS',
            title: 'Interview Declined ❌',
            body: `${i.candidateName} declined the interview invitation for ${i.jobTitle}.`,
            relatedInterviewId: i.id,
            relatedApplicationId: i.applicationId,
          });
          showToast('Interview declined.');
        }

        return updatedInterview;
      })
    );
  };

  const confirmReschedule = (
    interviewId: string,
    newDate: string,
    newStartTime: string,
    newEndTime: string
  ) => {
    setInterviews((prev) =>
      prev.map((i) => {
        if (i.id !== interviewId) return i;
        const updated: Interview = {
          ...i,
          scheduledDate: newDate,
          startTime: newStartTime,
          endTime: newEndTime,
          status: 'RESCHEDULED',
          workerResponse: undefined,
          updatedAt: new Date().toISOString(),
        };

        addNotification({
          userId: i.workerId,
          userRole: 'worker',
          type: 'INTERVIEWS',
          title: 'Interview Rescheduled 📅',
          body: `${i.businessName} rescheduled your interview for ${i.jobTitle} to ${newDate} at ${newStartTime}.`,
          relatedInterviewId: i.id,
          relatedApplicationId: i.applicationId,
        });

        showToast(`Interview rescheduled to ${newDate} at ${newStartTime}!`);
        return updated;
      })
    );
  };

  const updateInterviewStatus = (interviewId: string, status: InterviewStatus) => {
    setInterviews((prev) =>
      prev.map((i) => (i.id === interviewId ? { ...i, status, updatedAt: new Date().toISOString() } : i))
    );
  };

  const getInterviewsForWorker = (workerId?: string): Interview[] => {
    const targetWorkerId = workerId || user?.id || 'worker-demo-1';
    return interviews.filter(
      (i) => i.workerId === targetWorkerId || i.workerId === 'worker-demo-1'
    );
  };

  const getInterviewsForOwner = (ownerId?: string): Interview[] => {
    const targetOwnerId = ownerId || user?.id || 'owner-demo';
    return interviews.filter(
      (i) => i.ownerId === targetOwnerId || i.ownerId === 'owner-demo' || i.ownerId === 'owner-corporate'
    );
  };

  const getInterviewById = (interviewId: string): Interview | undefined => {
    return interviews.find((i) => i.id === interviewId);
  };

  return (
    <HiringContext.Provider
      value={{
        interviews,
        applicationEvents,
        candidateProfiles,
        scheduleInterview,
        respondToInterview,
        confirmReschedule,
        updateInterviewStatus,
        getInterviewsForWorker,
        getInterviewsForOwner,
        getInterviewById,
        getCandidateProfileById,
        getCandidateProfileByName,
        recordStatusEvent,
        getApplicationEvents,
        shortlistCandidate,
        rejectCandidate,
        selectCandidate,
        hireCandidate,
        markApplicationViewed,
      }}
    >
      {children}
    </HiringContext.Provider>
  );
};

export const useHiring = (): HiringContextType => {
  const context = useContext(HiringContext);
  if (!context) {
    throw new Error('useHiring must be used within a HiringProvider');
  }
  return context;
};
