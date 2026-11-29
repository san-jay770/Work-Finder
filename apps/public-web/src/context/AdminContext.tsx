import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AdminUser,
  AdminRoleType,
  AdminRoleDefinition,
  AdminAuditLog,
  AdminReport,
  AdminBroadcastNotification,
  PlatformCategory,
  PlatformSkill,
  PlatformLocation,
  PlatformSettings,
  ManagedWorker,
  ManagedOwner,
  ManagedBusiness,
  ModerationRecord,
  ModerationActionType,
  AuditTargetType,
} from '../types/admin';
import {
  DEMO_ADMIN_USER,
  SEED_MANAGED_WORKERS,
  SEED_MANAGED_OWNERS,
  SEED_MANAGED_BUSINESSES,
  SEED_MODERATION_QUEUE,
  SEED_ADMIN_REPORTS,
  SEED_CATEGORIES,
  SEED_SKILLS,
  SEED_LOCATIONS,
  SEED_BROADCASTS,
  SEED_AUDIT_LOGS,
  SEED_ROLES,
  SEED_SETTINGS,
} from '../data/adminMockData';

interface AdminContextType {
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => { success: boolean; mfaRequired?: boolean; error?: string };
  verifyMfa: (code: string) => boolean;
  logout: () => void;

  // Data
  workers: ManagedWorker[];
  owners: ManagedOwner[];
  businesses: ManagedBusiness[];
  moderationQueue: ModerationRecord[];
  reports: AdminReport[];
  categories: PlatformCategory[];
  skills: PlatformSkill[];
  locations: PlatformLocation[];
  broadcasts: AdminBroadcastNotification[];
  auditLogs: AdminAuditLog[];
  roles: AdminRoleDefinition[];
  settings: PlatformSettings;

