import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppLanguage, Job, Applicant, NotificationItem } from '../types';
import { translateText } from '../i18n/translateEngine';

export type ViewportMode = 'responsive' | '320' | '360' | '390' | '412' | '430';

interface AppContextType {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: (text: string) => string;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
  appliedJobIds: string[];
  applyToJob: (jobId: string) => boolean;
  isJobApplied: (jobId: string) => boolean;
  shortlistedApplicantIds: string[];
  toggleShortlistApplicant: (applicantId: string) => void;
  isApplicantShortlisted: (applicantId: string) => boolean;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  viewportMode: ViewportMode;
  setViewportMode: (mode: ViewportMode) => void;
  activeModalJob: Job | null;
  setActiveModalJob: (job: Job | null) => void;
  activeModalApplicant: Applicant | null;
  setActiveModalApplicant: (applicant: Applicant | null) => void;
  isPostJobModalOpen: boolean;
  setIsPostJobModalOpen: (open: boolean) => void;
  isManageJobModalOpen: boolean;
  setIsManageJobModalOpen: (open: boolean) => void;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;
  isNotificationPanelOpen: boolean;
  setIsNotificationPanelOpen: (open: boolean) => void;
  isNearbyMapModalOpen: boolean;
  setIsNearbyMapModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    return (localStorage.getItem('jobnest_lang') as AppLanguage) || 'en';
  });

  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('jobnest_saved_jobs');
      return saved ? JSON.parse(saved) : ['pt-1', 'ft-1'];
    } catch {
      return ['pt-1', 'ft-1'];
    }
  });

  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('jobnest_applied_jobs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [shortlistedApplicantIds, setShortlistedApplicantIds] = useState<string[]>([
    'app-1',
    'app-3',
  ]);

  const [selectedLocation, setSelectedLocation] = useState<string>('Rasipuram, Tamil Nadu');

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'New Opportunity in Rasipuram',
      description: 'Sri Murugan Tea Stall is urgently hiring for evening shift.',
      time: '10m ago',
      read: false,
      type: 'job',
    },
    {
      id: 'notif-2',
      title: 'Application Shortlisted!',
      description: 'TechNova Solutions reviewed your application for Software Developer.',
      time: '1h ago',
      read: false,
      type: 'application',
    },
    {
      id: 'notif-3',
      title: 'Profile 90% Complete',
      description: 'Add your skills to unlock highest match accuracy.',
      time: '1d ago',
      read: true,
      type: 'system',
    },
  ]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [viewportMode, setViewportMode] = useState<ViewportMode>('responsive');

  // Interactive Modals
  const [activeModalJob, setActiveModalJob] = useState<Job | null>(null);
  const [activeModalApplicant, setActiveModalApplicant] = useState<Applicant | null>(null);
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
  const [isManageJobModalOpen, setIsManageJobModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);
  const [isNearbyMapModalOpen, setIsNearbyMapModalOpen] = useState(false);

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
    localStorage.setItem('jobnest_lang', lang);
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) => {
      const exists = prev.includes(jobId);
      const next = exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
      localStorage.setItem('jobnest_saved_jobs', JSON.stringify(next));
      showToast(exists ? 'Job removed from saved list' : 'Job saved successfully! ⭐');
      return next;
    });
  };

  const isJobSaved = (jobId: string) => savedJobIds.includes(jobId);

  const applyToJob = (jobId: string) => {
    if (appliedJobIds.includes(jobId)) {
      showToast('You have already applied for this job.');
      return false;
    }
    const next = [...appliedJobIds, jobId];
    setAppliedJobIds(next);
    localStorage.setItem('jobnest_applied_jobs', JSON.stringify(next));
    showToast('Application submitted successfully! 🎉');
    return true;
  };

  const isJobApplied = (jobId: string) => appliedJobIds.includes(jobId);

  const toggleShortlistApplicant = (applicantId: string) => {
    setShortlistedApplicantIds((prev) => {
      const exists = prev.includes(applicantId);
      const next = exists ? prev.filter((id) => id !== applicantId) : [...prev, applicantId];
      showToast(exists ? 'Applicant un-shortlisted' : 'Applicant shortlisted! ✅');
      return next;
    });
  };

  const isApplicantShortlisted = (applicantId: string) =>
    shortlistedApplicantIds.includes(applicantId);

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read.');
  };

  const showToast = (msg: string) => {
    setToastMessage(translateText(msg, language));
  };

  const t = (text: string) => translateText(text, language);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        savedJobIds,
        toggleSaveJob,
        isJobSaved,
        appliedJobIds,
        applyToJob,
        isJobApplied,
        shortlistedApplicantIds,
        toggleShortlistApplicant,
        isApplicantShortlisted,
        selectedLocation,
        setSelectedLocation,
        notifications,
        markAllNotificationsRead,
        toastMessage,
        showToast,
        viewportMode,
        setViewportMode,
        activeModalJob,
        setActiveModalJob,
        activeModalApplicant,
        setActiveModalApplicant,
        isPostJobModalOpen,
        setIsPostJobModalOpen,
        isManageJobModalOpen,
        setIsManageJobModalOpen,
        isLocationModalOpen,
        setIsLocationModalOpen,
        isNotificationPanelOpen,
        setIsNotificationPanelOpen,
        isNearbyMapModalOpen,
        setIsNearbyMapModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
