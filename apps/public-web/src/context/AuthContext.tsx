import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, WorkerJobType } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loginAsWorker: (phone: string, name?: string, jobType?: WorkerJobType) => void;
  loginAsOwner: (phone: string, businessName?: string) => void;
  updateWorkerJobType: (jobType: WorkerJobType) => void;
  updatePhoneNumber: (phone: string) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const STORAGE_KEY = 'jobnest_auth_session';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load session from localStorage', e);
    }
    // Default demo session: Sanjay (Worker with Part-Time preference)
    return {
      id: 'usr-1',
      name: 'Sanjay',
      phone: '9876543210',
      role: 'worker',
      jobTypePreference: 'PART_TIME',
      location: 'Rasipuram, Tamil Nadu',
      verified: true,
      avatar: 'SJ',
    };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const loginAsWorker = (phone: string, name = 'Sanjay', jobType?: WorkerJobType) => {
    const newUser: User = {
      id: `worker-${Date.now()}`,
      name: name || 'Sanjay',
      phone,
      role: 'worker',
      jobTypePreference: jobType || user?.jobTypePreference || 'PART_TIME',
      location: jobType === 'FULL_TIME' ? 'Coimbatore' : 'Rasipuram, Tamil Nadu',
      verified: true,
      avatar: 'SJ',
    };
    setUser(newUser);
  };

  const loginAsOwner = (phone: string, businessName = 'GreenBite Restaurant & Cafe') => {
    const newUser: User = {
      id: `owner-${Date.now()}`,
      name: 'Owner (Arun)',
      phone,
      role: 'owner',
      businessName,
      location: 'Rasipuram',
      verified: true,
      avatar: 'GB',
      businessVerificationStatus: 'VERIFIED',
    };
    setUser(newUser);
  };

  const updateWorkerJobType = (jobType: WorkerJobType) => {
    if (!user) return;
    setUser({
      ...user,
      jobTypePreference: jobType,
      location: jobType === 'FULL_TIME' ? 'Coimbatore' : 'Rasipuram, Tamil Nadu',
    });
  };

  const updatePhoneNumber = (phone: string) => {
    setUser((prev) => (prev ? { ...prev, phone } : prev));
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role: UserRole) => {
    if (role === 'worker') {
      loginAsWorker('9876543210', 'Sanjay', user?.jobTypePreference || 'PART_TIME');
    } else {
      loginAsOwner('9876543210', 'GreenBite Restaurant & Cafe');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loginAsWorker,
        loginAsOwner,
        updateWorkerJobType,
        updatePhoneNumber,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