  // Actions
  suspendWorker: (workerId: string, reason: string) => void;
  restoreWorker: (workerId: string) => void;
  suspendOwner: (ownerId: string, reason: string) => void;
  restoreOwner: (ownerId: string) => void;
  approveBusinessVerification: (businessId: string, notes?: string) => void;
  rejectBusinessVerification: (businessId: string, reason: string, notes?: string) => void;
  requestMoreVerificationInfo: (businessId: string, missingDocs: string) => void;
  moderateJob: (jobId: string, action: ModerationActionType, reason?: string) => void;
  resolveReport: (reportId: string, resolution: string) => void;
  dismissReport: (reportId: string) => void;
  addCategory: (category: Partial<PlatformCategory>) => void;
  updateCategory: (id: string, updates: Partial<PlatformCategory>) => void;
  toggleCategoryStatus: (id: string) => void;
  addSkill: (skill: Partial<PlatformSkill>) => void;
  updateSkill: (id: string, updates: Partial<PlatformSkill>) => void;
  addLocation: (loc: Partial<PlatformLocation>) => void;
  toggleLocationStatus: (id: string) => void;
  createBroadcast: (broadcast: Partial<AdminBroadcastNotification>) => void;
  publishBroadcast: (id: string) => void;
  updateSettings: (newSettings: Partial<PlatformSettings>) => void;
  recordAuditLog: (
    action: string,
    targetType: AuditTargetType,
    targetId: string,
    targetName?: string,
    reason?: string
  ) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_AUTH_KEY = 'jobnest_admin_auth_v1';
const ADMIN_STATE_KEY = 'jobnest_admin_state_v1';

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    try {
      const stored = localStorage.getItem(ADMIN_AUTH_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse admin auth:', e);
    }
    // Default demo authenticated for seamless prototype testing
    return DEMO_ADMIN_USER;
  });

  const [workers, setWorkers] = useState<ManagedWorker[]>(SEED_MANAGED_WORKERS);
  const [owners, setOwners] = useState<ManagedOwner[]>(SEED_MANAGED_OWNERS);
  const [businesses, setBusinesses] = useState<ManagedBusiness[]>(SEED_MANAGED_BUSINESSES);
  const [moderationQueue, setModerationQueue] = useState<ModerationRecord[]>(SEED_MODERATION_QUEUE);
  const [reports, setReports] = useState<AdminReport[]>(SEED_ADMIN_REPORTS);
  const [categories, setCategories] = useState<PlatformCategory[]>(SEED_CATEGORIES);
  const [skills, setSkills] = useState<PlatformSkill[]>(SEED_SKILLS);
  const [locations, setLocations] = useState<PlatformLocation[]>(SEED_LOCATIONS);
  const [broadcasts, setBroadcasts] = useState<AdminBroadcastNotification[]>(SEED_BROADCASTS);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(SEED_AUDIT_LOGS);
  const [roles, setRoles] = useState<AdminRoleDefinition[]>(SEED_ROLES);
  const [settings, setSettings] = useState<PlatformSettings>(SEED_SETTINGS);

  useEffect(() => {
    try {
      if (adminUser) {
        localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(adminUser));
      } else {
        localStorage.removeItem(ADMIN_AUTH_KEY);
      }
    } catch (e) {
      console.warn('Failed to save admin auth:', e);
    }
  }, [adminUser]);

  const recordAuditLog = (
    action: string,
    targetType: AuditTargetType,
    targetId: string,
    targetName?: string,
    reason?: string
  ) => {
    const newLog: AdminAuditLog = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      adminUserId: adminUser?.id || 'admin-super-01',
      adminName: adminUser?.name || 'Administrator',
      action,
      targetType,
      targetId,
      targetName,
      reason,
      ipAddress: '103.21.144.12',
      createdAt: new Date().toISOString(),
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const login = (email: string, pass: string) => {
    if (email.toLowerCase().includes('admin') || email === 'admin@workfinder.in') {
      return { success: true, mfaRequired: true };
    }
    return { success: false, error: 'Invalid admin credentials.' };
  };

  const verifyMfa = (code: string) => {
    if (code.length === 6 || code === '123456') {
      setAdminUser(DEMO_ADMIN_USER);
      recordAuditLog('ADMIN_LOGIN_MFA_SUCCESS', 'AUTH', DEMO_ADMIN_USER.id, DEMO_ADMIN_USER.email, '2FA verified');
      return true;
    }
    return false;
  };

  const logout = () => {
    if (adminUser) {
      recordAuditLog('ADMIN_LOGOUT', 'AUTH', adminUser.id, adminUser.email, 'User logged out');
    }
    setAdminUser(null);
  };

  // Worker Actions
  const suspendWorker = (workerId: string, reason: string) => {
    setWorkers((prev) =>
      prev.map((w) =>
        w.id === workerId ? { ...w, accountStatus: 'SUSPENDED', suspensionReason: reason } : w
      )
    );
    const worker = workers.find((w) => w.id === workerId);
    recordAuditLog('WORKER_SUSPENDED', 'USER', workerId, worker?.fullName, reason);
  };

  const restoreWorker = (workerId: string) => {
    setWorkers((prev) =>
      prev.map((w) =>
        w.id === workerId ? { ...w, accountStatus: 'ACTIVE', suspensionReason: undefined } : w
      )
    );
    const worker = workers.find((w) => w.id === workerId);
    recordAuditLog('WORKER_RESTORED', 'USER', workerId, worker?.fullName, 'Account restored after review');
  };

  // Owner Actions
  const suspendOwner = (ownerId: string, reason: string) => {
    setOwners((prev) =>
      prev.map((o) =>
        o.id === ownerId ? { ...o, accountStatus: 'SUSPENDED', suspensionReason: reason } : o
      )
    );
    const owner = owners.find((o) => o.id === ownerId);
    recordAuditLog('OWNER_SUSPENDED', 'USER', ownerId, owner?.fullName, reason);
  };

  const restoreOwner = (ownerId: string) => {
    setOwners((prev) =>
      prev.map((o) =>
        o.id === ownerId ? { ...o, accountStatus: 'ACTIVE', suspensionReason: undefined } : o
      )
    );
    const owner = owners.find((o) => o.id === ownerId);
    recordAuditLog('OWNER_RESTORED', 'USER', ownerId, owner?.fullName, 'Account restored');
  };

  // Business Verifications
  const approveBusinessVerification = (businessId: string, notes?: string) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === businessId ? { ...b, verificationStatus: 'VERIFIED' } : b))
    );
    setOwners((prev) =>
      prev.map((o) => (o.businessId === businessId ? { ...o, verificationStatus: 'VERIFIED' } : o))
    );
    const biz = businesses.find((b) => b.id === businessId);
    recordAuditLog('VERIFICATION_APPROVED', 'BUSINESS', businessId, biz?.businessName, notes || 'Documents verified');
  };

  const rejectBusinessVerification = (businessId: string, reason: string, notes?: string) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === businessId ? { ...b, verificationStatus: 'REJECTED' } : b))
    );
    setOwners((prev) =>
      prev.map((o) => (o.businessId === businessId ? { ...o, verificationStatus: 'REJECTED' } : o))
    );
    const biz = businesses.find((b) => b.id === businessId);
    recordAuditLog('VERIFICATION_REJECTED', 'BUSINESS', businessId, biz?.businessName, reason);
  };

  const requestMoreVerificationInfo = (businessId: string, missingDocs: string) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === businessId ? { ...b, verificationStatus: 'PENDING' } : b))
    );
    const biz = businesses.find((b) => b.id === businessId);
    recordAuditLog('VERIFICATION_INFO_REQUESTED', 'BUSINESS', businessId, biz?.businessName, missingDocs);
  };

  // Moderation
  const moderateJob = (jobId: string, action: ModerationActionType, reason?: string) => {
    setModerationQueue((prev) =>
      prev.map((m) => (m.jobId === jobId ? { ...m, moderationAction: action, reason } : m))
    );
    const item = moderationQueue.find((m) => m.jobId === jobId);
    recordAuditLog(`JOB_MODERATION_${action}`, 'JOB', jobId, item?.jobTitle, reason);
  };

  // Reports
  const resolveReport = (reportId: string, resolution: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status: 'RESOLVED',
              resolution,
              resolvedAt: new Date().toISOString(),
              assignedAdminId: adminUser?.id,
              assignedAdminName: adminUser?.name,
            }
          : r
      )
    );
    const rep = reports.find((r) => r.id === reportId);
    recordAuditLog('REPORT_RESOLVED', 'REPORT', reportId, rep?.targetTitle, resolution);
  };

  const dismissReport = (reportId: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? { ...r, status: 'DISMISSED', resolvedAt: new Date().toISOString() }
          : r
      )
    );
    const rep = reports.find((r) => r.id === reportId);
    recordAuditLog('REPORT_DISMISSED', 'REPORT', reportId, rep?.targetTitle, 'Dismissed as unsubstantiated');
  };

  // Category
  const addCategory = (category: Partial<PlatformCategory>) => {
    const newCat: PlatformCategory = {
      id: `cat-${Date.now()}`,
      name: category.name || 'New Category',
      description: category.description || '',
      icon: category.icon || 'Folder',
      isActive: true,
      displayOrder: categories.length + 1,
      jobCount: 0,
    };
    setCategories((prev) => [...prev, newCat]);
    recordAuditLog('CATEGORY_CREATED', 'CATEGORY', newCat.id, newCat.name);
  };

  const updateCategory = (id: string, updates: Partial<PlatformCategory>) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    recordAuditLog('CATEGORY_UPDATED', 'CATEGORY', id, updates.name);
  };

  const toggleCategoryStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
  };

  // Skill
  const addSkill = (skill: Partial<PlatformSkill>) => {
    const newSkill: PlatformSkill = {
      id: `sk-${Date.now()}`,
      name: skill.name || 'Skill',
      group: skill.group || 'Communication',
      isActive: true,
      usageCount: 0,
    };
    setSkills((prev) => [...prev, newSkill]);
    recordAuditLog('SKILL_CREATED', 'SKILL', newSkill.id, newSkill.name);
  };

  const updateSkill = (id: string, updates: Partial<PlatformSkill>) => {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  // Location
  const addLocation = (loc: Partial<PlatformLocation>) => {
    const newLoc: PlatformLocation = {
      id: `loc-${Date.now()}`,
      name: loc.name || 'Location',
      type: loc.type || 'Town',
      district: loc.district || 'Namakkal',
      state: loc.state || 'Tamil Nadu',
      pincode: loc.pincode,
      isActive: true,
      jobCount: 0,
    };
    setLocations((prev) => [...prev, newLoc]);
    recordAuditLog('LOCATION_CREATED', 'LOCATION', newLoc.id, newLoc.name);
  };

  const toggleLocationStatus = (id: string) => {
    setLocations((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isActive: !l.isActive } : l))
    );
  };

  // Broadcast
  const createBroadcast = (broadcast: Partial<AdminBroadcastNotification>) => {
    const newBc: AdminBroadcastNotification = {
      id: `bc-${Date.now()}`,
      title: broadcast.title || 'Announcement',
      description: broadcast.description || '',
      type: broadcast.type || 'INFORMATION',
      targetAudience: broadcast.targetAudience || 'ALL_USERS',
      targetLocation: broadcast.targetLocation || 'All Districts',
      status: 'PUBLISHED',
      publishedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    setBroadcasts((prev) => [newBc, ...prev]);
    recordAuditLog('BROADCAST_PUBLISHED', 'SETTING', newBc.id, newBc.title);
  };

  const publishBroadcast = (id: string) => {
    setBroadcasts((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'PUBLISHED', publishedAt: new Date().toISOString() } : b))
    );
  };

  // Settings
  const updateSettings = (newSettings: Partial<PlatformSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    recordAuditLog('PLATFORM_SETTINGS_UPDATED', 'SETTING', 'settings-global', 'Platform Settings');
  };

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        isAuthenticated: !!adminUser,
        login,
        verifyMfa,
        logout,
        workers,
        owners,
        businesses,
        moderationQueue,
        reports,
        categories,
        skills,
        locations,
        broadcasts,
        auditLogs,
        roles,
        settings,
        suspendWorker,
        restoreWorker,
        suspendOwner,
        restoreOwner,
        approveBusinessVerification,
        rejectBusinessVerification,
        requestMoreVerificationInfo,
        moderateJob,
        resolveReport,
        dismissReport,
        addCategory,
        updateCategory,
        toggleCategoryStatus,
        addSkill,
        updateSkill,
        addLocation,
        toggleLocationStatus,
        createBroadcast,
        publishBroadcast,
        updateSettings,
        recordAuditLog,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = (): AdminContextType => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
